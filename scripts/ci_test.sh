#!/usr/bin/env bash
set -euo pipefail
python3 scripts/android_test.py /tmp/base.apk android/app/build/outputs/apk/debug/app-debug.apk
