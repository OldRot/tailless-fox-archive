# 🔫 Rus Ruleti Partisi — TAILLESS FOX TF-009

2-12 arkadaşla oynanan, tamamen sanal ve çizgi film tarzı 3B parti oyunu.
Blender ile modellenmiş oyuncak revolver (`assets/revolver.glb`) kullanılır; gerçek bir silah içermez.

## Oynama

- **Canlı:** `https://tailless-fox-archive.onrender.com/games/rulet/`
- **Modlar:** Aynı cihazda geçişli (2-12 kişi) · Botlarla tek kişi · Online oda (en fazla 12 oyuncu)
- **Online:** Oda kur → kodu/link paylaş → herkes katılsın → ev sahibi **Oyunu Başlat**'a bassın.
  Online sunucu için Bilardo ile aynı relay kullanılır: `../bilardo/server/` (çok oyunculu oda destekler).

## Kurallar

- Her oyuncu sırası gelince **silindiri çevirebilir** (ritüel/animasyon) ve **tetik çeker**.
- Her çekişte 6 gözden 1'i dolu: boş = sıra geçer, dolu = oyuncu elenir.
- Son kalan kazanır; elenenler oyunu izler.

## Dosyalar

| Dosya | Açıklama |
|---|---|
| `index.html` / `style.css` / `game.js` | Oyun (Three.js; vendor Bilardo ile paylaşılır: `../bilardo/vendor/`) |
| `blender/build_revolver.py` | Blender 5.x prosedürel revolver modeli → `rulet.blend` + GLB + kapak görseli |
| `assets/revolver.glb` | Blender'dan gelen model; dönen parça `CylinderSpin` grubudur |
| `sw.js` / `manifest.webmanifest` | PWA (kurulabilir, offline) |

## Blender modelini yenileme

```powershell
& "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" --background --factory-startup --python blender\build_revolver.py
```
