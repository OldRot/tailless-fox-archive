# Sabah kontrol listesi — hesap ve yayın adımları

Gece yapılan tüm hazırlıklar tamam; aşağıdakiler **hesap/ödeme gerektiren** adımlar.
Sırayla yap, her maddeyi işaretle. Hiçbiri ücretli hesap istemez.

## 1) ⚠️ Ödeme alma kanalı kontrolü (en kritik, 10 dk — her şeyden önce)

Türkiye'de PayPal yerleşik ödemeleri kapalı; Stripe TR'de doğrudan desteklenmiyor.
Ko-fi / Gumroad / itch ödemeleri genelde PayPal veya Stripe üzerinden akar.

- [ ] Ko-fi'de ödeme alma yönteminin (PayPal/banka) TR'den çalışacağını doğrula.
- [ ] Kanal tutmazsa: linkler yine de konur (destek niyeti görünür), para akışı ayrıca çözülür.
  Hesap açmak için ödeme kanalı zorunlu değil.

## 2) Render: CSP başlığını güncelle (online oyunlar için şart, 2 dk)

Canlı CSP şu an eski değerde (`connect-src 'self'`) — bu, oyunların relay sunucusuna
WebSocket bağlantısını engeller. İlk düzeltmede `render.yaml` güncellendi ama servis
Blueprint değilse Render bunu kendiliğinden uygulamaz:

- [ ] Render Dashboard → servis `tailless-fox-archive` → **Settings → Headers**
- [ ] `Content-Security-Policy` değerini şununla değiştir:

```
default-src 'self'; script-src 'self'; style-src 'self'; style-src-elem 'self'; style-src-attr 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self' ws: wss:; object-src 'none'; worker-src 'self'; manifest-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'
```

- [ ] Alternatif: Servisi Blueprint olarak bağla; `render.yaml` başlıkları otomatik uygular.

## 3) Relay sunucusunu deploy et (online oyunlar, 10 dk)

Bilardo/Rulet online odaları bu sunucuyu kullanır (2-12 oyunculu oda destekler):

- [ ] Render → **New → Web Service** → repo: `OldRot/tailless-fox-archive`
- [ ] Root Directory: `games/bilardo/server`
- [ ] Build Command: `npm install` · Start Command: `npm start`
- [ ] Servis adresini al: `https://<servis>.onrender.com` → sağlık kontrolü: `/health` → `ok`
- [ ] Oyunda **Online sunucu** alanına `wss://<servis>.onrender.com` yaz (tarayıcıda saklanır):
  Bilardo ve Rulet aynı adresi kullanır.
- [ ] Doğrulama: İki cihazdan oda kur/katıl + bir atış/çekiş yap.

## 4) Ko-fi hesabı + "Destek Ol" bağlantıları (10 dk)

Ko-fi'de ücretsiz hesap aç, sayfa kullanıcı adını al (`https://ko-fi.com/<kullaniciadi>`).
Sonra aşağıdaki **tek nokta** sabitlerine adresi yaz (her yerde hazır altyapı var):

| Yer | Dosya / sabit | Yapılacak |
|---|---|---|
| Ana site (sidebar + footer butonu) | `assets/app.js` → `action === "support"` dalı | `showToast` yerine Ko-fi adresini açacak şekilde değiştir; `index.html`'deki iki `href="#destek"`i adresle değiştir (veya href `#` kalıp JS açabilir) |
| Bilardo | `games/bilardo/game.js` → `const SUPPORT_URL="";` | Sadece sabitin için Ko-fi URL'sini yaz |
| Rulet | `games/rulet/game.js` → `const SUPPORT_URL = "";` | Aynısı |
| Zar Balot | `games/zar-balot/index.html` → `#donateLink` | `href="#bagis"` yerine Ko-fi URL'si + `target="_blank"` |
| OT (Godot) | `ot-prototype/scripts/main_menu.gd` → `const SUPPORT_URL := ""` | URL'yi yaz (buton zaten `OS.shell_open` ile açıyor) |
| DEADZONE (Godot) | `fps-godot/scripts/main_menu.gd` → `const SUPPORT_URL := ""` | Aynısı |

- [ ] Ana site değişikliği: `npm run build:js` + commit + push (otomatik deploy).
- [ ] Her butonu tıklayıp Ko-fi sayfasının açıldığını doğrula.

## 5) itch.io sayfaları (5-10 dk)

Metinler hazır: **`docs/itch-pages.md`** (Bilardo, Rulet, Zar Balot).

- [ ] itch.io hesabı aç → 3 oyun sayfası (Game, Downloadable/HTML, Free veya pay-what-you-want)
- [ ] Kapaklar: `assets/projects/bilardo-cover.png`, `rulet-cover.png`, `zar-balot-cover.svg`
- [ ] OT için: önce `docs/ot-itch/EXPORT-CHECKLIST.md` akışıyla zip tazele
      (yerel zip: `<tailless-fox-ana-site>\asset-paket\ot-prototype-windows.zip`),
      kapak adayları `ot-prototype/docs/*.jpg`, sonra itch'e yükle.

## 6) Gumroad asset paketi (10 dk)

- [ ] Hesap aç → "pay what you want" ürün oluştur
- [ ] Yüklenecek dosya: `<tailless-fox-ana-site>\asset-paket\tailless-fox-blender-pack.zip` (2,57 MB)
- [ ] Açıklama metni: paketin içindeki `README.txt` (veya `docs/asset-pack/README.txt`)

## 7) GitHub Sponsors uygunluğu (5 dk)

- [ ] `github.com/settings/profile` → Sponsors durumu; uygunsa Ko-fi yanında linkle, değilse zorlama.

## 8) AdSense (opsiyonel, son adım — bugün için bekle)

Şartlar değişmediği sürece başlamak için erken: önce trafik + yukarıdakiler.
Karar verilirse üçü birlikte yapılacak: `privacy.html` metni güncelle,
CSP'ye reklam alanları ekle (`render.yaml` + `serve.py` senkron), reklam kodunu yerleştir.
Oyun sayfalarındaki soluk **“Sponsor alanı — yakında”** kutuları bu adımın yer tutucularıdır.

## Hazır artifact konumları (yerel)

| Artifact | Konum |
|---|---|
| Asset paketi zip (2,57 MB) | `<tailless-fox-ana-site>\asset-paket\tailless-fox-blender-pack.zip` |
| OT itch zip (38,9 MB; tazeleme: `EXPORT-CHECKLIST.md`) | `<tailless-fox-ana-site>\asset-paket\ot-prototype-windows.zip` |
| Bilardo APK (debug) | Sitede: `games/bilardo/bilardo.apk` (canlıda indirilebilir) |
| itch sayfa metinleri | `docs/itch-pages.md` |
| OT sabah akışı | `docs/ot-itch/EXPORT-CHECKLIST.md` + `SOURCE-CHANGES.md` |

## Varlık denetimi (2026-12-15 gece) — hepsi yerinde ✔

Tek seferlik tarama sonucu (boyut/zaman damgalarıyla):

- Yerel zip'ler: asset paketi (2,57 MB), OT itch zip'i (38,91 MB), OT manifesti ✔
- Godot 4.7.2: editör + konsol çalıştırıcısı + export template'leri (`Downloads\Compressed`) ✔
- OT projesi: `build/windows/OT.exe` (104,07 MB) + `OT.pck` (2,73 MB, **14 Ara 22:24 — bayat; sabah yeniden export**),
  aksesuar GLB'leri (3), `docs/*.jpg` kapak adayları (8 adet). Kaynak HEAD'i o sırada ilerlemişti
  (`a78d8e3`, 15 Ara 06:54) — tazeleme akışı `EXPORT-CHECKLIST.md`.
- fps-godot prop assetleri: dolap/jeneratör/kasa GLB'leri + kaynak blend + önizleme ✔
- Site repo artifactleri: APK, GLB'ler (masa/revolver/zar/şişe), kapaklar, docs dosyaları ✔
- Eksik yok; tarih uyumsuzluğu yalnızca OT build'inde (bilinen ve belgeli).
