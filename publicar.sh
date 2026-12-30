#!/usr/bin/env bash
# Sube el proyecto a GitHub sin sobrescribir main.
set -e
cd "$(dirname "$0")"
REPO=https://github.com/Jesus-David-Rangel/Negocios-SaaS-NativeMobile.git
[ -d .git ] || git init -q -b main
git remote get-url origin >/dev/null 2>&1 || git remote add origin "$REPO"
git fetch -q origin
if git rev-parse -q --verify origin/main >/dev/null; then
  git checkout -q -B optimizacion-rendimiento
  git reset -q origin/main                 # parte de tu historial, sin tocar los archivos locales
  git add --ignore-removal .               # conserva archivos que solo existan en tu repo
  git add -A web/src                       # aplica los archivos movidos del código web
  git diff --cached --quiet || git commit -qm "Negocios 1.0.2: rendimiento, organización, iconos y CI"
  git push -u origin optimizacion-rendimiento
  echo "Listo: abre un Pull Request de optimizacion-rendimiento hacia main."
else
  git add -A
  git commit -qm "Negocios 1.0.2"
  git push -u origin HEAD:main
fi
