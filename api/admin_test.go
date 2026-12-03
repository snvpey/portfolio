package handler

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"
)

type memStore map[string]json.RawMessage

func (m memStore) all(context.Context) (map[string]json.RawMessage, error) { return m, nil }
func (m memStore) put(_ context.Context, k string, v json.RawMessage) error {
	m[k] = v
	return nil
}
func (m memStore) del(_ context.Context, k string) error {
	delete(m, k)
	return nil
}

func setupAdmin(t *testing.T) {
	t.Setenv("ADMIN_EMAIL", "a@b.c")
	t.Setenv("ADMIN_PASSWORD_HASH", HashPassword("hunter2hunter2", []byte("0123456789abcdef")))
	t.Setenv("SESSION_SECRET", "0123456789abcdef0123")
	hits = map[string][]time.Time{}
}

func login(t *testing.T, email, pw string) *httptest.ResponseRecorder {
	t.Helper()
	w := httptest.NewRecorder()
	r := httptest.NewRequest(http.MethodPost, "/api/auth", strings.NewReader(`{"email":"`+email+`","password":"`+pw+`"}`))
	Auth(w, r)
	return w
}

func TestLogin(t *testing.T) {
	setupAdmin(t)
	if w := login(t, "a@b.c", "wrong"); w.Code != http.StatusUnauthorized {
		t.Fatalf("wrong password: %d", w.Code)
	}
	if w := login(t, "x@b.c", "hunter2hunter2"); w.Code != http.StatusUnauthorized {
		t.Fatalf("wrong email: %d", w.Code)
	}
	w := login(t, " A@b.c", "hunter2hunter2")
	if w.Code != http.StatusOK || len(w.Result().Cookies()) != 1 {
		t.Fatalf("good login: %d", w.Code)
	}
	if w := login(t, "a@b.c", "hunter2hunter2"); w.Code != http.StatusTooManyRequests {
		t.Fatalf("rate limit: %d", w.Code)
	}
}

func TestSession(t *testing.T) {
	setupAdmin(t)
	tok := newSession()
	if !validSession(tok) {
		t.Fatal("fresh session rejected")
	}
	if validSession(tok+"x") || validSession("9999999999.abc") {
		t.Fatal("forged session accepted")
	}
	defer func() { now = time.Now }()
	now = func() time.Time { return time.Now().Add(8 * 24 * time.Hour) }
	if validSession(tok) {
		t.Fatal("expired session accepted")
	}
}

func TestContent(t *testing.T) {
	setupAdmin(t)
	mem := memStore{}
	db = mem
	put := func(key, body string, cookie bool) int {
		w := httptest.NewRecorder()
		r := httptest.NewRequest(http.MethodPut, "/api/content?key="+key, strings.NewReader(body))
		if cookie {
			r.AddCookie(&http.Cookie{Name: cookieName, Value: newSession()})
		}
		Content(w, r)
		return w.Code
	}
	if c := put("projects", `[]`, false); c != http.StatusUnauthorized {
		t.Fatalf("anon put: %d", c)
	}
	if c := put("nope", `[]`, true); c != http.StatusBadRequest {
		t.Fatalf("bad key: %d", c)
	}
	if c := put("projects", `{bad`, true); c != http.StatusBadRequest {
		t.Fatalf("bad json: %d", c)
	}
	if c := put("tools", `["Go"]`, true); c != http.StatusOK {
		t.Fatalf("put: %d", c)
	}
	w := httptest.NewRecorder()
	Content(w, httptest.NewRequest(http.MethodGet, "/api/content", nil))
	if !strings.Contains(w.Body.String(), `"tools":["Go"]`) {
		t.Fatalf("get: %s", w.Body)
	}
}
