# Video kare + transkript cikarma (ffmpeg + faster-whisper, indirme yapmaz)
# Kullanim: python video_analiz.py <video> [--sure SN] [--kare ADET] [--transkriptsiz]
import argparse, json, os, subprocess, sys

def probe(path):
    r = subprocess.run(["ffprobe", "-v", "quiet", "-print_format", "json",
                        "-show_format", "-show_streams", path],
                       capture_output=True, text=True)
    d = json.loads(r.stdout)
    dur = float(d["format"].get("duration", 0))
    v = next((s for s in d["streams"] if s["codec_type"] == "video"), {})
    return dur, v.get("width"), v.get("height")

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--sure", type=float, default=0.0, help="sadece bu kadar saniyeyi isle (0=tumu)")
    ap.add_argument("--kare", type=int, default=12)
    ap.add_argument("--transkriptsiz", action="store_true")
    args = ap.parse_args()

    if not os.path.isfile(args.video):
        print("HATA: video yok:", args.video); sys.exit(1)
    base = os.path.splitext(os.path.basename(args.video))[0]
    outdir = os.path.join(os.path.dirname(os.path.abspath(args.video)) or ".", base + "_analiz")
    fdir = os.path.join(outdir, "kareler")
    os.makedirs(fdir, exist_ok=True)

    dur, w, h = probe(args.video)
    limit = args.sure if args.sure > 0 else dur
    print(f"video: {base} sure={dur:.1f}s {w}x{h} islenecek={limit:.1f}s")

    times = []
    if limit > 0:
        step = limit / max(args.kare, 1)
        times = [min(i * step + 0.4, max(limit - 0.2, 0.1)) for i in range(args.kare)]
    times_info = []
    for i, t in enumerate(times, 1):
        out = os.path.join(fdir, f"f{i:03d}_{t:.1f}s.jpg")
        r = subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", f"{t:.2f}", "-i", args.video,
                            "-frames:v", "1", "-q:v", "3", out], capture_output=True, text=True)
        ok = os.path.isfile(out)
        times_info.append({"kare": i, "saniye": round(t, 1), "dosya": out if ok else None})
        print(f" kare {i}: {t:.1f}s -> {'OK' if ok else 'HATA ' + r.stderr.strip()[:200]}")

    tr_path = os.path.join(outdir, "transkript.txt")
    if not args.transkriptsiz:
        try:
            from faster_whisper import WhisperModel
            import numpy as np
            model = WhisperModel("small", device="cpu", compute_type="int8", local_files_only=True)
            # ffmpeg ile 16kHz mono float32 ham ses (av.open metadata_errors uyumsuzlugunu bypass)
            raw = subprocess.run(["ffmpeg", "-v", "error", "-i", args.video, "-ac", "1", "-ar", "16000",
                                  "-f", "f32le", "-"], capture_output=True)
            audio = np.frombuffer(raw.stdout, dtype=np.float32)
            if args.sure > 0:
                audio = audio[: int(args.sure * 16000)]
            segments, info = model.transcribe(audio)
            lines = []
            for seg in segments:
                lines.append(f"[{seg.start:07.2f} -> {seg.end:07.2f}] {seg.text.strip()}")
            open(tr_path, "w", encoding="utf-8").write(
                f"dil={info.language} guven={info.language_probability:.2f}\n\n" + "\n".join(lines))
            print(f"transkript: {len(lines)} segment -> {tr_path}")
        except Exception as e:
            print(f"transkript atlandi ({type(e).__name__}: {str(e)[:220]})")
            print("not: model onbellekte yoksa indirme yapmam; kullanici onayi gerekir.")

    ozet = {"video": os.path.basename(args.video), "sure_sn": round(dur, 1),
            "cozunurluk": f"{w}x{h}", "kareler": times_info,
            "transkript_var": os.path.isfile(tr_path)}
    open(os.path.join(outdir, "ozet.json"), "w", encoding="utf-8").write(json.dumps(ozet, ensure_ascii=False, indent=1))
    print("OZET:", os.path.join(outdir, "ozet.json"))

if __name__ == "__main__":
    main()
