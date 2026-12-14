# 🎱 Bilardo (8 Top) — TAILLESS FOX TF-008

Arkadaşlarla oynanan tarayıcı bilardosu. Masa **Blender** ile modellendi.

## Oynama

- **Canlı (site içinde):** `https://tailless-fox-archive.onrender.com/games/bilardo/`
- **Modlar:** Bilgisayara karşı · Aynı cihazda 2 oyuncu · Online oda (oda kur → kodu/link paylaş → arkadaşın katılır)
- **Kontroller:** Fareyle gez = nişan, telefonda sürükle = nişan çevir, güç kaydırıcısı + **VUR**. Kamera: 3B / Üstten.
- **Kurallar:** 8 top; ilk sokan grubunu (katı/şeritli) alır, top sokan devam eder, beyaz düşerse faul + top koyma, erken 8 top oyunu rakibe yazar.

## Dosyalar

| Dosya | Açıklama |
|---|---|
| `index.html` / `style.css` / `game.js` | Oyun (Three.js, kendi fizik motoru) |
| `blender/build_pool_table.py` | Blender 5.x prosedürel masa modeli → `.blend` + GLB + kapak görseli |
| `assets/pool-table.glb` | Blender'dan gelen masa (keçe yüzeyi y=0, alan 2.54×1.27 m) |
| `bilardo.blend` | Blender kaynak sahnesi |
| `vendor/three/` | Three.js r160 (CSP `script-src 'self'` nedeniyle yerelde) |
| `server/` | Online oda relay sunucusu (Node/ws) — ayrı Render servisi olarak deploy edilir |
| `mobile/` | Capacitor Android/iOS projesi; `bilardo.apk` derlenmiş debug APK |
| `sw.js` / `manifest.webmanifest` | PWA (kurulabilir, offline) |

## Blender modelini yenileme

```powershell
& "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" --background --factory-startup --python blender\build_pool_table.py
# -> bilardo.blend, assets\pool-table.glb, ../../assets/projects/bilardo-cover.png
```

## Online sunucu

Bkz. `server/README.md`. Özet: sunucuyu ayrı Render Web Service yap, `wss://...` adresini oyundaki **Online sunucu** alanına gir.

## Mobil

Bkz. `mobile/README.md`. Android APK hazır: `bilardo.apk`. iOS: PWA (Safari → Ana Ekrana Ekle) veya macOS'ta Xcode ile `mobile/ios` projesi.

## Yol haritası (5 arkadaş oyunu)

1. ✅ **Bilardo (TF-008)** — bu oyun
2. Şişe Çevirme (TF-007, geliştirme sürümü mevcut)
3. Kart oyunu (ör. Pişbirik / Uno tarzı)
4. Domino
5. Tavla veya Kelime oyunu

Sıradaki oyunun seçimi site sahibinde; her oyun aynı kalıpla yayınlanır: Blender görseli + tarayıcı (PWA) + Capacitor APK/iOS iskeleti + online oda altyapısı.
