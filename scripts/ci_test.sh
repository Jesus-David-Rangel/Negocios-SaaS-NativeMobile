#!/usr/bin/env bash
set -euo pipefail
# Temporal: compara main (ba17c88) con esta rama en el mismo emulador.
git worktree add /tmp/main ba17c88
(cd /tmp/main && bun install --frozen-lockfile && bun run build && gradle -p android assembleDebug)
python3 scripts/android_test.py /tmp/main/android/app/build/outputs/apk/debug/app-debug.apk android/app/build/outputs/apk/debug/app-debug.apk
