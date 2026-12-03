package handler

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net"
	"net/http"
	"net/mail"
	"os"
	"strings"
	"sync"
	"time"
)

type contactMsg struct {
	Name    string `json:"name"`
	Email   string `json:"email"`
	Message string `json:"message"`
	Company string `json:"company"` // honeypot
	Lang    string `json:"lang"`
}

// shortcut: per-instance memory rate limit; move to Upstash Redis with the API (PORT-12).
var (
	hitsMu sync.Mutex
	hits   = map[string][]time.Time{}
)

const (
	rateWindow = 10 * time.Minute
	rateMax    = 3
)

func allow(ip string, now time.Time) bool {
	hitsMu.Lock()
	defer hitsMu.Unlock()
	recent := hits[ip][:0]
	for _, t := range hits[ip] {
		if now.Sub(t) < rateWindow {
			recent = append(recent, t)
		}
	}
	if len(recent) >= rateMax {
		hits[ip] = recent
		return false
	}
	hits[ip] = append(recent, now)
	return true
}

func clientIP(r *http.Request) string {
	if f := r.Header.Get("X-Forwarded-For"); f != "" {
		return strings.TrimSpace(strings.Split(f, ",")[0])
	}
	host, _, _ := net.SplitHostPort(r.RemoteAddr)
	return host
}

func validate(m *contactMsg) string {
	m.Name, m.Email, m.Message = strings.TrimSpace(m.Name), strings.TrimSpace(m.Email), strings.TrimSpace(m.Message)
	switch {
	case m.Name == "" || len(m.Name) > 120:
		return "name"
	case len(m.Email) > 200:
		return "email"
	case len(m.Message) < 10 || len(m.Message) > 5000:
		return "message"
	}
	if a, err := mail.ParseAddress(m.Email); err != nil || a.Address != m.Email {
		return "email"
	}
	return ""
}

// sendMail posts to Resend. A variable so tests can stub it.
var sendMail = func(m contactMsg) error {
	key := os.Getenv("RESEND_API_KEY")
	if key == "" {
		return fmt.Errorf("RESEND_API_KEY missing")
	}
	to := envOr("CONTACT_TO", "alexis.hummel.pro@gmail.com")
	from := envOr("CONTACT_FROM", "Portfolio <onboarding@resend.dev>")
	body, _ := json.Marshal(map[string]any{
		"from":     from,
		"to":       []string{to},
		"reply_to": m.Email,
		"subject":  "Portfolio : message de " + m.Name,
		"text":     fmt.Sprintf("%s <%s> (%s)\n\n%s", m.Name, m.Email, m.Lang, m.Message),
	})
	req, _ := http.NewRequest("POST", "https://api.resend.com/emails", bytes.NewReader(body))
	req.Header.Set("Authorization", "Bearer "+key)
	req.Header.Set("Content-Type", "application/json")
	res, err := (&http.Client{Timeout: 8 * time.Second}).Do(req)
	if err != nil {
		return err
	}
	defer res.Body.Close()
	if res.StatusCode >= 300 {
		return fmt.Errorf("resend: %s", res.Status)
	}
	return nil
}

func envOr(k, def string) string {
	if v := os.Getenv(k); v != "" {
		return v
	}
	return def
}

func reply(w http.ResponseWriter, code int, v map[string]string) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(code)
	_ = json.NewEncoder(w).Encode(v)
}

// Contact is the Vercel Function for POST /api/contact.
func Contact(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		w.Header().Set("Allow", "POST")
		reply(w, http.StatusMethodNotAllowed, map[string]string{"error": "method"})
		return
	}
	var m contactMsg
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 16<<10)).Decode(&m); err != nil {
		reply(w, http.StatusBadRequest, map[string]string{"error": "json"})
		return
	}
	if m.Company != "" { // bot: pretend success
		reply(w, http.StatusOK, map[string]string{"status": "ok"})
		return
	}
	if field := validate(&m); field != "" {
		reply(w, http.StatusBadRequest, map[string]string{"error": field})
		return
	}
	if !allow(clientIP(r), time.Now()) {
		reply(w, http.StatusTooManyRequests, map[string]string{"error": "rate"})
		return
	}
	if err := sendMail(m); err != nil {
		reply(w, http.StatusBadGateway, map[string]string{"error": "send"})
		return
	}
	reply(w, http.StatusOK, map[string]string{"status": "ok"})
}
