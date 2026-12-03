package handler

import (
	"encoding/json"
	"encoding/xml"
	"html"
	"io"
	"net/http"
	"regexp"
	"strings"
	"time"
)

// Post is one Substack article, in one language.
type Post struct {
	ID         string   `json:"id"`
	Group      int      `json:"group"` // same article in other languages shares the group
	Lang       string   `json:"lang"`
	Original   bool     `json:"original"`
	Title      string   `json:"title"`
	Subtitle   string   `json:"subtitle"`
	Link       string   `json:"link"`
	Date       string   `json:"date"`
	Image      string   `json:"image,omitempty"`
	Paragraphs []string `json:"paragraphs"`
}

type rss struct {
	Items []struct {
		Title     string `xml:"title"`
		Desc      string `xml:"description"`
		Link      string `xml:"link"`
		PubDate   string `xml:"pubDate"`
		Enclosure struct {
			URL string `xml:"url,attr"`
		} `xml:"enclosure"`
		Content string `xml:"http://purl.org/rss/1.0/modules/content/ encoded"`
	} `xml:"channel>item"`
}

var (
	reTag    = regexp.MustCompile(`\[([A-Za-zÇç]+)\]`)
	reBlock  = regexp.MustCompile(`(?s)<(p|h[1-4]|blockquote|li)[^>]*>(.*?)</(?:p|h[1-4]|blockquote|li)>`)
	reStrip  = regexp.MustCompile(`(?s)<[^>]+>`)
	reSpaces = regexp.MustCompile(`\s+`)
	langTags = map[string]string{"ENGLISH": "en", "FRANCAIS": "fr", "FRANÇAIS": "fr", "DEUTSCH": "de"}
)

func plain(s string) string {
	return strings.TrimSpace(reSpaces.ReplaceAllString(html.UnescapeString(reStrip.ReplaceAllString(s, "")), " "))
}

// parseFeed turns the RSS into posts. Titles carry [LANG] and [OG] (original) prefixes.
func parseFeed(r io.Reader) ([]Post, error) {
	var f rss
	if err := xml.NewDecoder(r).Decode(&f); err != nil {
		return nil, err
	}
	posts := make([]Post, 0, len(f.Items))
	var last time.Time
	group := -1
	for _, it := range f.Items {
		p := Post{Link: it.Link, Subtitle: plain(it.Desc), Image: it.Enclosure.URL, Lang: "fr"}
		title := it.Title
		for _, m := range reTag.FindAllStringSubmatch(title, -1) {
			tag := strings.ToUpper(m[1])
			if l, ok := langTags[tag]; ok {
				p.Lang = l
			}
			if tag == "OG" {
				p.Original = true
			}
		}
		p.Title = strings.TrimSpace(reTag.ReplaceAllString(title, ""))
		if i := strings.LastIndex(it.Link, "/p/"); i >= 0 {
			p.ID = it.Link[i+3:]
		}
		t, err := time.Parse(time.RFC1123, it.PubDate)
		if err == nil {
			p.Date = t.UTC().Format(time.RFC3339)
			// Translations are published within minutes of each other (feed is newest first).
			if group < 0 || last.Sub(t) > time.Hour {
				group++
			}
			last = t
		} else {
			group++
		}
		p.Group = group
		if p.Subtitle == p.Title {
			p.Subtitle = ""
		}
		for _, m := range reBlock.FindAllStringSubmatch(it.Content, -1) {
			if txt := plain(m[2]); txt != "" && txt != p.Title && txt != p.Subtitle {
				p.Paragraphs = append(p.Paragraphs, txt)
			}
		}
		posts = append(posts, p)
	}
	return posts, nil
}

// Substack is the Vercel Function for GET /api/substack. The CDN caches it for an hour.
func Substack(w http.ResponseWriter, r *http.Request) {
	res, err := (&http.Client{Timeout: 8 * time.Second}).Get(envOr("SUBSTACK_FEED", "https://snvpey.substack.com/feed"))
	if err != nil {
		reply(w, http.StatusBadGateway, map[string]string{"error": "feed"})
		return
	}
	defer res.Body.Close()
	posts, err := parseFeed(io.LimitReader(res.Body, 8<<20))
	if err != nil {
		reply(w, http.StatusBadGateway, map[string]string{"error": "parse"})
		return
	}
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400")
	_ = json.NewEncoder(w).Encode(posts)
}
