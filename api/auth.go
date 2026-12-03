package handler

import (
	"crypto/hmac"
	"crypto/pbkdf2"
	"crypto/sha256"
	"crypto/subtle"
	"encoding/base64"
	"encoding/json"
	"net/http"
	"os"
	"strconv"
	"strings"
	"time"
)

// Single admin account. Env:
//
//	ADMIN_EMAIL          login email
//	ADMIN_PASSWORD_HASH  "pbkdf2$<iter>$<salt b64>$<key b64>" (make it with `go run ./cmd/hashpw`)
//	SESSION_SECRET       random string, signs the session cookie
const (
	cookieName = "admin"
	sessionTTL = 7 * 24 * time.Hour
)

var now = time.Now

// HashPassword returns a PBKDF2-SHA256 hash in the ADMIN_PASSWORD_HASH format.
func HashPassword(pw string, salt []byte) string {
	const iter = 210000
	key, _ := pbkdf2.Key(sha256.New, pw, salt, iter, 32)
	enc := base64.RawStdEncoding.EncodeToString
	return "pbkdf2$" + strconv.Itoa(iter) + "$" + enc(salt) + "$" + enc(key)
}

func checkPassword(pw, stored string) bool {
	parts := strings.Split(stored, "$")
	if len(parts) != 4 || parts[0] != "pbkdf2" {
		return false
	}
	iter, err1 := strconv.Atoi(parts[1])
	salt, err2 := base64.RawStdEncoding.DecodeString(parts[2])
	want, err3 := base64.RawStdEncoding.DecodeString(parts[3])
	if err1 != nil || err2 != nil || err3 != nil || iter < 1 {
		return false
	}
	got, err := pbkdf2.Key(sha256.New, pw, salt, iter, len(want))
	return err == nil && subtle.ConstantTimeCompare(got, want) == 1
}

func sign(payload string) string {
	m := hmac.New(sha256.New, []byte(os.Getenv("SESSION_SECRET")))
	m.Write([]byte(payload))
	return base64.RawURLEncoding.EncodeToString(m.Sum(nil))
}

func newSession() string {
	exp := strconv.FormatInt(now().Add(sessionTTL).Unix(), 10)
	return exp + "." + sign(exp)
}

func validSession(tok string) bool {
	if len(os.Getenv("SESSION_SECRET")) < 16 {
		return false
	}
	exp, mac, ok := strings.Cut(tok, ".")
	if !ok || !hmac.Equal([]byte(mac), []byte(sign(exp))) {
		return false
	}
	t, err := strconv.ParseInt(exp, 10, 64)
	return err == nil && now().Unix() < t
}

func isAdmin(r *http.Request) bool {
	c, err := r.Cookie(cookieName)
	return err == nil && validSession(c.Value)
}

func setCookie(w http.ResponseWriter, val string, maxAge int) {
	http.SetCookie(w, &http.Cookie{Name: cookieName, Value: val, Path: "/api", MaxAge: maxAge, HttpOnly: true, Secure: true, SameSite: http.SameSiteStrictMode})
}

// Auth is the Vercel Function for /api/auth: GET (am I admin?), POST (log in), DELETE (log out).
func Auth(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Cache-Control", "no-store")
	switch r.Method {
	case http.MethodGet:
		reply(w, http.StatusOK, map[string]string{"admin": strconv.FormatBool(isAdmin(r))})
	case http.MethodDelete:
		setCookie(w, "", -1)
		reply(w, http.StatusOK, map[string]string{"ok": "true"})
	case http.MethodPost:
		if !allow("login:"+clientIP(r), now()) {
			reply(w, http.StatusTooManyRequests, map[string]string{"error": "rate"})
			return
		}
		var in struct{ Email, Password string }
		if json.NewDecoder(http.MaxBytesReader(w, r.Body, 4<<10)).Decode(&in) != nil {
			reply(w, http.StatusBadRequest, map[string]string{"error": "json"})
			return
		}
		email := os.Getenv("ADMIN_EMAIL")
		okEmail := email != "" && strings.EqualFold(strings.TrimSpace(in.Email), email)
		if !checkPassword(in.Password, os.Getenv("ADMIN_PASSWORD_HASH")) || !okEmail || len(os.Getenv("SESSION_SECRET")) < 16 {
			reply(w, http.StatusUnauthorized, map[string]string{"error": "credentials"})
			return
		}
		setCookie(w, newSession(), int(sessionTTL.Seconds()))
		reply(w, http.StatusOK, map[string]string{"admin": "true"})
	default:
		w.Header().Set("Allow", "GET, POST, DELETE")
		reply(w, http.StatusMethodNotAllowed, map[string]string{"error": "method"})
	}
}
