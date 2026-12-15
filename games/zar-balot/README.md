# 🎲 Zar Balot — TAILLESS FOX TF-010

Tek cihazda 2-4 kişinin sırayla oynadığı zar parti oyunu (100 puana ilk ulaşan kazanır).
İnsan ve bot oyuncular karışık oynayabilir.

## Oynama

- **Canlı:** `https://tailless-fox-archive.onrender.com/games/zar-balot/`
- **Puanlama:** Zarların toplamı · Çift zar +10 · Toplam 7 ("Şanslı 7") +7 · 6+6 BALOT +15 ekstra (toplam 37)

## Dosyalar

| Dosya | Açıklama |
|---|---|
| `index.html` / `style.css` / `game.js` | Oyun (tek dosya prototipten CSP uyumlu ayrı dosyalara bölünmüştür) |
| `assets/dice.glb` | Blender ile üretilmiş zar çifti (4 cm, yuvarlatılmış küp, pip diskleri; sonraki zar/domino oyunlarında kullanılabilir) |
| `dice.blend` | Blender kaynak sahnesi |
| `blender/build_dice.py` | Blender 5.x üretim scripti |

## Zar modelini yenileme

```powershell
& "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" --background --factory-startup --python blender\build_dice.py
# -> dice.blend, assets/dice.glb (assets/dice-preview.png dogrulama render'i)
```

Not: Oyun sayfasındaki reklam/bağış alanları (`adSlot`/`donateLink`) placeholder'dır; gerçek hesap adımı ayrıca ele alınacaktır.
