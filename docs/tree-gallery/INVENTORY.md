# Ağaç envanteri — galeri sırası

Kaynak repo: `~/.opencode/Workspace/fps-godot` (DEADZONE). Sitede önceden ağaç görseli/asseti yoktu
(2026-12-15 taraması: yalnızca `node_modules` içindeki ilgisiz `elementtree`/`tree-kill` eşleşmeleri).

## FPS-Godot ağaçları (galeri kapsamı, 11)

| # | Tür | Model | Durum |
|---|---|---|---|
| 1 | Kızılağaç (Alder) | `assets/trees/tree_alder.glb` (302.280 B) | ✔ Yayında — `assets/trees/tree-alder.png` (Blender render, yükseklik ~10,8 m) |
| 2 | Kayın (Beech) | `assets/trees/tree_beech.glb` (464.968 B) | ✔ Yayında — `assets/trees/tree-beech.png` (yükseklik ~11,6 m) |
| 3 | Huş (Birch) | `assets/trees/tree_birch.glb` (533.016 B) | ⏳ |
| 4 | Ihlamur (Linden) | `assets/trees/tree_linden.glb` (562.740 B) | ⏳ |
| 5 | Akçaağaç (Maple) | `assets/trees/tree_maple.glb` (392.732 B) | ⏳ |
| 6 | Meşe (Oak) | `assets/trees/tree_oak.glb` (321.952 B) | ⏳ |
| 7 | Çam (Pine) | `assets/trees/tree_pine.glb` (328.616 B) | ⏳ |
| 8 | Kavak (Poplar) | `assets/trees/tree_poplar.glb` (294.204 B) | ⏳ |
| 9 | Ladin (Spruce) | `assets/trees/tree_spruce.glb` (328.628 B) | ⏳ |
| 10 | Realistic Tree | `assets/realistic_tree.glb` (321.952 B) + `.blend` | ⏳ (boyut, meşe GLB ile aynı — render'da karşılaştırılacak) |
| 11 | Ölü Ağaç Gövdesi (Dead Tree Trunk) | `assets/polyhaven/dead_tree_trunk/` (glTF + 1k dokular) | ⏳ **Not:** Poly Haven kaynağı — kendi üretimimiz değil; sayfada kaynak belirtilerek yayınlanır |

Ayrıca projede: `assets/trees_showcase.blend`, kökte grup görünümleri `trees_shot.png` (425 KB) /
`trees_closeup.png` (290 KB) — galeride tekil görünümler tercih ediliyor, bunlar ileride toplu
bölümde kullanılabilir.

## OT tarafındaki ek türler (galeri kapsamı dışı, ileride istenirse)

OT asset paketindeki 14 türden FPS listesiyle kesişenler: kayın, huş, ıhlamur, akçaağaç, meşe, çam,
kavak, ladin. OT'a özgü ek türler: kiraz (cherry), kestane (chestnut), servi (cypress), karaağaç (elm),
palmiye (palm), söğüt (willow). FPS'e özgü: kızılağaç (alder).

## Üretim yöntemi (her tur aynı)

1. `docs/tree-gallery/render_tree.py` — Blender 5.3 `--background --factory-startup --python`,
   GLB içe aktar, gövde mesh'ine kahverengi kabuk malzemesi (Godot'taki görünüm), güneş + gökyüzü
   ışığı, şeffaf zemin, bbox'a göre kadraj, 1000×1250 Eevee render → `assets/trees/tree-<tur>.png`.
2. Görünümü gözle doğrula (yaprak/gövde/kadraj).
3. `trees.html`'ye kartı işle (başlık TR+EN, açıklama, model adı, yükseklik, render notu);
   "yakında" yer tutucularını birer birer gerçek karta çevir.
4. Tarayıcıda doğrula, commit + normal push (force asla).

İlk deneme notu (kızılağaç, 2026-12-15): ilk render'da gövde malzemesi beyaza düştüğü için script
güncellendi (bkz. `render_tree.py` içindeki bark malzemesi); ikinci render kabul edildi.
