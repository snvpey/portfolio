# Design

Status: direction set from the questionnaire. Wireframes (grey) come first, then 10 style variations to mix. Values below are the starting point, not final.

## World

Mission control at night. Pure black space, white type, one hot accent like a Mars horizon. Real NASA photography (public domain) for depth, plus 3D / abstract elements (globe, particles, paths) for motion. Information is laid out like a launch dashboard: large condensed headings, small uppercase labels, precise numbers.

## Modes

- Dark is the default. Light mode available through a switch (motion.dev switch).
- Per surface: Home and Projects = Experience; Skills, Languages = Read; Feed = Read; Admin = Operate.

## Color

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` | `#050505` | `#F4F4F2` | page |
| `--surface` | `#111111` | `#FFFFFF` | cards, panels |
| `--line` | `#262626` | `#D9D9D6` | hairlines |
| `--text` | `#F2F2F2` | `#0A0A0A` | body, headings |
| `--muted` | `#9A9A9A` | `#5A5A5A` | secondary text |
| `--accent` | `#FF5A1F` | `#C2410C` | one primary action per screen, active states, globe highlight |
| `--accent-soft` | `#FF5A1F33` | `#C2410C26` | partial-language countries on the globe |

Contrast checked: text and muted on bg pass AA in both modes; accent on bg passes AA for large text and UI.

## Typography

- Headings: Barlow Condensed 600, narrow and technical (SpaceX spirit). Large sizes, normal tracking (no tight negative kerning).
- Labels: Barlow Condensed 500, UPPERCASE, +0.08em tracking. Allowed by Alexis, used for nav, labels and metadata only.
- Body: Barlow 400, 17px base, line-height 1.6.
- Numbers / data (speaker counts, dates, stack versions): Barlow tabular figures. Mono only for code snippets.

## Shape and space

- Square corners everywhere (radius 0), except the avatar-free circular globe.
- 8px spacing grid. Generous section spacing (96 to 160px desktop).
- Hairline borders only where they carry structure (dashboard grids), not around every block.

## Imagery

- NASA public-domain photos (Mars, launches, Earth from orbit), desaturated or full color, always with credit in alt/metadata.
- 3D: globe (languages page), particle orb and background paths (home), warp overlay for page transitions.
- No photo of Alexis for now.

## Motion

- Sources: motion.dev examples (context-menu, progress, switch, tabs, checkbox, radio, accordion, animate-presence modes, keyframes, variants, multi-state badge, copy button, modal shared layout, particle orb, warp overlay, fx spin-blur, fx motion-blur) and Kokonut UI (background-paths, action-search-bar, type-writer).
- Easing: ease-out curves, no bounce. Durations 150 to 400ms for UI, longer only for hero backgrounds.
- `prefers-reduced-motion`: stop backgrounds, globe auto-rotation and warp; keep opacity fades only.

## Layout conventions (familiar structures)

- Nav at top, language switch (FR / DE / EN) and theme switch on the right, admin entry discreet.
- Projects: App Store pattern (grid of cards with name, one-liner, stack chips; detail page with chapters and a single "Open" link).
- Feed: masonry columns, card height follows content (text length, image ratio). Filters as tabs.
- Contact: form + list of networks, one primary button.

## Voice

Professional but accessible, tutoiement of the visitor. Short sentences, concrete facts. Draft hero tagline (to validate):
- FR: « Développeur full-stack, je construis du logiciel solide en quatre langues et je réfléchis au monde qui l'entoure. »

## Stop using

Default list from design-sans-slop, adapted for this project. Re-read before every iteration.

- Purple gradients, background gradients, gradient text
- Glow, glossy blobs, dithering, ASCII images
- Many shades and opacities of the same color (exception: `--accent-soft` on the globe)
- Bouncing animations
- Instrument Serif and default "editorial" serifs; italics in every headline
- Tight negative kerning on big headings
- Mono fonts everywhere
- Eyebrow label above every heading; periods at the end of headings
- Tags and pills everywhere, pill above the headline (stack chips are square, not pills)
- Pill or squircle corners
- Bordered container around every block; repeated dividers
- Icon boxes (icon in a colored square)
- Stats strip ("10k+ users")
- Section numbering (01, 02, 03); code-style breadcrumbs (`// projects`)
- Emoji in nav; everything centered
- Over-detailed decorative UI or diagrams
- Hype words (revolutionary, seamless, unleash), verbose redundant text
- Fake testimonials, fake client logos

Removed from the default list by Alexis: ALL CAPS labels (kept, SpaceX style).
