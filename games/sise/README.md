# 🍾 Şişe (TF-007 ileriye dönük asset)

Şişe Çevirme oyunu sitede **gizli kayıttır** (`hidden: true`, TF-007). Bu klasör ileride
3B parti masası görselinde kullanılmak üzere üretilmiş şişe modelini tutar; site listesinde
gorunmez (proje kaydı listeyi surer, bu klasorun kendisi listeye cikmaz).

## Dosyalar

| Dosya | Açıklama |
|---|---|
| `assets/bottle.glb` | Lathe profilli yeşil cam şişe (48 dilim, etiket bandı + kırmızı şerit, ~31 cm) |
| `bottle.blend` | Blender kaynak sahnesi |
| `blender/build_bottle.py` | Blender 5.x üretim scripti |

## Yenileme

```powershell
& "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" --background --factory-startup --python blender\build_bottle.py
# -> bottle.blend, assets/bottle.glb (+ assets/bottle-preview.png dogrulama render'i)
```
