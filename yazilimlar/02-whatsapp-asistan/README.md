# WhatsApp Mesaj Asistanı (izleyici)

Tarayıcısız, Baileys linked-device bağlantısıyla WhatsApp mesajlarını arka planda izleyen küçük araç.
Yeni mesajda Windows bildirimi verir ve kaydı `whatsapp-bildirim.log` dosyasına işler.

## Kurulum
```
cd 02-whatsapp-asistan
npm install
node izle.mjs
```
İlk çalıştırma QR üretir; telefonundan "Bağlı cihazlar"dan okut. Oturum bilgileri `auth/` klasöründe tutulur (bu klasörü **asla paylaşma**).

## Dosya düzeni (beklenen)
- `izle.mjs` — izleyici betiği (bu klasörde kendi alt klasör yapısıyla çalışır)
- `bildir.ps1` — Windows toast bildirimi betiği (bir üst klasörde aranır; gerekirse yolu düzenle)
- `../whatsapp-bildirim.log` — mesaj kaydı (üst klasörde oluşur)

## Güvenlik notları
- Gönderim yapmaz; sadece dinler + bildirir. Cevap taslakları insan onayıyla ayrıca üretilir.
- `auth/` klasöründeki dosyalar şifresiz oturum anahtarıdır — yedeklemede dikkatli ol, repoya ASLA commit etme (`.gitignore`a `auth/` ekli).
