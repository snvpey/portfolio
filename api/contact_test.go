package handler

import (
	"net/http/httptest"
	"strings"
	"testing"
)

func post(body, ip string) int {
	req := httptest.NewRequest("POST", "/api/contact", strings.NewReader(body))
	req.Header.Set("X-Forwarded-For", ip)
	rec := httptest.NewRecorder()
	Contact(rec, req)
	return rec.Code
}

func TestContact(t *testing.T) {
	sent := 0
	sendMail = func(contactMsg) error { sent++; return nil }
	ok := `{"name":"Ada","email":"ada@example.com","message":"Bonjour, un projet ?"}`

	cases := []struct {
		name, body, ip string
		code, sent     int
	}{
		{"valid", ok, "1.1.1.1", 200, 1},
		{"honeypot", `{"name":"x","email":"x@x.io","message":"buy now buy now","company":"spam"}`, "1.1.1.2", 200, 1},
		{"bad email", `{"name":"Ada","email":"nope","message":"Bonjour, un projet ?"}`, "1.1.1.3", 400, 1},
		{"short message", `{"name":"Ada","email":"ada@example.com","message":"hi"}`, "1.1.1.3", 400, 1},
		{"bad json", `{`, "1.1.1.3", 400, 1},
	}
	for _, c := range cases {
		if got := post(c.body, c.ip); got != c.code || sent != c.sent {
			t.Errorf("%s: code %d sent %d, want %d %d", c.name, got, sent, c.code, c.sent)
		}
	}

	for i := 0; i < rateMax-1; i++ {
		post(ok, "1.1.1.1")
	}
	if got := post(ok, "1.1.1.1"); got != 429 {
		t.Errorf("rate limit: got %d", got)
	}
}
