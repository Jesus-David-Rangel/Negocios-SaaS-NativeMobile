#!/usr/bin/env bash
# Instala, arranca dos veces en frío, captura y falla si la app se cierra.
set -euo pipefail
mkdir -p shots
P=co.jesusrangel.negocios
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
for i in 1 2; do
  adb shell am force-stop $P
  adb shell am start -W -n $P/.MainActivity | tee -a shots/arranque.txt
  sleep 12
done
adb exec-out screencap -p > shots/android.png
adb shell pidof $P
adb logcat -d > shots/logcat.txt
! grep -E "FATAL EXCEPTION|Uncaught (Type|Reference|Syntax)?Error" shots/logcat.txt
