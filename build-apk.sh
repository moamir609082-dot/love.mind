#!/usr/bin/env bash
set -euo pipefail

echo "=== LAPKUT Secret Code — Android APK Builder ==="

for cmd in node npm java; do
  if ! command -v "$cmd" >/dev/null 2>&1; then
    echo "ERROR: '$cmd' not found. Install Node.js 22+, Java JDK 21, and Android SDK first."
    exit 1
  fi
done

if [ -z "${ANDROID_HOME:-}" ] && [ -z "${ANDROID_SDK_ROOT:-}" ]; then
  echo "WARNING: ANDROID_HOME is not set. Ensure android/local.properties defines sdk.dir."
fi

echo "1) Installing npm dependencies..."
npm ci || npm install

echo "2) Type-checking & building web app (unchanged UI & features)..."
npm run lint
npm run build
rm -f dist/*.zip

echo "3) Syncing web bundle into Capacitor Android project..."
npx cap sync android

echo "4) Building Debug APK & Release APK..."
chmod +x android/gradlew
(cd android && ./gradlew assembleDebug assembleRelease --no-daemon)

echo "=== DONE! ==="
echo "Debug APK:   android/app/build/outputs/apk/debug/app-debug.apk"
echo "Release APK: android/app/build/outputs/apk/release/"
