#!/usr/bin/env bash
# Solo macOS. Compila sin firma y empaqueta un IPA (no instalable hasta firmarlo).
set -euo pipefail
cd "$(dirname "$0")/.."
scripts/build-web.sh
source version.properties
xcodebuild -project ios/Negocios.xcodeproj -scheme Negocios -configuration Release -sdk iphoneos \
  -destination 'generic/platform=iOS' -derivedDataPath build CODE_SIGNING_ALLOWED=NO \
  MARKETING_VERSION="$versionName" CURRENT_PROJECT_VERSION="$versionCode" build
rm -rf build/Payload && mkdir -p build/Payload
cp -R build/Build/Products/Release-iphoneos/Negocios.app build/Payload/
(cd build && zip -qr Negocios-sin-firmar.ipa Payload)
echo build/Negocios-sin-firmar.ipa
