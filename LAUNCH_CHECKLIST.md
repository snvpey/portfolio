# Launch checklist

Planning version (site not built yet). Audit each item with the `website-launch-checklist` skill before going live, with evidence.

## Legal and trust
- [ ] 1. Privacy policy (`/privacy`, FR/DE/EN): contact form data (Resend), cookieless analytics, retention, deletion request to alexis.hummel.pro@gmail.com. Template to be reviewed by Alexis.
- [ ] 1b. Mentions légales (required in France): publisher Alexis Hummel, host Vercel Inc.
- [ ] 2. Terms: N/A unless public accounts or user content appear (admin is single-user, feed has no comments).
- [ ] 5. Cookie banner: not needed if only the admin session cookie (strictly necessary) and cookieless analytics are used. Re-check if any embed (YouTube, Substack iframe) is added.

## Security
- [ ] 3. No secrets in `web/` or in `VITE_*` vars; `.env` ignored; DB, Redis, Resend and Blob keys only in Vercel env.
- [ ] 3b. Admin: hashed password, httpOnly + Secure + SameSite cookie, login rate limit, every admin route checked server side.
- [ ] 4. HTTPS forced (Vercel default), no mixed content, HSTS.

## SEO and sharing
- [ ] 6. Unique title + description per page and per language, `<html lang>`, canonical, hreflang FR/DE/EN.
- [ ] 7. Open Graph + `twitter:card` with a 1200x630 image per main page.
- [ ] 8. Favicon SVG + apple-touch-icon.
- [ ] 9. sitemap.xml (all languages) + robots.txt. Note: a Vite SPA needs prerendering or server-rendered meta for SEO; decide before launch.
- [ ] 10. Alt text on every meaningful image (NASA photos credited), `alt=""` on decorative ones.

## Performance
- [ ] 11. Images in WebP/AVIF, sized, lazy below the fold.
- [ ] 12. Lighthouse mobile: LCP < 2.5 s, CLS < 0.1, INP < 200 ms. Watch the 3D globe and hero backgrounds (load lazily, pause offscreen).

## Accessibility and UX
- [ ] 13. Contrast AA in dark and light themes (tokens in DESIGN.md).
- [ ] 14. Mobile at 375 / 768 / 1280 px, tap targets 44 px, globe usable on touch.
- [ ] 15. Custom 404 returning HTTP 404 (needs a Vercel rule, the SPA rewrite returns 200 by default).
- [ ] 16. No broken links (project repos, Substack, Zaynab Project, LinkedIn).
- [ ] 16b. `prefers-reduced-motion` stops heavy animations.

## Forms
- [ ] 17. Contact form: labels, inline errors, server-side validation in Go.
- [ ] 18. Spam: honeypot + rate limit (Redis), CAPTCHA only if spam continues.

## Growth
- [ ] 19. Plausible or Umami installed, one real page view verified, mentioned in the privacy policy.
- [ ] 20. One primary action per page (contact on home, open project on project pages, download CV on skills page).
