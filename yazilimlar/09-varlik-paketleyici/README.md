# Varlık Paketleyici

FBX klasörü + render klasöründen satışa hazır ZIP (model listeli README ile) üretir.

## Kullanım
```
python paketle.py <fbx_dir> <render_dir> <paket_adi> [--cikti DIR]
```
render klasörünün üstünde `kontakt.png` varsa pakete eklenir. ZIP içeriği: `fbx/`, `render/`, `kontakt.png`, `README.md`.
