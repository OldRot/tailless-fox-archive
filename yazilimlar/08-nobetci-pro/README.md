# Nobetci Pro — ekran/ses nöbetçisi

20 saniyede bir ekran karesi alır (son-kare.png, döner tampon), sahne değişiminde `olay.log`'a yazar.
Mikrofon **kapalı** (yanlış tetiklenmeyi önlemek için varsayılan kapalı; açmak için `nobetci.py` içindeki `SES_AKTIF = False` satırını değiştir).

## Kullanım
```
python nobetci.py
```
- Bitirme süresi: 365 gün (fiilen süresiz); durdurmak için `nobetci-durum/stop.txt` dosyası oluştur.
- Olaylar: sahne değişimi (kare farkı > 8) en fazla 10 dakikada bir `olay.log`'a işlenir.
- AI asistanları bu betiği arka planda çalıştırıp olay dosyasını izleyerek "şu an ekranda ne var" sorularını cevaplayabilir.

## Bağımlılıklar
- Pillow (ekran karesi), ffmpeg (SES açıksa ses kaydı), faster-whisper (SES açıksa transkript)
