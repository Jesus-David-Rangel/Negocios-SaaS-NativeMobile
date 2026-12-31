#!/usr/bin/env bash
# Guarda métricas y capturas en la rama ci-capturas.
set -euo pipefail
dir=$(mktemp -d); cp -r shots/. "$dir"/
git config user.name ci; git config user.email ci@users.noreply.github.com
git checkout -q --orphan ci-capturas; git rm -rqf --cached .
mkdir -p resultados; cp "$dir"/* resultados/; git add resultados
git commit -qm "Resultados de la prueba en Android [skip ci]" && git push -qf origin HEAD:ci-capturas
