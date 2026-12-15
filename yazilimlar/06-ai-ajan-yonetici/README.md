# AI Ajan Yöneticisi (Freebuff sürümü)

Freebuff (Codebuff) ajanına kuyruklu yönetici mesajları gönderme betikleri:
pencereyi anlık öne alıp metni yapıştırır, değeri doğrular, Enter basar, eski ön plana geri döner.

## Bileşenler
- `freebuff-send-background.ps1` — ana gönderim betiği (UIA + odak + yapıştır + doğrula + geri getir)
- Mesajlar ajan meşgulken Freebuff kuyruğuna girer (bu tasarım gereğidir; mesaj kaybolmaz).

## Kullanım
```
pwsh -File freebuff-send-background.ps1 -PromptFile not.txt -VerifyMarker "DUSK-NOT-1"
```
- `-VerifyMarker`: Yapıştırılan metnin kutuda doğrulandığı anahtar kelime; eşleşmezse Enter basılmaz.

## Notlar
- Fare kullanılmaz: odak UIA, giriş klavye panosu üzerinden.
- Ajan takılırsa "Stop response" düğmesi UIA ile bulunup klavye tetiklenebilir (betiğin eski sürümlerinde vardı).
