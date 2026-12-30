#!/usr/bin/env bash
# Genera APK de depuración y AAB. Con ANDROID_KEYSTORE_FILE definido, también APK release firmado.
set -euo pipefail
cd "$(dirname "$0")/.."
scripts/build-web.sh
command -v gradle >/dev/null || { echo "Instala Gradle 8.7 (o abre android/ en Android Studio)"; exit 1; }
tasks="assembleDebug bundleRelease"
[ -n "${ANDROID_KEYSTORE_FILE:-}" ] && tasks="$tasks assembleRelease"
gradle -p android $tasks
find android/app/build/outputs -name '*.apk' -o -name '*.aab'
