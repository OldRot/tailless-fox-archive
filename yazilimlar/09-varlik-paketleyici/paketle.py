# Varlik Paketleyici: fbx + render klasorunden satisa hazir zip + README taslagi uretir
# Kullanim: python paketle.py <fbx_dir> <render_dir> <paket_adi> [--cikti DIR]
import argparse, os, zipfile, pathlib

ap = argparse.ArgumentParser()
ap.add_argument("fbx_dir"); ap.add_argument("render_dir"); ap.add_argument("paket_adi")
ap.add_argument("--cikti", default=".")
args = ap.parse_args()

fbx_dir = pathlib.Path(args.fbx_dir); render_dir = pathlib.Path(args.render_dir)
fbxs = sorted(fbx_dir.glob("*.fbx")); renders = sorted(render_dir.glob("*.png"))
if not fbxs:
    print("HATA: fbx bulunamadi:", fbx_dir); raise SystemExit(1)
outdir = pathlib.Path(args.cikti); outdir.mkdir(parents=True, exist_ok=True)
zipp = outdir / (args.paket_adi + ".zip")

readme = f"""# {args.paket_adi}

{len(fbxs)} model (FBX, metre olcegi, origin yerde merkezde) + {len(renders)} onizleme gorseli.

## Kurulum
- Unity/Godot/Unreal: fbx klasorunu surukle-birak import et.

## Modeller
""" + "\n".join(f"- {f.stem}" for f in fbxs) + """

## Lisans
Satici kosullari paketle birlikte gelir (itch.io/Gumroad sayfasina bakin).
"""

with zipfile.ZipFile(zipp, "w", zipfile.ZIP_DEFLATED) as z:
    for f in fbxs: z.write(f, arcname=f"fbx/{f.name}")
    for f in renders: z.write(f, arcname=f"render/{f.name}")
    kontakt = render_dir.parent / "kontakt.png"
    if kontakt.exists(): z.write(kontakt, arcname="kontakt.png")
    z.writestr("README.md", readme)
print(f"PAKET_TAMAM {zipp} ({os.path.getsize(zipp)//1024} KB, {len(fbxs)} model, {len(renders)} gorsel)")
