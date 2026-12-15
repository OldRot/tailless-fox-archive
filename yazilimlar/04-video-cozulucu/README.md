# Video Çözücü

Herhangi bir videoyu (mp4/mkv/webm/mov) kare kare görüntülere + transkripte böler; yapay zekâ asistanlarıyla sahne sahne analiz için hazır girdi üretir.

## Gereksinim
- ffmpeg + ffprobe (PATH'de)
- Python 3.10+: `faster-whisper` (transkript için; model önbellekte yoksa indirmez, uyarır)

## Kullanım
```
python video_analiz.py <video> [--sure <sn>] [--kare <adet>] [--transkriptsiz]
```
Çıktı (videonun yanındaki `<isim>_analiz/` klasörü):
- `kareler/f0001_<sn>s.jpg ...` — eşit aralıklı kareler
- `transkript.txt` — zaman damgalı konuşma metni
- `ozet.json` — süre/çözünürlük/kare listesi

## Notlar
- Ses, faster-whisper'ın PyAV katmanı yerine ffmpeg ile ham diziye çevrilerek verilir (uyumluluk bypass'ı betikte gömülüdür).
- Uzun videolarda `--sure` ile ilk N saniyeye sınırlayın.
