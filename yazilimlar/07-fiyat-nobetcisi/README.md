# Fiyat Nöbetçisi

URL'lerdeki fiyat/metni periyodik çekip değişince bildirir (konsol + `fiyat-log.txt`).

## Kullanım
```
node fiyat-izle.mjs              # 5 dakikada bir döngü
node fiyat-izle.mjs --tek-sefer   # tek kontrol
node fiyat-izle.mjs --config izleme.json
```

## Yapılandırma (`izleme.json`)
Liste elemanları: `{ "ad": "Ürün adı", "url": "https://...", "desen": "<title>([^<]+)</title>" }` — desen regex, yakalanan 1. grup değerdir.

Not: v1 fetch tabanlıdır (statik sayfalar). JS ile render edilen sayfalar için CDP modu yol haritasındadır.
