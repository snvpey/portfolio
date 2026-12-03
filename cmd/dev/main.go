// Local dev server: mounts the Vercel Function handlers on :8080 so the API runs without `vercel dev`.
package main

import (
	"log"
	"net/http"

	handler "github.com/snvpey/portfolio/api"
)

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("/api/health", handler.Health)
	mux.HandleFunc("/api/contact", handler.Contact)
	mux.HandleFunc("/api/substack", handler.Substack)
	mux.HandleFunc("/api/auth", handler.Auth)
	mux.HandleFunc("/api/content", handler.Content)
	log.Println("API on http://localhost:8080")
	log.Fatal(http.ListenAndServe(":8080", mux))
}
