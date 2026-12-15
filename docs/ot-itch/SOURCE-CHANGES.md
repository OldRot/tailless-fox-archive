# OT — build sonrası kaynak değişiklikleri (2026-12-15 gece anlık görüntüsü)

Mevcut yerel zip (`asset-paket/ot-prototype-windows.zip`) **14 Ara 2026 22:24** tarihli build'i içerir:

- `OT.exe` — 104,07 MB — `4a9eaded8955ef789ab02651ed9d2dde80328fbb342bd2a6db4db33e86305668`
- `OT.pck` — 2,73 MB — `6691ddd6579e5ce5ba15194ebcf8e78e4cbb9de1f8c7da1baf3f48550e22c88d`
- Build tabanı: `ea15a66` (13 Ara 11:48) sonrası kaynak değişikliği olmadan alınan export.

## Build'den sonraki commitler (15 Ara, 9 adet)

| Saat | Commit | Özet | Ana dosyalar |
|---|---|---|---|
| 03:07 | `6c21b7d` | Targets 1-6: temiz menü, shader geçişi, ot, hız sabitleyici, farlar | `main_menu.gd`, `hud.gd`, `suv.gd`, `weather_system.gd`, `shaders/*`, `project.godot`, lab sahneleri |
| 03:19 | `748a71c` | Playtest kontrol listesi + doküman senkronu | `BRIEF.md`, `README.md`, `plan/*` (runtime değişikliği yok) |
| 04:00 | `79f7564` | Kokpit kamera geçişi (C tuşu, target 7) | `suv.gd`, `tests/` |
| 04:04 | `aaa198b` | Kokpit iç iskeleti: gösterge rafı + direksiyon kolonu | `suv.gd`, `tests/` |
| 04:05 | `95e0b39` | Kokpit detayı: dikiz aynası | `suv.gd`, `tests/` |
| 04:08 | `aa7a2f1` | Kokpit detayı: güneşlikler + A sütunları | `suv.gd`, `tests/` |
| 04:12 | `517813f` | Açık dünya rota işaretleri (anten→istasyon) | `open_world_terrain.gd`, `tests/` |
| 04:13 | `5ddf7fa` | SUV aksesuarları (tavan sepeti, jerry-can, yedek lastik) | `assets/vehicle/accessories/*.glb`, `tools/build_suv_accessories.py` |
| 04:16 | `edbd648` | Hava çeşitliliği: sisli havada yer sisi şeridi | `weather_system.gd`, `tests/` |

## Anlık görüntü anındaki çalışma ağacı durumu

- Değiştirilmiş (commit edilmemiş): `scripts/vehicle_asset_visual.gd`
- Not: Kaynak hâlâ değişiyor olabilir; sabah akışı için bkz. `EXPORT-CHECKLIST.md`.

## Zip'e etkisi

Mevcut zip; Targets 1-6 menü/shader/ot/hız sabitleyici/far iyileştirmelerini, kokpit kamera+detaylarını,
rota işaretlerini ve yer sisini **içermez**. Aksesuar GLB'leri oyuna henüz bağlanmadığı için
build'e girseler de görünmezler (yeniden export'ta zararsız eşlik ederler).
Bu yüzden sabah **yeniden export + zip tazeleme** önerilir.
