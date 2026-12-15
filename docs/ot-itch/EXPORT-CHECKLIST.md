# OT itch zip tazeleme — sabah akışı (export + doğrulama)

Amaç: 14 Aralık build'i içeren mevcut yerel zip'i, güncel kaynakla yeniden export edip
itch'e yüklemeye hazır, doğrulanmış bir zip ile değiştirmek.
(Zip'i **şimdi** yeniden üretme — kaynak hâlâ değişiyor; bu liste sabah için hazırlandı.)

## 1) Kaynağı sabititle

- [ ] OT deposunda `git status` — kirli dosyaları commit'le ya da stash'le
      (bu geceden kalan: `scripts/vehicle_asset_visual.gd`).
- [ ] `git log -1 --oneline` ile HEAD'i not al; bu, manifest'e işlenecek.

## 2) Testleri koş (kapı)

OT proje kökünden (README'deki komutlar, Godot 4.7.2):

```powershell
& "Godot_v4.7.2-stable_win64_console.exe" --headless --path . --quit-after 600
& "Godot_v4.7.2-stable_win64_console.exe" --headless --path . -s res://tests/test_vehicle_dynamics.gd
& "Godot_v4.7.2-stable_win64_console.exe" --headless --path . -s res://tests/test_open_world.gd
```

Tümü geçmeden export'a geçme.

## 3) Yeniden export

```powershell
& "Godot_v4.7.2-stable_win64_console.exe" --headless --path . --export-release "Windows Desktop" "build/windows/OT.exe"
```

- Preset: `export_presets.cfg` → "Windows Desktop", çıktı `build/windows/OT.exe`.
- `OT.exe`/`OT.pck` zaman damgalarının HEAD commit saatinden **yeni** olduğunu doğrula.

## 4) Zip'i tazele (güncellenmiş script)

Site kökünden:

```powershell
powershell -ExecutionPolicy Bypass -File docs\ot-itch\build-ot-zip.ps1
```

Çıktı: `<tailless-fox-ana-site>\asset-paket\ot-prototype-windows.zip` (repo dışı).
Manifest artık kaynak HEAD'i, kirli dosya listesini ve build zamanını da yazar;
zip'i `asset-paket\ot-prototype-MANIFEST.txt` ile karşılaştır.

## 5) Zip doğrulama

- [ ] İçerik yalnızca: `OT.exe`, `OT.pck`, `README-itch.txt`
- [ ] CRC: `python -c "import zipfile; print(zipfile.ZipFile('<zip>').testzip())"` → `None`
- [ ] Boyut makul (önceki: 38,9 MB; itch sınırı 200 MB/dosya)
- [ ] Manifest SHA-256'ları zip içindeki dosyalarla eşleşiyor

## 6) Duman testi (smoke)

- [ ] Zip'i boş bir klasöre aç, `OT.exe`'yi başlat; ana menü açılıyor mu, eksik `.pck` hatası yok mu (60 sn içinde kapat).

## 7) itch.io yükleme (hesap adımı — sabah)

- [ ] Tür: Game, **Downloadable**, platform: Windows, fiyat: Free / pay what you want
- [ ] Kapak adayları (`ot-prototype/docs/`): `open-world.jpg`, `cockpit.jpg`, `main-menu.jpg`, `doors-open.jpg`, `lab-thumb.jpg`, `trunk-open.jpg`
- [ ] Metin: `docs/itch-pages.md` §4 taslağını genişlet
- [ ] Yeni `MANIFEST.txt`'yi bu repoya kopyala (`docs/ot-itch/MANIFEST.txt`) ve commit+push yap

## Arka plan

Build sonrası değişikliklerin listesi: `SOURCE-CHANGES.md`.
Önceki gece hazırlığı: `build-ot-zip.ps1` + `README-itch.txt` (bu klasör).
