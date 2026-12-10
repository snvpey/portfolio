# Graph Report - portfolio  (2026-12-10)

## Corpus Check
- 61 files · ~23,880 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 4, .xml 4, .example 1)

## Summary
- 454 nodes · 989 edges · 17 communities (14 shown, 3 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 31 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b975f5b7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- compilerOptions
- compilerOptions
- contact.go
- App.tsx
- useLang
- store.ts
- .oxlintrc.json
- vercel.json
- Home.tsx
- React + TypeScript + Vite
- tsconfig.json
- github.com/snvpey/portfolio
- Launch checklist
- setup.sh
- with
- context.Context

## God Nodes (most connected - your core abstractions)
1. `useLang()` - 33 edges
2. `useT()` - 32 edges
3. `useContent()` - 23 edges
4. `react` - 22 edges
5. `PageHead()` - 19 edges
6. `compilerOptions` - 18 edges
7. `motion` - 17 edges
8. `react-router` - 17 edges
9. `App()` - 16 edges
10. `compilerOptions` - 15 edges

## Surprising Connections (you probably didn't know these)
- `main()` --calls--> `HashPassword()`  [EXTRACTED]
  cmd/hashpw/main.go → api/auth.go
- `Substack()` --calls--> `envOr()`  [INFERRED]
  api/substack.go → api/contact.go
- `setupAdmin()` --calls--> `HashPassword()`  [INFERRED]
  api/admin_test.go → api/auth.go
- `login()` --calls--> `Auth()`  [INFERRED]
  api/admin_test.go → api/auth.go
- `TestSession()` --calls--> `newSession()`  [INFERRED]
  api/admin_test.go → api/auth.go

## Import Cycles
- None detected.

## Communities (17 total, 3 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (48): d3-geo, @fontsource/barlow, @fontsource/barlow-condensed, oxlint, react-dom, topojson-client, @types/d3-geo, @types/node (+40 more)

### Community 1 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+11 more)

### Community 2 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 3 - "contact.go"
Cohesion: 0.06
Nodes (33): login(), setupAdmin(), TestContent(), TestLogin(), TestSession(), Auth(), checkPassword(), HashPassword() (+25 more)

### Community 4 - "App.tsx"
Cohesion: 0.09
Nodes (55): react-router, App(), Languages, Layout(), YEAR, Globe(), ArrowRight(), ArrowUpRight() (+47 more)

### Community 5 - "useLang"
Cohesion: 0.09
Nodes (25): AppIcon(), Plus(), Cause, causes, Chapter, education, experience, Kind (+17 more)

### Community 6 - "store.ts"
Cohesion: 0.12
Nodes (32): AdminBar(), blank(), EditButtons(), Editor(), ENUMS, Field(), FIELD_LABELS, isObj() (+24 more)

### Community 7 - ".oxlintrc.json"
Cohesion: 0.33
Nodes (5): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 8 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, installCommand, outputDirectory, rewrites

### Community 9 - "Home.tsx"
Cohesion: 0.09
Nodes (31): motion, react, BackgroundPaths(), drawLines(), EASE_OUT(), Frame, Layer, LAYERS (+23 more)

### Community 10 - "React + TypeScript + Vite"
Cohesion: 0.50
Nodes (3): Expanding the Oxlint configuration, React Compiler, React + TypeScript + Vite

### Community 13 - "Launch checklist"
Cohesion: 0.05
Nodes (38): Commands, graphify, Portfolio Alexis Hummel, Stack, Working modes, Color, Design, Imagery (+30 more)

### Community 15 - "with"
Cohesion: 0.10
Nodes (22): runs-on, steps, run, jobs, api, web, name, on (+14 more)

### Community 16 - "context.Context"
Cohesion: 0.28
Nodes (3): memStore, pgStore, store

## Knowledge Gaps
- **1 isolated node(s):** `github.com/snvpey/portfolio`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 185 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Home.tsx` to `package.json`, `App.tsx`, `useLang`, `store.ts`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **What connects `github.com/snvpey/portfolio` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05079825834542816 - nodes in this community are weakly interconnected._
- **Why does `motion` connect `Home.tsx` to `package.json`, `App.tsx`, `useLang`, `store.ts`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Why does `react-router` connect `App.tsx` to `package.json`, `Home.tsx`, `useLang`, `store.ts`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._