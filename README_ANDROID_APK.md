# LAPKUT Secret Code — Android APK Build Guide (Capacitor 7)

সম্পূর্ণ **১০০% অফলাইন** Android APK তৈরির প্রজেক্ট (`com.lapkut.secretcode`)।
এই প্রজেক্টে কোনো সার্ভার, ইন্টারনেট পারমিশন (`INTERNET` permission সরানো হয়েছে), Firebase বা API Key লাগে না।

---

## অ্যাপের ফিচার ও সিকিউরিটি
- **AES-256-GCM + PBKDF2-SHA256** (Random 16-byte Salt & 12-byte IV, ১০০% অফলাইন Web Crypto API)
- **৬৪-ইমোজি (Lossless)** ও **Base64** এনকোডিং ফরম্যাট (Settings থেকে পরিবর্তনযোগ্য)
- **App Lock Screen** (প্রতিবার অ্যাপ খোলার সময় পাসওয়ার্ড `০১৩০৪৭৬৩৩৬০` / `01304763360`)
- **Encode Message**, **Decode Message**, **History**, **Favorites**, **Settings** (Log Out ও Splash Preview সহ), **About** (`বাংলা` / `हिन्दी` / `English` ভাষা পরিবর্তন)
- Neon Pink, Purple & Blue ডিজাইন + কাস্টম Android Launcher Icon ও Dark Splash Screen

---

## পদ্ধতি ১: GitHub Actions দিয়ে স্বয়ংক্রিয় APK তৈরি (সবচেয়ে সহজ)
১. এই সম্পূর্ণ প্রজেক্টটি GitHub Repository-তে Push করুন।
২. GitHub-এর **Actions** ট্যাবে যান → **Build Android APK (LAPKUT Secret Code)** স্বয়ংক্রিয়ভাবে চলবে।
৩. বিল্ড শেষ হলে **Artifacts** থেকে ডাউনলোড করুন:
   - `LAPKUT-Secret-Code-debug-apk` (`app-debug.apk` — সরাসরি ফোনে ইনস্টল করা যাবে)
   - `LAPKUT-Secret-Code-release-apk` (`app-release-unsigned.apk`, অথবা নিচের Secrets দিলে signed `app-release.apk`)

### Signed Release APK তৈরি করতে (Optional)
নিচের ৪টি Secret GitHub Repo → **Settings → Secrets and variables → Actions**-এ যোগ করুন:
- `ANDROID_KEYSTORE_BASE64` (`base64 -w 0 lapkut-release.keystore`)
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`

---

## পদ্ধতি ২: Android Studio দিয়ে APK তৈরি (Windows / Mac / Linux)
### প্রয়োজনীয় টুলস
- **Node.js 22+**
- **Java JDK 21 (Temurin)**
- **Android Studio** (Android SDK 35, Build Tools সহ)

### ধাপসমূহ
```bash
# ১. ডিপেন্ডেন্সি ইনস্টল
npm install

# ২. ওয়েব অ্যাপ বিল্ড ও Android প্রজেক্টে সিঙ্ক
npm run build
npx cap sync android

# ৩. Android Studio ওপেন
npx cap open android
```
Android Studio ওপেন হলে:
- **Debug APK:** `Build → Build Bundle(s) / APK(s) → Build APK(s)`
- **Signed Release APK:** `Build → Generate Signed Bundle / APK → APK` (নতুন Keystore তৈরি করুন বা নিজেরটি ব্যবহার করুন)

---

## পদ্ধতি ৩: কমান্ড লাইনে Gradle দিয়ে APK তৈরি
```bash
npm run build
npx cap sync android
cd android

# Debug APK (android/app/build/outputs/apk/debug/app-debug.apk)
./gradlew assembleDebug

# Release APK (android/app/build/outputs/apk/release/)
./gradlew assembleRelease
```

### Keystore তৈরি ও Release Signing (কমান্ড লাইন)
```bash
keytool -genkey -v -keystore android/lapkut-release.keystore \
  -alias lapkut -keyalg RSA -keysize 2048 -validity 10000
```
এরপর `android/keystore.properties.example` কপি করে `android/keystore.properties` বানান এবং আপনার পাসওয়ার্ড ও অ্যালিয়াস দিন।

---

## গুরুত্বপূর্ণ ফাইলসমূহ
- `capacitor.config.json` — Capacitor 7 কনফিগারেশন (`com.lapkut.secretcode`)
- `android/` — সম্পূর্ণ Android Studio ও Gradle প্রজেক্ট
- `android/app/src/main/AndroidManifest.xml` — ১০০% অফলাইন ম্যানিফেস্ট (`INTERNET` পারমিশন নেই)
- `android/app/build.gradle` — Release Signing সাপোর্টসহ Gradle বিল্ড কনফিগ
- `.github/workflows/build-android-apk.yml` — Node 22 + Java 21 অটোমেটিক APK বিল্ড ওয়ার্কফ্লো
