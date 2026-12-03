# Graph Report - portfolio  (2026-12-03)

## Corpus Check
- 54 files · ~20,355 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 4, .xml 4, .example 1)

## Summary
- 371 nodes · 738 edges · 21 communities (18 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e3c1dfca`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- compilerOptions
- compilerOptions
- contact.go
- useT
- useLang
- App.tsx
- .oxlintrc.json
- vercel.json
- Home.tsx
- React + TypeScript + Vite
- tsconfig.json
- github.com/snvpey/portfolio
- Launch checklist
- setup.sh
- with
- Globe.tsx
- dependencies
- Projects.tsx
- vite
- scripts

## God Nodes (most connected - your core abstractions)
1. `useT()` - 32 edges
2. `useLang()` - 31 edges
3. `react` - 19 edges
4. `compilerOptions` - 18 edges
5. `PageHead()` - 17 edges
6. `motion` - 15 edges
7. `react-router` - 15 edges
8. `App()` - 15 edges
9. `compilerOptions` - 15 edges
10. `ArrowRight()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `Substack()` --calls--> `envOr()`  [INFERRED]
  api/substack.go → api/contact.go
- `Substack()` --calls--> `reply()`  [INFERRED]
  api/substack.go → api/contact.go
- `post()` --calls--> `Contact()`  [INFERRED]
  api/contact_test.go → api/contact.go
- `TestHealth()` --calls--> `Health()`  [INFERRED]
  api/health_test.go → api/health.go
- `TestParseFeed()` --calls--> `parseFeed()`  [INFERRED]
  api/substack_test.go → api/substack.go

## Import Cycles
- None detected.

## Communities (21 total, 3 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.14
Nodes (19): oxlint, @types/d3-geo, @types/node, @types/react, @types/react-dom, @types/topojson-client, typescript, devDependencies (+11 more)

### Community 1 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+11 more)

### Community 2 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 3 - "contact.go"
Cohesion: 0.07
Nodes (18): allow(), clientIP(), Contact(), envOr(), reply(), post(), TestContact(), validate() (+10 more)

### Community 4 - "useT"
Cohesion: 0.12
Nodes (31): CopyButton(), ArrowRight(), ArrowUpRight(), base, Check(), Copy(), PageHead(), excerpt() (+23 more)

### Community 5 - "useLang"
Cohesion: 0.11
Nodes (28): Cause, causes, Chapter, education, EMAIL, Entry, experience, Kind (+20 more)

### Community 6 - "App.tsx"
Cohesion: 0.14
Nodes (23): motion, react, react-router, App(), Languages, Layout(), YEAR, Close() (+15 more)

### Community 7 - ".oxlintrc.json"
Cohesion: 0.33
Nodes (5): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 8 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, installCommand, outputDirectory, rewrites

### Community 9 - "Home.tsx"
Cohesion: 0.14
Nodes (19): BackgroundPaths(), drawLines(), EASE_OUT(), Frame, Layer, LAYERS, lineY(), part() (+11 more)

### Community 10 - "React + TypeScript + Vite"
Cohesion: 0.50
Nodes (3): Expanding the Oxlint configuration, React Compiler, React + TypeScript + Vite

### Community 13 - "Launch checklist"
Cohesion: 0.05
Nodes (38): Commands, graphify, Portfolio Alexis Hummel, Stack, Working modes, Color, Design, Imagery (+30 more)

### Community 15 - "with"
Cohesion: 0.10
Nodes (22): runs-on, steps, run, jobs, api, web, name, on (+14 more)

### Community 16 - "Globe.tsx"
Cohesion: 0.15
Nodes (10): d3-geo, world-atlas, d3-geo@^3.1.2, world-atlas@^2.0.2, countries, Globe(), graticule, Props (+2 more)

### Community 17 - "dependencies"
Cohesion: 0.17
Nodes (12): @fontsource/barlow, @fontsource/barlow-condensed, react-dom, topojson-client, dependencies, @fontsource/barlow@^5.3.0, @fontsource/barlow-condensed@^5.3.0, motion@^14.14.0 (+4 more)

### Community 18 - "Projects.tsx"
Cohesion: 0.27
Nodes (9): AppIcon(), Plus(), Project, projects, Filter, FILTERS, Projects(), ProjectSheet() (+1 more)

### Community 19 - "vite"
Cohesion: 0.40
Nodes (4): vite, @vitejs/plugin-react, vite@^8.4.0, @vitejs/plugin-react@^6.3.0

### Community 20 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

## Knowledge Gaps
- **1 isolated node(s):** `github.com/snvpey/portfolio`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 160 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `App.tsx` to `package.json`, `useT`, `useLang`, `Home.tsx`, `Globe.tsx`, `dependencies`, `Projects.tsx`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **What connects `github.com/snvpey/portfolio` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1368421052631579 - nodes in this community are weakly interconnected._
- **Why does `react-router` connect `App.tsx` to `package.json`, `useT`, `useLang`, `Home.tsx`, `dependencies`, `Projects.tsx`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Why does `motion` connect `App.tsx` to `package.json`, `useT`, `useLang`, `Home.tsx`, `dependencies`, `Projects.tsx`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._