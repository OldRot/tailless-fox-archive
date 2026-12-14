# Bilardo — mobil paketler (Capacitor)

Web oyunu (`../`) bu klasördeki Capacitor projesiyle Android APK/AAB ve iOS uygulamasına sarılır.

## Android (Windows'ta derlenebilir)

Ön: Node 18+, JDK 17+, Android SDK (`ANDROID_HOME`).

```powershell
npm install
npm run sync                    # ../ oyun dosyalarını www/ altına kopyalar + cap sync
npx cap add android             # ilk seferde
npm run sync
cd android; .\gradlew.bat assembleDebug
# çıktı: android\app\build\outputs\apk\debug\app-debug.apk
```

Mağaza sürümü için `gradlew assembleRelease` + imzalama (bkz. Capacitor/Android docs).

## iOS

iOS paketi (` .ipa` / TestFlight) yalnızca macOS + Xcode'da derlenebilir:

```bash
npm install
npm run sync
npx cap add ios                 # macOS'ta
npx cap open ios                # Xcode'da arşivle / TestFlight'a gönder
```

Windows'tan iOS kurulumu için anında seçenek **PWA**: iPhone'da Safari → Paylaş → *Ana Ekrana Ekle* (oyun zaten PWA manifest + service worker ile kurulabilir).

## Not

`www/` üretilmiş kopyadır (gitignore'da); `npm run sync` yeniden üretir.
