#!/usr/bin/env bash
# ACE setup — runs before services start or restart.
# Invoked by `POST /api/run-setup`, the local engine file watcher, and `ace run`.
# Must be **idempotent** (safe to run many times).
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")" && pwd)"

echo "[ace-setup] installing dependencies…"

if command -v pnpm >/dev/null 2>&1; then
  (cd "${REPO_ROOT}" && pnpm install)
elif command -v npm >/dev/null 2>&1; then
  (cd "${REPO_ROOT}" && npm install)
else
  echo "[ace-setup] no package manager found — skipping install"
fi

echo "[ace-setup] done"
