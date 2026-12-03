#!/usr/bin/env bash
# One-time setup after cloning: deps, graphify graph + git hooks.
set -euo pipefail
cd "$(dirname "$0")/.."
(cd web && npm ci)
go mod download
command -v graphify >/dev/null || pip install graphifyy
graphify update .
graphify hook install
echo "Ready. In IntelliJ, run the 'Dev (API + Web)' configuration."
