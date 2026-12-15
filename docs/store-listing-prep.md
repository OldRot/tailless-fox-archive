# Mağaza liste hazırlık paketi — Ko-fi / itch.io / Gumroad (taslak, hesap açılmadı)

> Bu turda hesap açma denemesi **yapılmadı**. Aşağıdaki her şey kopyala-yapıştır taslağıdır.
> Kaynaklar: `docs/MORNING.md`, `docs/itch-pages.md`, `docs/asset-pack/README.txt` + `MANIFEST.txt`,
> `docs/ot-itch/README-itch.txt` + `MANIFEST.txt` + `SOURCE-CHANGES.md` + `EXPORT-CHECKLIST.md`.
>
> **Gözden geçirme kaydı:** 2026-12-15 (ikinci tur) — eksik uzun açıklamalar gömüldü, Ko-fi profil
> taslağı (§1b) ve İngilizce kısa açıklamalar eklendi, OT tazeleme adımları §6a'da `EXPORT-CHECKLIST.md`
> ile birebir açıldı (export'un kendisi bu turda **yapılmadı**). OT reposu bu kontrolde
> `Desktop\Yeni klasör\ot-prototype` altında bulundu; kapak JPG'leri (8 adet) yerinde, HEAD `1b489df`.
> Güncel resmi durum §6a'daki 2026-12-15 09:01 kaydındadır (§1+§2 ✔, tek kirli dosya: `plan/playtest-10.md`).

## 0) Doğrulama (2026-12-15, bu turda çalıştırıldı)

| Artifact | Konum | Boyut | Değiştirme | CRC (`testzip`) | Durum |
|---|---|---|---|---|---|
| Asset paketi | `../asset-paket/tailless-fox-blender-pack.zip` | 2.694.251 B (2,57 MB) | 2026-12-15 03:51:21 | `None` ✔ | **Taze** — `docs/asset-pack/MANIFEST.txt` (üretim 2026-12-15 03:51) ile birebir: 30 dosya (bilardo blend+glb+script, revolver, OT araç govde LOD+yüksek+tekerlek, 14 ağaç GLB, `LICENSE.txt`, `MANIFEST.txt`, `README.txt`) |
| OT itch zip | `../asset-paket/ot-prototype-windows.zip` | 40.803.597 B (38,91 MB) | 2026-12-15 03:54:23 (zip dosyası) | `None` ✔ | ⚠️ **Bayat build içeriyor** — içindeki `OT.exe`/`OT.pck` 2026-12-14 22:24 build'i (`ea15a66` tabanı). Zip'in kendisi 15 Ara 03:54'te paketlendi ama oyunu tazelemiyor. Yayınlamadan önce `docs/ot-itch/EXPORT-CHECKLIST.md` akışıyla yeniden export şart (bkz. §6 ve §6a). İçerik yalnız: `OT.exe` (109.127.680 B), `OT.pck` (2.865.436 B), `README-itch.txt` |
| OT manifest | `../asset-paket/ot-prototype-MANIFEST.txt` | 552 B | 2026-12-15 03:54:23 | — | `docs/ot-itch/MANIFEST.txt` ile aynı üretim anı (03:54) ✔ |

### Bayatlık detayı (OT)

`SOURCE-CHANGES.md`'ye göre mevcut zip şu 9 commit'i **içermiyor**: Targets 1-6 menü/shader/ot/hız
sabitleyici/far (`6c21b7d`), kokpit kamera (C tuşu) + iç iskelet + ayna/güneşlik/A-sütunu detayları,
açık dünya rota işaretleri, sisli havada yer sisi. Aksesuar GLB'leri oyuna henüz bağlı değil.
**Karar: OT listesi, zip tazelenene kadar "taslak" kalır; eski zip "güncel sürüm" diye yayınlanmaz.**

### Tarayıcı / hesap oturum durumu (bu tur)

- Tarayıcı aracı durumu: `connected=false`, `pairingState=paired-offline`, sekme listesi boş.
- Yani açık bir Ko-fi/itch/Gumroad/Gmail oturumu **gözlemlenemedi**; diğer sekme hesap açmış olsa bile
  bu sekmeden kullanılamaz durumda. Hesap denemesi yapılmadı (talimat gereği).
- Sonraki turda ilk adım: tarayıcı bağlandığında önce oturum durumuna bak; hazır oturum / Gmail SSO
  tek tıkla girilebiliyorsa ilerle, şifre/captcha/2FA ekranda DUR ve kullanıcıya tek adımı bildir.
- **2026-12-15 ~08:52 Edge denemesi (gerçek Edge profili, CDP 9222):** Gumroad `/login` → "Google"
  tıklandı, Google `accounts.google.com` OAuth'a yönlendi ancak **hesap seçici çıkmadı** — doğrudan
  "E-posta adresi veya telefon" giriş ekranı geldi. Kural gereği DURuldu: e-posta/şifre yazılmadı,
  sayfa açık bırakıldı. **Kullanıcının tek adımı:** açık Edge sekmesinde Gmail hesabıyla giriş yapıp
  Gumroad'a dönmek (hesap açılırsa taslaklar §2 metinleriyle oluşturulacak; ödeme bilgisi istenirse
  yayınlanmayıp taslakta bırakılacak). itch denemesi aynı Google girişine takılacağı için bu turda
  denenmedi. Not: aynı Edge profilinde başka sekmeye ait bir Netlify/Google sekmesi de açık — dokunulmadı.

### Kapak / görseller (yerel, doğrulandı)

- `assets/projects/bilardo-cover.png` (366 KB), `rulet-cover.png` (406 KB), `zar-balot-cover.svg`,
  `ot-prototype-cover.svg` mevcut.
- OT kapak adayları (`Desktop\Yeni klasör\ot-prototype\docs\`, bu turda doğrulandı): listedeki 6 JPG
  (`open-world.jpg`, `cockpit.jpg`, `main-menu.jpg`, `doors-open.jpg`, `lab-thumb.jpg`, `trunk-open.jpg`)
  + ek olarak `vehicle-lab.jpg`, `world-thumb.jpg` — hepsi mevcut (18–54 KB).

---

## 1) Platform matrisi (hangi ürün nereye)

| Ürün | itch.io (ücretsiz) | Gumroad (ücretsiz) | Ko-fi (ücretsiz) |
|---|---|---|---|
| Blender asset paketi (2,57 MB zip) | İkincil: "Downloadable asset/tool" olarak aynısı konabilir | **Birincil** | İkincil: Shop ürünü + sayfada destek linki |
| OT Prototype (Windows zip, **tazeleme sonrası**) | **Birincil** (Game, Downloadable, Windows) | İkincil: PWYW indirme | İkincil: Shop indirmesi (isteğe bağlı; itch linki yeterli olabilir) |
| Bilardo (tarayıcı + APK) | **Birincil** (HTML/embed + canlı link) | Önerme — tarayıcı oyunu, indirme ürünü değil; canlı link yalnızca | Ürün değil; profil + "Destek Ol" butonu |
| Rus Ruleti Partisi | **Birincil** | Önerme (aynı gerekçe) | Ürün değil; destek butonu |
| Zar Balot | **Birincil** | Önerme (aynı gerekçe) | Ürün değil; destek butonu |

Fiyat politikası (hepsi için): **$0 / Free veya "pay what you want"**. Ücretli plana geçiş yok,
ödeme bilgisi ekleme yok. Ödeme alma kanalı (TR'de PayPal/Stripe) ayrıca doğrulanacak —
`MORNING.md` §1; kanal tutmazsa listeler yine de ücretsiz yayınlanır, destek niyeti görünür kalır.

> Ko-fi notu: Ko-fi'de asıl yayınlanacak şey profil + Destek Ol bağlantısı (`MORNING.md` §4'teki
> `SUPPORT_URL` sabitleri). Shop ürünleri ikincil; hesap açılırken ödeme kanalı zorunlu değil.

### 1b) Ko-fi profil taslağı (eksikti, eklendi)

- **Görünen ad / kullanıcı adı önerisi:** `Tailless Fox` / `taillessfox` (alınmışsa `oldrot` — yayın anında tek tek dene, ikisini de zorlama)
- **Profil açıklaması (kopyala):**
  > Merhaba! Ben Gökhan (OldRot). Blender ile 3B oyun assetleri ve tarayıcı oyunları üretiyorum: bilardo masası, parti oyunları ve Godot ile açık dünya araç prototipi.
  >
  > Oyunlarım ve asset paketim ücretsiz; işine yararsa bağışla destek olabilirsin. Destekler yeni modeller ve oyun güncellemeleri için zaman ayırmama yardımcı olur. Teşekkürler!
- **Kısa (EN):** `Solo dev from Türkiye making Blender 3D assets & browser games — pool table, party games and a Godot off-road prototype. Everything is free; tips welcome!`
- **Destek butonu metni:** `Destek Ol` / `Ko-fi'de destekle`
- **Siteye bağlama (hesap açılınca):** `MORNING.md` §4 tablosundaki 6 noktaya gerçek URL yazılır
  (`assets/app.js` support dalı, bilardo/rulet `SUPPORT_URL`, zar-balot `#donateLink`, OT ve DEADZONE `main_menu.gd`).
- **Profil görseli önerisi:** `profile.png` (site kökü) veya `assets/projects/ot-prototype-cover.svg`.

---

## 2) Ürün A — Blender asset paketi

**Veri:** `tailless-fox-blender-pack.zip` (2,57 MB, taze ✔). MIT lisans, © 2026 Gökhan Kaya (OldRot).
Hepsi prosedürel Python ile sıfırdan üretildi; üçüncü taraf/indirilmiş asset yok (paket içi README).

### Gumroad (birincil)

- **Başlık:** `Tailless Fox Blender Asset Pack — Pool Table, Revolver, Off-Road SUV & 14 Trees (GLB + .blend + Scripts)`
- **Fiyat:** Pay what you want — **$0** (istersen $5+ öner ama başlangıç $0; ödeme kanalı doğrulanmadan ücretli gösterme)
- **Kısa açıklama:** `Game-ready GLB + Blender kaynakları + tekrar üretilebilir Python scriptleri: 9ft bilardo masası, çizgi film revolveri, arazi aracı gövdesi (LOD) ve 14 ağaç türü. MIT lisanslı, hepsi kendi üretimim.`
- **Kısa açıklama (EN):** `Game-ready GLB models, Blender sources and reproducible Python build scripts: 9ft pool table, cartoon revolver, off-road SUV body (LOD) and 14 tree species. MIT licensed, all made by me from scratch — no third-party assets.`
- **Yükleme alanları:** Tür: dijital ürün (digital download) · Dosya: `tailless-fox-blender-pack.zip` · Kapak: ürün görseli olarak `assets/projects/bilardo-cover.png` veya paket ekran görüntüsü (yayın anında seç)
- **Açıklama (kopyala):**
  > Kendi üretimim Blender assetleri ve üretim scriptleri. Hepsi sıfırdan prosedürel Python ile modellendi (üçüncü taraf/indirilmiş asset YOK).
  >
  > **İçerik**
  > - `bilardo/` — 9 ft Amerikan bilardo masası (2,54×1,27 m oyun alanı): `pool-table.glb`, `bilardo.blend`, `build_pool_table.py`
  > - `revolver/` — Çizgi film tarzı oyuncak revolver (sanal parti oyunu için; dönecek silindir grubu): `revolver.glb`, `rulet.blend`, `build_revolver.py`
  > - `ot-vehicle/` — Arazi aracı gövdesi: yüksek detay + LOD gövde, tekerlek GLB'leri, `offroad_suv.blend`, üretim scripti
  > - `ot-trees/` — 14 tür ağaç GLB'si (kayın, huş, kiraz, kestane, servi, karaağaç, ıhlamur, akçaağaç, meşe, palmiye, çam, kavak, ladin, söğüt) + `trees.blend` + script
  >
  > **Kullanım:** Blender'da `.blend` aç veya scripti headless çalıştır (`blender --background --factory-startup --python <script>.py`). Godot'a `.glb` sürükle-bırak yeterli. Unity için glTFast benzeri import paketi gerekir.
  >
  > **Lisans:** MIT (`LICENSE.txt`) — Copyright (c) 2026 Gokhan Kaya (OldRot). Dosya listesi ve SHA-256'lar paket içi `MANIFEST.txt`'te.
- **Etiketler:** `blender, glb, gamedev, 3d-assets, pool-table, revolver, offroad, trees, godot, unity, procedural, mit`

### Ko-fi Shop (ikincil, aynı metin)

- **Başlık:** `Tailless Fox Blender Asset Pack (GLB + .blend + Python scripts) — MIT`
- **Fiyat:** $0+ (pay what you want / ücretsiz indirme)
- **Açıklama:** Yukarıdaki Gumroad açıklamasının aynısı; ilk satıra `Ücretsiz indirme — destek olmak istersen Ko-fi üzerinden bağış bırakabilirsin.` ekle.
- **Etiketler:** `blender, gamedev, 3d-assets, glb, godot, procedural`

### itch.io (ikincil — istenirse)

- **Başlık:** `Tailless Fox Blender Asset Pack`
- **Tür:** Game değil → **Tool/Asset, Downloadable**; platform: Windows/macOS/Linux (dosya zip olduğu için platform kısıtı gevşek yazılır)
- **Fiyat:** Free / pay what you want ($0)
- **Açıklama:** Gumroad açıklamasıyla aynı.
- **Etiketler:** `blender, gamedev-assets, glb, 3d, godot, unity, procedural, trees, vehicles`

---

## 3) Ürün B — Bilardo (itch birincil; metin `docs/itch-pages.md` §1'den aynen)

- **Başlık:** `Bilardo — 3D 8-Ball Pool with Friends`
- **Fiyat:** Free / pay what you want ($0) · Tür: Game, HTML (tarayıcıda oyna) + canlı link
- **Kısa:** `Blender ile modellenmiş masayla tarayıcıda 3B 8 top bilardo: aynı cihazda 2 oyuncu, bilgisayara karşı veya online oda.`
- **Uzun (kopyala):**
  > 🎱 **Bilardo** — tarayıcıda 3B 8 top bilardo!
  >
  > Masa Blender ile gerçek ölçülerde (2,54×1,27 m) modellendi; toplar ahşap raylar, pirinç cepler ve elmas işaretleriyle tam bir oyun hissi veriyor.
  >
  > **Oyun modları**
  > - 🏠 Aynı cihazda 2 oyuncu (sırayla atış)
  > - 🤖 Bilgisayara karşı (3 zorluk seviyesi)
  > - 🌐 Online oda: oda kur, kodu/link paylaş, arkadaşın kendi cihazından katılsın
  >
  > **Kurallar:** İlk sokulan top grubunu belirler (katılar/şeritliler), top sokan devam eder, beyaz düşerse top koyma (ball in hand), grubun bitince 8 top. İlk temas kuralı da uygulanır.
  >
  > Telefon ve bilgisayarda oynanır; Android APK ve PWA kurulumu da mevcut.
  >
  > **Oyna:** https://tailless-fox-archive.onrender.com/games/bilardo/
- **itch alanları:** Tür: Game · Sınıflandırma: HTML (tarayıcıda oyna) · Platform: Web (+ Android için canlı link APK notu açıklamada var)
- **Kapak:** `assets/projects/bilardo-cover.png`
- **Etiketler:** `pool, billiards, 3d, multiplayer, local-multiplayer, party, browser-game, pwa`
- Gumroad/Ko-fi Shop'a **ürün olarak konmaz**; Ko-fi profiline destek butonu (§4 sabitleri) yeterli.

## 4) Ürün C — Rus Ruleti Partisi (itch birincil; `docs/itch-pages.md` §2)

- **Başlık:** `Rus Ruleti Partisi — 3D Party Game for 2-12 Friends`
- **Fiyat:** Free / pay what you want ($0) · Tür: Game, HTML
- **Kısa:** `2-12 arkadaşla online 3B parti oyunu: silindiri çevir, tetiği çek, son kalan kazanır. (Tamamen sanal, çizgi film tarzı.)`
- **Uzun (kopyala):**
  > 🔫 **Rus Ruleti Partisi** — arkadaşlarınla oynanan sanal 3B parti oyunu!
  >
  > Blender ile modellenmiş, çizgi film tarzı bir revolver masanın üzerinde seni bekliyor. Sıran gelince silindiri çevir ya da doğrudan tetiği çek: 6 gözden biri dolu. Boş çıkarsa sıradaki oyuncuya, dolu çıkarsa veda... Son kalan kazanır!
  >
  > **Nasıl oynanır?**
  > - 👥 Aynı cihazda geçişli: 2-12 oyuncu
  > - 🤖 Botlarla tek başına pratik
  > - 🌐 Online oda: kodu paylaş, arkadaşların katılsın, ev sahibi oyunu başlatsın (en fazla 12 oyuncu)
  >
  > Tamamen sanal bir oyundur; gerçek bir silah içermez.
  >
  > **Oyna:** https://tailless-fox-archive.onrender.com/games/rulet/
- **itch alanları:** Tür: Game · Sınıflandırma: HTML · Platform: Web
- **Kapak:** `assets/projects/rulet-cover.png`
- **Etiketler:** `party-game, multiplayer, 3d, roulette, local-multiplayer, browser-game, funny, edgy`

## 5) Ürün D — Zar Balot (itch birincil; `docs/itch-pages.md` §3)

- **Başlık:** `Zar Balot — Dice Party Game`
- **Fiyat:** Free / pay what you want ($0) · Tür: Game, HTML
- **Kısa:** `Aynı cihazda 2-4 kişilik zar parti oyunu: çiftlere bonus, toplam 7'ye şans bonusu, çift altı BALOT'a büyük puan! 100 puana ilk ulaşan kazanır.`
- **Uzun (kopyala):**
  > 🎲 **Zar Balot** — arkadaşlarınla aynı cihazda sırayla oynanan hızlı zar oyunu!
  >
  > Sıran gelince iki zar at: toplam kadar puan al. **Çift zar +10**, **toplam 7 "Şanslı 7" +7**, **6+6 BALOT ise +37 puan** 👑
  >
  > - 👥 2-4 oyuncu, insan ve bot karışık
  > - 📊 Canlı skor tablosu, tur kaydı ve kazanan kutlaması
  > - 🎯 Hedef: 100 puan
  >
  > **Oyna:** https://tailless-fox-archive.onrender.com/games/zar-balot/
- **itch alanları:** Tür: Game · Sınıflandırma: HTML · Platform: Web
- **Kapak:** `assets/projects/zar-balot-cover.svg`
- **Etiketler:** `dice, party-game, local-multiplayer, casual, browser-game, turkish`

## 6) Ürün E — OT Prototype (⚠️ önce zip tazele, sonra yayınla)

Tazeleme kapısı: `docs/ot-itch/EXPORT-CHECKLIST.md` §1–6 (kaynak sabititle → testler → export →
`build-ot-zip.ps1` → CRC+manifest → smoke test). Bu bitmeden aşağıdaki liste **taslak** kalır.
Adımlar §6a'da komutlarıyla açıldı; **bu turda export yapılmadı**, yalnızca adımlar prep'e işlendi.

### itch.io (birincil)

- **Başlık:** `OT Prototype — Off-Road Vehicle Sandbox (Godot)`
- **Fiyat:** Free / pay what you want ($0) · Tür: Game, **Downloadable**, platform: Windows
- **Dosya:** tazelenmiş `ot-prototype-windows.zip` (yalnız `OT.exe` + `OT.pck` + `README-itch.txt`)
- **Kısa:** `Godot 4.7 ile geliştirilen açık dünya arazi aracı prototipi: 10×10 km harita, 4 yüzey tipi, dinamik hava, telemetri laboratuvarı.`
- **Kısa (EN):** `Open-world off-road vehicle prototype built with Godot 4.7: 10×10 km map, 4 surface types, dynamic weather and a telemetry lab.`
- **Açıklama (taslak — tazeleme sonrası (§6/7) genişlet):**
  > **OT Prototype** — Godot 4.7.2 ile geliştirilen ücretsiz açık dünya arazi aracı prototipi.
  >
  > - 🗺️ 10×10 km prosedürel açık dünya, 4 yüzey tipi
  > - 🌦️ Dinamik hava sistemi (açık, yağmurlu, sisli — yer sisi dahil)
  > - 🧪 Telemetri laboratuvarı: sürüş verilerini anlık izle
  > - 🚪 Canlı kapılar/bagaj, kokpit kamerası (C tuşu) ve prosedürel ses
  >
  > **Çalıştırma:** Zip'i aç, `OT.exe`'yi çalıştır (`OT.pck` aynı klasörde kalmalı).
  > ⚠️ Bu bir prototiptir; içerik ve denge hâlâ geliştirme aşamasında.
- **Kapak adayları:** `ot-prototype/docs/open-world.jpg`, `cockpit.jpg`, `main-menu.jpg`, `doors-open.jpg`, `lab-thumb.jpg`, `trunk-open.jpg` (veya `assets/projects/ot-prototype-cover.svg`)
- **Etiketler:** `offroad, open-world, vehicle, sandbox, godot, driving, prototype, simulation`

### Gumroad (ikincil, tazeleme sonrası)

- **Başlık:** `OT Prototype — Off-Road Vehicle Sandbox (Windows, Godot)`
- **Fiyat:** Pay what you want — $0
- **Açıklama/Kısa/Etiketler:** itch metniyle aynı; ilk satıra oyun linki (itch) eklenecek. Etiketler: `offroad, open-world, vehicle, sandbox, godot, driving, prototype, simulation` · Dosya: tazelenmiş zip · Kapak: §6 itch kapaklarından biri.
- Aynı zip yüklenir; sürüm güncellemesinde iki yer de güncellenir (önce itch, sonra Gumroad aynala).

### Ko-fi Shop (ikincil, isteğe bağlı)

- **Başlık:** `OT Prototype (Windows)`
- **Fiyat:** $0+ indirme. Açıklama: itch metni + `Güncel sürüm itch.io sayfasında.` notu.
- Not: Ko-fi ana işlevi destek sayfasıdır; OT varsa bile asıl indirme itch'te tutulur (sürüm karmaşasını önlemek için).

### 6a) OT bayat zip tazeleme adımları (EXPORT-CHECKLIST.md ile birebir — bu turda yapılmadı)

Mevcut zip, tabanı `ea15a66` olan 14 Ara 22:24 build'ini içerir. `SOURCE-CHANGES.md` anlık
görüntüsünden sonra kaynak ilerledi (bu turda HEAD `1b489df` görüldü, ağaç temiz) — bu yüzden
aşağıdaki akış **bugün** koşulmalı, eski HEAD notlarına güvenilmemeli.

**Resmi kayıt (2026-12-15 09:01, §1+§2 koşuldu — export yapılmadı):**
- HEAD: `1b489dfa7b1f238cb274f69575b25181912e3ef9` — `1b489df`, 2026-12-15 07:51:33, *"Cockpit interior: rear seat headrest"*, dal: `master`
- Kirli dosya: `M plan/playtest-10.md` (tek dosya, plan/belge — çalışma zamanı kodu değil; bu turda dokunulmadı/commit'lenmedi, export turunda §1 gereği commit/stash kararı verilecek)
- Test kapısı §2 ✔ (Godot 4.7.2 konsol, `Downloads\Compressed`): (1) `--quit-after 600` başlangıç → exit 0 · (2) `test_vehicle_dynamics.gd` → **54 passed, 0 failed** · (3) `test_open_world.gd` → **29 passed, 0 failed**
- Testler sonrası Godot süreci kalmadı, OT ağacında yeni kirli dosya oluşmadı. §3–§7 **yapılmadı**.

- [ ] **1) Kaynağı sabitle** — OT proje kökünde (`Desktop\Yeni klasör\ot-prototype`):
      `git status` (kirli dosyaları commit/stash et; geceden kalan aday: `scripts/vehicle_asset_visual.gd`),
      `git log -1 --oneline` ile HEAD'i not al → manifest'e işlenecek.
- [ ] **2) Test kapısı** — OT kökünden, Godot 4.7.2 konsol çalıştırıcısıyla 3 komutun **tamamı** geçmeli:
      ```powershell
      & "Godot_v4.7.2-stable_win64_console.exe" --headless --path . --quit-after 600
      & "Godot_v4.7.2-stable_win64_console.exe" --headless --path . -s res://tests/test_vehicle_dynamics.gd
      & "Godot_v4.7.2-stable_win64_console.exe" --headless --path . -s res://tests/test_open_world.gd
      ```
      Tümü geçmeden export'a geçme.
- [ ] **3) Yeniden export** (OT kökünden):
      ```powershell
      & "Godot_v4.7.2-stable_win64_console.exe" --headless --path . --export-release "Windows Desktop" "build/windows/OT.exe"
      ```
      Preset: `export_presets.cfg` → "Windows Desktop", çıktı: `build/windows/OT.exe`.
      `OT.exe`/`OT.pck` zaman damgalarının HEAD commit saatinden **yeni** olduğunu doğrula.
- [ ] **4) Zip'i tazele** — site kökünden:
      ```powershell
      powershell -ExecutionPolicy Bypass -File docs\ot-itch\build-ot-zip.ps1
      ```
      Çıktı: `../asset-paket/ot-prototype-windows.zip` (repo dışı). Manifest kaynak HEAD'ini, kirli
      dosya listesini ve build zamanını yazar; `asset-paket\ot-prototype-MANIFEST.txt` ile karşılaştır.
- [ ] **5) Zip doğrulama:** içerik yalnızca `OT.exe`, `OT.pck`, `README-itch.txt` ·
      CRC: `python -c "import zipfile; print(zipfile.ZipFile('<zip>').testzip())"` → `None` ·
      boyut makul (önceki 38,9 MB; itch sınırı 200 MB/dosya) · manifest SHA-256'ları zip içeriğiyle eşleşiyor.
- [ ] **6) Smoke test:** zip'i boş klasöre aç, `OT.exe`'yi başlat; ana menü açılıyor mu, eksik `.pck`
      hatası yok mu (60 sn içinde kapat).
- [ ] **7) Yayın + kayıt:** itch'e Game/Downloadable/Windows, Free-PWYW, §6 metni + kapaklardan biri;
      yeni `MANIFEST.txt`'yi bu repoda `docs/ot-itch/MANIFEST.txt` üzerine kopyala, commit+push.
      Gumroad aynası aynı zip ile sonra.

Kapı kriteri: §2 testleri ✔ + §5 CRC/SHA ✔ + §6 smoke ✔ olmadan §6'daki liste "güncel" sayılmaz.

---

## 7) Yayın sırası önerisi (sonraki turlar için hazır plan)

1. **Asset paketi → Gumroad** (zip taze, en düşük risk): §2 metni + zip.
2. **itch oyunları** (Bilardo, Rulet, Zar Balot): metinler zaten hazır (`itch-pages.md`), kapaklar yerinde.
3. **Ko-fi profil + destek linkleri**: `MORNING.md` §4 tablosundaki `SUPPORT_URL` sabitlerine gerçek URL; sonra Ko-fi Shop'a asset paketi (ikincil kopya).
4. **OT**: önce §6a / `EXPORT-CHECKLIST.md` §1–6 ile zip tazele → itch → Gumroad aynası.
5. Her adımda: ödeme kanalı kontrolü (`MORNING.md` §1) ayrı; tutmazsa $0 listelemeye devam.

## Sonraki en küçük iş (bu turdan sonraki adım)

Tarayıcı bağlandığında oturum durumunu tekrar kontrol et: hazır Ko-fi/itch/Gumroad oturumu veya
tek-tık Gmail SSO varsa **Gumroad asset paketi** (§2) listeleme taslağını açıp alanları doldur
(yayınlamadan önce kısa özetle onayla). Şifre/captcha/2FA çıkarsa DUR, sayfayı açık bırak,
raporda kullanıcının yapacağı tek adımı yaz.

---
*Hazırlanma: 2026-12-15 · Gözden geçirme: 2026-12-15 (gece turu) · İndirme yapılmadı (0 bayt) · Ücretli hiçbir şey yok · OT export'u bu turda yapılmadı.*
