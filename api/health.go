package handler

import (
	"encoding/json"
	"net/http"
)

// Health is the Vercel Function for /api/health.
func Health(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(w).Encode(map[string]string{"status": "ok"})
}
