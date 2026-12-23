# Graph Report - portfolio  (2026-12-23)

## Corpus Check
- 61 files · ~26,471 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 4, .xml 4, .example 1)

## Summary
- 470 nodes · 1018 edges · 18 communities (15 shown, 3 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 31 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `73af9d4c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- compilerOptions
- compilerOptions
- auth.go
- App.tsx
- content.ts
- store.ts
- .oxlintrc.json
- vercel.json
- react
- React + TypeScript + Vite
- tsconfig.json
- github.com/snvpey/portfolio
- Product
- setup.sh
- with
- context.Context
- Projects.tsx

## God Nodes (most connected - your core abstractions)
1. `useLang()` - 34 edges
2. `useT()` - 33 edges
3. `useContent()` - 25 edges
4. `react` - 22 edges
5. `PageHead()` - 19 edges
6. `compilerOptions` - 18 edges
7. `react-router` - 17 edges
8. `motion` - 17 edges
9. `App()` - 16 edges
10. `compilerOptions` - 15 edges

## Surprising Connections (you probably didn't know these)
- `main()` --calls--> `HashPassword()`  [EXTRACTED]
  cmd/hashpw/main.go → api/auth.go
- `Substack()` --calls--> `envOr()`  [INFERRED]
  api/substack.go → api/contact.go
- `Card()` --calls--> `excerpt()`  [EXTRACTED]
  web/src/pages/Perso.tsx → web/src/feed.ts
- `Perso()` --calls--> `forLang()`  [EXTRACTED]
  web/src/pages/Perso.tsx → web/src/feed.ts
- `JournalCard()` --calls--> `ArrowUpRight()`  [EXTRACTED]
  web/src/pages/Perso.tsx → web/src/components/Icons.tsx

## Import Cycles
- None detected.

## Communities (18 total, 3 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (48): d3-geo, @fontsource/barlow, @fontsource/barlow-condensed, oxlint, react-dom, topojson-client, @types/d3-geo, @types/node (+40 more)

### Community 1 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+11 more)

### Community 2 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 3 - "auth.go"
Cohesion: 0.06
Nodes (33): login(), setupAdmin(), TestContent(), TestLogin(), TestSession(), Auth(), checkPassword(), HashPassword() (+25 more)

### Community 4 - "App.tsx"
Cohesion: 0.11
Nodes (46): react-router, App(), Languages, Layout(), YEAR, Globe(), ArrowRight(), ArrowUpRight() (+38 more)

### Community 5 - "content.ts"
Cohesion: 0.05
Nodes (38): Cause, causes, Chapter, companies, Company, education, experience, journal (+30 more)

### Community 6 - "store.ts"
Cohesion: 0.12
Nodes (33): AdminBar(), blank(), EditButtons(), Editor(), ENUMS, Field(), FIELD_LABELS, isObj() (+25 more)

### Community 7 - ".oxlintrc.json"
Cohesion: 0.33
Nodes (5): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 8 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, installCommand, outputDirectory, rewrites

### Community 9 - "react"
Cohesion: 0.14
Nodes (20): react, BackgroundPaths(), drawLines(), EASE_OUT(), Frame, Layer, LAYERS, lineY() (+12 more)

### Community 10 - "React + TypeScript + Vite"
Cohesion: 0.50
Nodes (3): Expanding the Oxlint configuration, React Compiler, React + TypeScript + Vite

### Community 13 - "Product"
Cohesion: 0.05
Nodes (38): Commands, graphify, Portfolio Alexis Hummel, Stack, Working modes, Color, Design, Imagery (+30 more)

### Community 15 - "with"
Cohesion: 0.10
Nodes (22): runs-on, steps, run, jobs, api, web, name, on (+14 more)

### Community 16 - "context.Context"
Cohesion: 0.28
Nodes (3): memStore, pgStore, store

### Community 17 - "Projects.tsx"
Cohesion: 0.14
Nodes (18): motion, AppIcon(), CopyButton(), base, Check(), Close(), Copy(), Menu() (+10 more)

## Knowledge Gaps
- **1 isolated node(s):** `github.com/snvpey/portfolio`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 195 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `App.tsx`, `content.ts`, `store.ts`, `Projects.tsx`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **What connects `github.com/snvpey/portfolio` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05079825834542816 - nodes in this community are weakly interconnected._
- **Why does `react-router` connect `App.tsx` to `package.json`, `content.ts`, `store.ts`, `react`, `Projects.tsx`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Why does `motion` connect `Projects.tsx` to `package.json`, `App.tsx`, `content.ts`, `store.ts`, `react`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._