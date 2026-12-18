# Prop Fabrikası — parametreli low-poly prop üretici

Blender headless ile komut satırından oyun prop'ları üretir: her model için FBX + küçük resim (thumbnail) çıkarır.

## Gereksinim
- Blender 5.x (`blender.exe` PATH'de olmalı)
- Python 3.10+ (yalnızca betik sözdizimi kontrolü için; üretim Blender'ın Python'ıyla olur)

## Kullanım
```
blender --background --factory-startup --python uret_60.py -- <cikti_dir>
```
Çıktı: `<cikti_dir>/paket60/fbx/*.fbx` + `<cikti_dir>/paket60/render/*.png`
(60 model: kaya varyantları, ağaçlar, kasalar, variller, barikatlar, kamp ateşi, fenerler, sandıklar, mobilyalar, çadırlar, kılıç/balta/kalkan, iksirler, sütunlar, araba enkazları, koniler, lastik, yol bariyeri, sokak lambası, yatak rulo...)

## Notlar
- Modeller metre ölçüsündedir, origin yerde merkezde, tek tıkla Unity/Godot/Unreal'a import edilir.
- Üretim betiğindeki `ENTRIES` listesinden model ekleyip/çıkarıp kendi paketinizi üretebilirsiniz.
- Bu fabrikanın çıktısı `OldRot/blender-game-assets` reposundaki "Zombie Survival & Fantasy Props VOL.1" paketidir.
