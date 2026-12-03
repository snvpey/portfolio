# Graph Report - portfolio  (2026-12-03)

## Corpus Check
- 23 files · ~5,413 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .xml 4)

## Summary
- 154 nodes · 158 edges · 15 communities (11 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- package.json
- compilerOptions
- compilerOptions
- health_test.go
- Product
- Design
- App.tsx
- .oxlintrc.json
- vercel.json
- scripts
- React + TypeScript + Vite
- tsconfig.json
- github.com/snvpey/portfolio
- Launch checklist
- setup.sh

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 18 edges
2. `compilerOptions` - 15 edges
3. `Product` - 12 edges
4. `Design` - 11 edges
5. `Launch checklist` - 8 edges
6. `Portfolio Alexis Hummel` - 5 edges
7. `scripts` - 5 edges
8. `Health()` - 4 edges
9. `react` - 4 edges
10. `TestHealth()` - 3 edges

## Surprising Connections (you probably didn't know these)
- `TestHealth()` --calls--> `Health()`  [INFERRED]
  api/health_test.go → api/health.go

## Import Cycles
- None detected.

## Communities (15 total, 4 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.13
Nodes (19): oxlint, @types/node, @types/react, @types/react-dom, typescript, vite, @vitejs/plugin-react, devDependencies (+11 more)

### Community 1 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+11 more)

### Community 2 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 4 - "Product"
Cohesion: 0.17
Nodes (12): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product (+4 more)

### Community 5 - "Design"
Cohesion: 0.18
Nodes (11): Color, Design, Imagery, Layout conventions (familiar structures), Modes, Motion, Shape and space, Stop using (+3 more)

### Community 6 - "App.tsx"
Cohesion: 0.21
Nodes (6): react, react-dom, dependencies, react@^19.3.1, react-dom@^19.3.1, App()

### Community 7 - ".oxlintrc.json"
Cohesion: 0.33
Nodes (5): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 8 - "vercel.json"
Cohesion: 0.40
Nodes (4): buildCommand, installCommand, outputDirectory, rewrites

### Community 9 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 10 - "React + TypeScript + Vite"
Cohesion: 0.50
Nodes (3): Expanding the Oxlint configuration, React Compiler, React + TypeScript + Vite

### Community 13 - "Launch checklist"
Cohesion: 0.10
Nodes (15): Commands, graphify, Portfolio Alexis Hummel, Stack, Working modes, Accessibility and UX, Forms, Growth (+7 more)

## Knowledge Gaps
- **1 isolated node(s):** `github.com/snvpey/portfolio`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 103 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Product` connect `Product` to `Launch checklist`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **What connects `github.com/snvpey/portfolio` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `Design` connect `Design` to `Launch checklist`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Should `Launch checklist` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._