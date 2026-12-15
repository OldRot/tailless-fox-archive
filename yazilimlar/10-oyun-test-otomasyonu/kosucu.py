# Oyun Test Otomasyonu: Unity projesinde build + dogrulama + ekran goruntusu kosucusu
# Varsayilan DRY-RUN: yalniz adimlari basar. Gercek kosu: --calistir
import argparse, os, pathlib, subprocess, sys

ap = argparse.ArgumentParser()
ap.add_argument("--proje", required=True)
ap.add_argument("--unity", default=os.environ.get("UNITY_EXE", ""))
ap.add_argument("--calistir", action="store_true")
a = ap.parse_args()

proje = pathlib.Path(a.proje)
unity = a.unity or r"C:\Program Files\Unity\Hub\Editor\6000.6.11f1\Editor\Unity.exe"
verify_ps1 = proje / "Tools" / "Verify-Project.ps1"
shots_dir = pathlib.Path(os.environ.get("LOCALAPPDATA", "")) / "Low" / "DefaultCompany"

adimlar = [
    f"Unity var mi: {unity} (var={os.path.isfile(unity)})",
    f"Proje: {proje} (var={proje.exists()})",
    f"Verify-Project.ps1: {verify_ps1} (var={verify_ps1.exists()})",
    "1) EditMode + PlayMode testleri (Verify-Project.ps1 veya -runTests)",
    "2) Windows build (varsa BuildTools/Editor betigi)",
    "3) Build'i kosup spawn/city/zombie kareleri cek (LocalLow ciktisi)",
    f"4) Kareler: {shots_dir} altinda <sirket>/<urun>/dusk-next benzeri klasor",
    "5) Ozet rapor: test sonuclari + FPS + kare dosyalari listesi",
]
print("OYUN TEST KOSUCU (dry-run)" if not a.calistir else "OYUN TEST KOSUCU (CANLI)")
for s in adimlar: print(" -", s)

if a.calistir:
    if verify_ps1.exists():
        print("Verify-Project.ps1 calistiriliyor...")
        r = subprocess.run(["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", str(verify_ps1)],
                           cwd=str(proje))
        print("verify cikis:", r.returncode)
    else:
        print("UYARI: Verify-Project.ps1 yok; Unity -runTests ile EditMode kosulacak (proje yolu gerekir).")
        print("  ->", unity, "-batchmode -nographics -projectPath", proje, "-runTests -testPlatform EditMode")
print("TAMAM")
