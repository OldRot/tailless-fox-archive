# Vesper Nobetci: ekran karesi + kisa ses ornekleri (yerel, donen tampon)
# Calisma: 20sn'de bir kare, 120sn'de bir 10sn ses + tiny transkript.
# Olay gunlugu: sahne degisimi veya ilk konusma (en fazla 10dk'da bir) -> olay.log
# Durdurma: nobetci-durum/stop.txt olustur. Azami sure 2 saat.
import os, time, io, subprocess, sys
from pathlib import Path

BURADA = Path(__file__).resolve().parent
DURUM = BURADA / "nobetci-durum"
KARE = DURUM / "son-kare.png"
TRANSKRIPT = DURUM / "son-transkript.txt"
OLAY = DURUM / "olay.log"
LOG = DURUM / "nobetci.log"
STOP = DURUM / "stop.txt"
SES_TMP = DURUM / "son-ses.wav"
MIC = "Mikrofon (Realtek(R) Audio)"
SURE_SN = 365 * 24 * 60 * 60  # Rot: sure siniri yok, stop.txt ile kapanir
KARE_ARALIK = 20
SES_ARALIK = 120
OLAY_SOGUMA = 600
SES_AKTIF = False  # Rot istegi: mikrofon kapali

DURUM.mkdir(parents=True, exist_ok=True)

def log(msg):
    line = f"{time.strftime('%H:%M:%S')} {msg}"
    print(line, flush=True)
    try:
        with open(LOG, "a", encoding="utf-8") as f: f.write(line + "\n")
    except Exception: pass

def olay_yaz(msg):
    line = f"{time.strftime('%H:%M:%S')} {msg}"
    log("OLAY " + msg)
    try:
        with open(OLAY, "a", encoding="utf-8") as f: f.write(line + "\n")
    except Exception: pass

def kare_al():
    from PIL import ImageGrab
    img = ImageGrab.grab()
    img.save(KARE)
    small = img.convert("L").resize((160, 90))
    return small

def fark_onceki(small, onceki):
    if onceki is None:
        return None
    import numpy as np
    a = np.asarray(small, dtype="int16")
    b = np.asarray(onceki, dtype="int16")
    return float(abs(a - b).mean())

MODEL = None
def transkript_al():
    global MODEL
    if MODEL is None:
        from faster_whisper import WhisperModel
        MODEL = WhisperModel("small", device="cpu", compute_type="int8", local_files_only=True)
    r = subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "dshow", "-i", f"audio={MIC}",
                        "-t", "10", "-ac", "1", "-ar", "16000", str(SES_TMP)],
                       capture_output=True, timeout=40)
    if r.returncode != 0 or not SES_TMP.exists():
        return []
    import numpy as np
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(SES_TMP), "-ac", "1", "-ar", "16000",
                          "-f", "f32le", "-"], capture_output=True, timeout=30)
    audio = np.frombuffer(raw.stdout, dtype=np.float32)
    if audio.size < 16000:
        return []
    segs, _info = MODEL.transcribe(audio)
    return [(s.start, s.end, s.text.strip()) for s in segs if s.text.strip()]

def main():
    log(f"NOBETCI BASLADI (sure={SURE_SN//60}dk kare={KARE_ARALIK}s ses=KAPALI)")
    bitis = time.time() + SURE_SN
    sonraki_kare = 0.0
    sonraki_ses = time.time() + 15
    son_olay = 0.0
    onceki = None
    loglar = []
    while time.time() < bitis:
        if STOP.exists():
            log("STOP dosyasini gordum, kapaniyorum."); break
        simdi = time.time()
        if simdi >= sonraki_kare:
            sonraki_kare = simdi + KARE_ARALIK
            try:
                small = kare_al()
                d = fark_onceki(small, onceki)
                onceki = small
                if d is not None and d > 8 and simdi - son_olay > OLAY_SOGUMA:
                    olay_yaz(f"sahne-degisimi diff={d:.1f}")
                    son_olay = simdi
            except Exception as e:
                log(f"kare hatasi: {type(e).__name__}: {str(e)[:160]}")
        if SES_AKTIF and simdi >= sonraki_ses:
            sonraki_ses = simdi + SES_ARALIK
            try:
                segs = transkript_al()
                if segs:
                    damga = time.strftime("%H:%M:%S")
                    yeni = [f"[{damga}] {s:.0f}-{e:.0f}s {t}" for s, e, t in segs]
                    loglar = (loglar + yeni)[-40:]
                    TRANSKRIPT.write_text("\n".join(loglar), encoding="utf-8")
                    if simdi - son_olay > OLAY_SOGUMA:
                        olay_yaz("konusma: " + segs[0][2][:120])
                        son_olay = simdi
            except Exception as e:
                log(f"ses hatasi: {type(e).__name__}: {str(e)[:160]}")
        time.sleep(1)
    log("NOBETCI BITTI (sure doldu veya stop)")

if __name__ == "__main__":
    main()
