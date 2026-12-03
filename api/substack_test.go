package handler

import (
	"strings"
	"testing"
)

const feed = `<?xml version="1.0"?><rss xmlns:content="http://purl.org/rss/1.0/modules/content/"><channel>
<item><title>[ENGLISH]Abolish School</title><description>Reforming School</description><link>https://x.substack.com/p/english-abolish-school</link>
<pubDate>Wed, 25 Nov 2026 23:43:30 GMT</pubDate><enclosure url="https://img/a.jpg"/><content:encoded><![CDATA[<p>First <em>para</em> &amp; more.</p><h2>Part</h2><p></p>]]></content:encoded></item>
<item><title>[OG][DEUTSCH]Die Schule abschaffen</title><description>Die Schule abschaffen</description><link>https://x.substack.com/p/die-schule-abschaffen</link>
<pubDate>Wed, 25 Nov 2026 23:37:04 GMT</pubDate><content:encoded><![CDATA[<p>Hallo</p>]]></content:encoded></item>
<item><title>[FRANCAIS]La vie</title><description></description><link>https://x.substack.com/p/la-vie</link>
<pubDate>Sat, 31 Oct 2026 15:18:04 GMT</pubDate><content:encoded><![CDATA[<p>Bonjour</p>]]></content:encoded></item>
</channel></rss>`

func TestParseFeed(t *testing.T) {
	posts, err := parseFeed(strings.NewReader(feed))
	if err != nil || len(posts) != 3 {
		t.Fatalf("got %d posts, err %v", len(posts), err)
	}
	en, de, fr := posts[0], posts[1], posts[2]
	if en.Lang != "en" || en.Title != "Abolish School" || en.ID != "english-abolish-school" || en.Image != "https://img/a.jpg" {
		t.Errorf("en: %+v", en)
	}
	if strings.Join(en.Paragraphs, "|") != "First para & more.|Part" {
		t.Errorf("paragraphs: %q", en.Paragraphs)
	}
	if de.Lang != "de" || !de.Original || de.Subtitle != "" || de.Group != en.Group {
		t.Errorf("de: %+v", de)
	}
	if fr.Lang != "fr" || fr.Group == en.Group {
		t.Errorf("fr: %+v", fr)
	}
}

func TestParseRealFeedShape(t *testing.T) {
	if _, err := parseFeed(strings.NewReader("<rss>")); err == nil {
		t.Error("want error on broken xml")
	}
}
