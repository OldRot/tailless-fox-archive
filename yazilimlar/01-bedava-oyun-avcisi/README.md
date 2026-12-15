# Bedava Oyun Avcısı

Epic ve Steam'deki bedava oyunları, giriş yapılmış tarayıcı profilin üzerinden tek komutla hesaba ekler.
Sıfır npm bağımlılığı (Node 18+ yerleşik fetch/WebSocket), CDP kullanır.

## Önkoşul
- Chrome/Edge'in remote-debugging portuyla açık olması (`--remote-debugging-port=9222`, ayrı profil önerilir)
- Epic ve/veya Steam'e o profilde giriş yapılmış olması

## Kullanım
```
node bedava-al.mjs steam     # Steam bedava oyunlarını hesaba ekler (yalnızca "Add to account" butonu varsa tıklar)
node bedava-al.mjs epic      # Epic (bilinen sorun: bedava liste sayfası seçici değişti, bkz. not)
CDP_PORT=9223 node bedava-al.mjs steam   # farklı port kullan
```

## Güvenlik notları
- Yalnızca sayfada görünen ücretsiz butonlar tıklanır; kart/banka işlemi yapmaz.
- Oturum bilgisi (profil) bu araçla taşınmaz; senin tarayıcı profilin kullanılır.
- Epic tarafında `/p/free-games` listesi 404 verdiği için liste bulma adımı güncel değil; Steam akışı çalışır.
