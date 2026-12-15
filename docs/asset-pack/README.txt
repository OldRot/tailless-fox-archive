TAILLESS FOX — Blender Asset Paketi
=====================================
Kendi uretimim Blender assetleri ve uretim scriptleri. Hepsi sifirdan
prosedurel Python ile modellenmistir (ucuncu taraf/indirilmis asset YOK).

ICERIK
------
bilardo/      9ft Amerikan bilardo masasi (2.54 x 1.27 m oyun alani)
  pool-table.glb      GLB model (kece yuzeyi y=0 referansli)
  bilardo.blend       Blender kaynak sahnesi
  build_pool_table.py Blender 5.x uretim scripti (headless tekrar uretilebilir)
revolver/     Cizgi film tarzi oyuncak revolver (sanal parti oyunu icin)
  revolver.glb        GLB model (namlu +X; donecek silindir grubu: CylinderSpin)
  rulet.blend         Blender kaynak sahnesi
  build_revolver.py   Blender 5.x uretim scripti
ot-vehicle/   Arazi araci govdesi (Godot prototipi icin)
  offroad_suv_body_high.glb   Yuksek detay govde
  offroad_suv_body_lod.glb    LOD govde
  offroad_suv_wheel.glb       Tekerlek
  offroad_suv.blend           Blender kaynak sahnesi
  build_offroad_vehicle.py    Uretim scripti
ot-trees/     14 tur agac GLB'si (kayin, hus, kiraz, kestane, servi, karaagac,
              ihlamur, akcaagac, mese, palmiye, cam, kavak, ladin, sogut)
  tree_*.glb          GLB modeller
  trees.blend         Blender kaynak sahnesi
  build_trees.py      Uretim scripti

KULLANIM
--------
- Blender: .blend dosyalarini acin veya scriptleri headless calistirin:
    blender --background --factory-startup --python <script>.py
- Godot: .glb dosyalarini dogrudan assets klasorune surukleyin (ithal otomatik).
- Unity: GLB icin glTFast gibi bir import paketi gerekir.

LISANS: MIT (LICENSE.txt) — Copyright (c) 2026 Gokhan Kaya (OldRot)
MANIFEST.txt: dosya listesi, boyutlar ve SHA-256 ozetleri.
