#!/usr/bin/env bash
# Guarda las capturas en la rama ci-capturas.
set -euo pipefail
dir=$(mktemp -d); cp -r shots/. "$dir"/; rm -f "$dir"/logcat.txt
git config user.name ci; git config user.email ci@users.noreply.github.com
if git fetch -q origin ci-capturas; then git checkout -qf FETCH_HEAD; else git checkout -q --orphan ci-capturas; git rm -rqf .; fi
mkdir -p "capturas/$1"; cp "$dir"/* "capturas/$1"/; git add "capturas/$1"
git commit -qm "Capturas $1" && git push -q origin HEAD:ci-capturas
