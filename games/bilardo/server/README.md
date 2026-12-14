# Bilardo online sunucusu (relay)

İki oyuncu arasındaki oda mesajlarını taşır. Oyun mantığı tarayıcıdadır; ev sahibi (oda kuran) otoriterdir.

## Çalıştırma

```bash
npm install
npm start          # PORT env (varsayılan 8787)
```

## Render'a deploy

1. Render → New → Web Service → bu repoyu seç, kök dizin `games/bilardo/server`.
2. Build: `npm install`, Start: `npm start`.
3. Servis adresini al: `https://<servis>.onrender.com` → oyundaki **Online sunucu** alanına `wss://<servis>.onrender.com` olarak gir.

## Akış

- Sunucu: `create` → 6 harfli oda kodu; `join` → rakibi eşler.
- İstemciler: `start` (diziliş+isimler), `shot` (açı+güç, konuk→ev sahibi), `state` (ev sahibi her atış sonu), `place` (konuk top koyunca).
