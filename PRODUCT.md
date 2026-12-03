# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React (Vite, TypeScript) on Vercel. API in Go, deployed as Vercel Functions. Postgres (Neon) for content, Redis (Upstash) as read cache. Images on Vercel Blob. Contact email through Resend. Cookieless analytics (Plausible or Umami).
Kubernetes was requested at first, then dropped for production by Alexis (Vercel cannot host it).

## Users

- **Recruiters and tech companies (priority).** They land from a CV, LinkedIn or GitHub link, scan in under two minutes, and want to know: what Alexis builds, with which stack, at what level, and how to reach them.
- **Master / Erasmus juries.** They read more slowly and care about education, languages and intellectual curiosity.
- **Readers of Alexis's ideas.** They follow the feed (thoughts, culture, events, politics) and the Substack.
- **Alexis as admin.** Edits everything from the live page: adds, edits and deletes blocks, links, projects, sections, sub-sections, posts and causes, with one click.

## Product Purpose

A trilingual (FR / DE / EN) personal site that shows who Alexis Hummel is as a developer and as a person: projects, skills, experience, languages, passions and civic engagement. Success: a recruiter contacts Alexis or downloads the CV; a reader comes back to the feed.

Visitor actions, all three first-class: write to Alexis (contact form), download the CV (generated from site data), read the feed / subscribe to the Substack.

## Positioning

A full-stack developer (Java / Spring Boot, Go, React) who works in production at CNP Assurances while finishing a MIAGE master at Paris 1 Panthéon-Sorbonne, lives in four languages (French C2, English C1, German C1, Greek native), and writes about philosophy, culture and politics. The site itself is proof of craft: Go backend, cache, admin, i18n, CV generator.

## Operating Context

- Two modes on the same pages: visitor and admin (single admin account, email + password).
- Projects shown like an App Store: name, description, stack, chapters, link (GitHub for now, App Store / live site later).
- Feed like Twitter / Substack: short posts, or long posts truncated at 300 characters with a "read more" page. Tag chosen by Alexis per post: Art & culture, Pensées, Politique. Politics can be hidden site-wide from admin.
- Engagement page: fundraisers of associations (first: The Zaynab Project, https://www.thezaynabproject.org), passions, links to the personal feed.
- Languages page: 3D globe highlighting countries where each language is spoken (fully or partly), with speaker counts.
- CV generator: fills Alexis's CV template (`/mnt/project-files/portfolio/cv-template/`) from site data.

## Capabilities and Constraints

- Languages: FR, DE, EN for UI and content. No Greek version.
- Only the pro email is shown: alexis.hummel.pro@gmail.com. No phone number, no photo for now.
- No domain name yet (Vercel subdomain at first).
- No launch deadline.
- Undecided: final tagline wording (draft in DESIGN.md, to validate with Alexis).

## Brand Commitments

- Techno-futurist art direction, space-conquest mood (SpaceX human spaceflight / Mars pages). References: spacex.com/humanspaceflight/mars, godly.design arrakis, genesy, pryzm, minimal.gallery leo-calzoni.
- Motion from motion.dev examples and Kokonut UI (background-paths, action-search-bar, type-writer). Full list in project memory.
- Social: GitHub snvpey, LinkedIn ahummel808, Substack @snvpey.

## Evidence on Hand

- CVs (EN, FR) in `/mnt/project-files/portfolio/cv-template/`.
- Project repos: GymIo, Hooplab, Outlook MCP lite, Maison du Viager, Tripboard, INF-2-NASA (links in project memory). VPN project not public yet.
- Certifications: Cambridge English (193), DSD II (German), Bac mention Très Bien.
- No testimonials, client logos or usage numbers exist. Never invent them.

## Product Principles

1. Recruiter first: the essential (who, stack, contact, CV) is reachable in one click from any page.
2. The site is the demo: every technical claim is backed by a working feature.
3. Alexis edits without code: anything visible is editable from admin mode.
4. Three languages are equal: no page or post is half-translated by accident; missing translations fall back visibly.
5. Ideas are optional: politics can disappear with one switch without breaking layout.

## Accessibility & Inclusion

WCAG 2.1 AA. Respect `prefers-reduced-motion` (heavy space animations must stop). Full keyboard use, including admin mode.
