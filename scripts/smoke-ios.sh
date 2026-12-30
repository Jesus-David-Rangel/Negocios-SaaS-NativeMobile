#!/usr/bin/env bash
# Compila para simulador, instala, arranca, captura y falla si la app se cierra.
set -euo pipefail
mkdir -p shots
xcodebuild -project ios/Negocios.xcodeproj -scheme Negocios -configuration Release -sdk iphonesimulator \
  -destination 'generic/platform=iOS Simulator' -derivedDataPath build CODE_SIGNING_ALLOWED=NO build -quiet
ID=$(xcrun simctl list devices available | grep -m1 -E "iPhone 1[5-9]" | grep -oE "[0-9A-F-]{36}")
xcrun simctl boot "$ID"; xcrun simctl bootstatus "$ID" -b
xcrun simctl install "$ID" build/Build/Products/Release-iphonesimulator/Negocios.app
PID=$(xcrun simctl launch "$ID" co.jesusrangel.negocios | awk '{print $2}')
sleep 15
xcrun simctl io "$ID" screenshot shots/ios.png
ps -p "$PID" >/dev/null
