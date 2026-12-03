# Graph Report - portfolio  (2026-12-03)

## Corpus Check
- 34 files · ~8,551 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .xml 4)

## Summary
- 214 nodes · 305 edges · 15 communities (11 shown, 4 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `66396065`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- compilerOptions
- compilerOptions
- health_test.go
- Home.tsx
- Design
- App.tsx
- .oxlintrc.json
- vercel.json
- BackgroundPaths.tsx
- React + TypeScript + Vite
- tsconfig.json
- github.com/snvpey/portfolio
- Launch checklist
- setup.sh

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 18 edges
2. `compilerOptions` - 15 edges
3. `Home()` - 12 edges
4. `Product` - 12 edges
5. `Design` - 11 edges
6. `react` - 10 edges
7. `useT()` - 10 edges
8. `Nav()` - 9 edges
9. `react-router` - 8 edges
10. `Launch checklist` - 8 edges

## Surprising Connections (you probably didn't know these)
- `TestHealth()` --calls--> `Health()`  [INFERRED]
  api/health_test.go → api/health.go
- `Layout()` --calls--> `Nav()`  [EXTRACTED]
  web/src/App.tsx → web/src/components/Nav.tsx
- `Layout()` --calls--> `useT()`  [EXTRACTED]
  web/src/App.tsx → web/src/i18n.ts
- `App()` --calls--> `Home()`  [EXTRACTED]
  web/src/App.tsx → web/src/pages/Home.tsx
- `Home()` --calls--> `BackgroundPaths()`  [EXTRACTED]
  web/src/pages/Home.tsx → web/src/components/BackgroundPaths.tsx

## Import Cycles
- None detected.

## Communities (15 total, 4 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.07
Nodes (34): @fontsource/barlow, @fontsource/barlow-condensed, oxlint, react-dom, @types/node, @types/react, @types/react-dom, typescript (+26 more)

### Community 1 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+11 more)

### Community 2 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 4 - "Home.tsx"
Cohesion: 0.17
Nodes (19): motion, ArrowRight(), ArrowUpRight(), base, Close(), Download(), Menu(), Nav() (+11 more)

### Community 5 - "Design"
Cohesion: 0.18
Nodes (11): Color, Design, Imagery, Layout conventions (familiar structures), Modes, Motion, Shape and space, Stop using (+3 more)

### Community 6 - "App.tsx"
Cohesion: 0.16
Nodes (17): react, react-router, App(), Layout(), YEAR, Warp(), Project, projects (+9 more)

### Community 7 - ".oxlintrc.json"
Cohesion: 0.33
Nodes (5): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 8 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, installCommand, outputDirectory, rewrites

### Community 9 - "BackgroundPaths.tsx"
Cohesion: 0.23
Nodes (11): BackgroundPaths(), drawLines(), EASE_OUT(), Frame, Layer, LAYERS, lineY(), part() (+3 more)

### Community 10 - "React + TypeScript + Vite"
Cohesion: 0.50
Nodes (3): Expanding the Oxlint configuration, React Compiler, React + TypeScript + Vite

### Community 13 - "Launch checklist"
Cohesion: 0.06
Nodes (27): Commands, graphify, Portfolio Alexis Hummel, Stack, Working modes, Accessibility and UX, Forms, Growth (+19 more)

## Knowledge Gaps
- **1 isolated node(s):** `github.com/snvpey/portfolio`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 114 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `App.tsx` to `package.json`, `BackgroundPaths.tsx`, `Home.tsx`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **What connects `github.com/snvpey/portfolio` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.07301587301587302 - nodes in this community are weakly interconnected._
- **Why does `react-router` connect `App.tsx` to `package.json`, `Home.tsx`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Why does `motion` connect `Home.tsx` to `package.json`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._