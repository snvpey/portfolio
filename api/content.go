package handler

import (
	"context"
	"encoding/json"
	"net/http"
	"os"
	"sync"
	"time"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

// Editable site content: one JSON document per key. A key absent from the
// table means the site uses the seed values compiled into web/src/content.ts.
var contentKeys = map[string]bool{
	"projects": true, "skillGroups": true, "tools": true, "experience": true, "education": true,
	"socials": true, "causes": true, "journal": true, "companies": true, "passions": true, "languages": true, "posts": true, "settings": true,
}

type store interface {
	all(ctx context.Context) (map[string]json.RawMessage, error)
	put(ctx context.Context, key string, val json.RawMessage) error
	del(ctx context.Context, key string) error
}

var db store = &pgStore{}

type pgStore struct {
	once sync.Once
	pool *pgxpool.Pool
	err  error
}

func (s *pgStore) get(ctx context.Context) (*pgxpool.Pool, error) {
	s.once.Do(func() {
		cfg, err := pgxpool.ParseConfig(os.Getenv("DATABASE_URL"))
		if err != nil {
			s.err = err
			return
		}
		cfg.MaxConns = 2
		cfg.ConnConfig.DefaultQueryExecMode = pgx.QueryExecModeSimpleProtocol // Neon pooler
		if s.pool, s.err = pgxpool.NewWithConfig(ctx, cfg); s.err != nil {
			return
		}
		_, s.err = s.pool.Exec(ctx, `CREATE TABLE IF NOT EXISTS content (
			key text PRIMARY KEY, value jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now())`)
	})
	return s.pool, s.err
}

func (s *pgStore) all(ctx context.Context) (map[string]json.RawMessage, error) {
	p, err := s.get(ctx)
	if err != nil {
		return nil, err
	}
	rows, err := p.Query(ctx, `SELECT key, value::text FROM content`)
	if err != nil {
		return nil, err
	}
	out := map[string]json.RawMessage{}
	for rows.Next() {
		var k, v string
		if err := rows.Scan(&k, &v); err != nil {
			return nil, err
		}
		out[k] = json.RawMessage(v)
	}
	return out, rows.Err()
}

func (s *pgStore) put(ctx context.Context, key string, val json.RawMessage) error {
	p, err := s.get(ctx)
	if err == nil {
		_, err = p.Exec(ctx, `INSERT INTO content (key, value) VALUES ($1, $2::jsonb)
			ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`, key, string(val))
	}
	return err
}

func (s *pgStore) del(ctx context.Context, key string) error {
	p, err := s.get(ctx)
	if err == nil {
		_, err = p.Exec(ctx, `DELETE FROM content WHERE key = $1`, key)
	}
	return err
}

// Content is the Vercel Function for /api/content.
// GET returns every saved key. PUT ?key=k saves one (admin), DELETE ?key=k resets it to the seed (admin).
func Content(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithTimeout(r.Context(), 8*time.Second)
	defer cancel()
	w.Header().Set("Cache-Control", "no-store")
	if r.Method == http.MethodGet {
		all, err := db.all(ctx)
		if err != nil {
			reply(w, http.StatusServiceUnavailable, map[string]string{"error": "db"})
			return
		}
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(all)
		return
	}
	if r.Method != http.MethodPut && r.Method != http.MethodDelete {
		w.Header().Set("Allow", "GET, PUT, DELETE")
		reply(w, http.StatusMethodNotAllowed, map[string]string{"error": "method"})
		return
	}
	if !isAdmin(r) {
		reply(w, http.StatusUnauthorized, map[string]string{"error": "auth"})
		return
	}
	key := r.URL.Query().Get("key")
	if !contentKeys[key] {
		reply(w, http.StatusBadRequest, map[string]string{"error": "key"})
		return
	}
	var err error
	if r.Method == http.MethodDelete {
		err = db.del(ctx, key)
	} else {
		var val json.RawMessage
		if json.NewDecoder(http.MaxBytesReader(w, r.Body, 512<<10)).Decode(&val) != nil {
			reply(w, http.StatusBadRequest, map[string]string{"error": "json"})
			return
		}
		err = db.put(ctx, key, val)
	}
	if err != nil {
		reply(w, http.StatusServiceUnavailable, map[string]string{"error": "db"})
		return
	}
	reply(w, http.StatusOK, map[string]string{"ok": "true"})
}
