# Gece vardiyası günlüğü — 2026-12-15

Bu gece ana sitede **34 commit** (`61bb0c9` sonrası) artı yan repolarda küçük işler yapıldı.
Her iş küçük tutuldu, yerelde doğrulandı, geçince commit+push yapıldı (force push yok).

## Yeni oyunlar ve yayınlar

- **TF-008 Bilardo** (`e337a4f`): Blender masa modeli (`games/bilardo/blender/build_pool_table.py`
  → `pool-table.glb`), Three.js 8-top oyunu (aynı cihaz / CPU / online oda), PWA,
  Capacitor Android APK + iOS iskelesi, online relay sunucusu.
- **TF-009 Rus Ruleti Partisi** (`2f6a0d4`): Blender oyuncak revolver, 2-12 oyuncu
  (aynı cihaz / bot / online oda); relay 12 oyunculu odalara yükseltildi.
- **TF-010 Zar Balot** (`9051518`): Tek dosyalık prototip site desenine bölünerek entegre edildi
  (CSP uyumu için `style.css`/`game.js`); reklam/bağış placeholder'larına dokunulmadı.
- **TF-007 Şişe Çevirme pasif yapıldı:** `hidden:true` ile listeden/arama/sayaçtan düşürüldü,
  kayıt arkada korundu; derin bağlantısı da kilitlendi.

## Blender üretimleri (sıfır indirme, kendi scriptleriyle tekrar üretilebilir)

- Bilardo masası (`pool-table.glb` + `.blend`), revolver (`revolver.glb`), zar çifti
  (`games/zar-balot/assets/dice.glb`), lathe profilli şişe (`games/sise/assets/bottle.glb`),
  OT SUV aksesuarları (tavan sepeti, jerry-can, yedek lastik taşıyıcı), DEADZONE tesis
  prop'ları (dolap, jeneratör, belge kasası). Hepsi render/GLB başlık kontrolleriyle doğrulandı.

## Bulunan ve düzeltilen mantık hataları

1. **Ana site linkleri:** `safeHttpUrl` göreli oyun/APK yollarını eliyordu →
   aynı-kaynaklı güvenli yol listesi + karta/detaya *Tarayıcıda Oyna* ve *APK İndir* butonları.
2. **Rulet bot kilidi:** Aynı-cihaz modunda bot doldurma çalışmıyordu (yalnız `bots` modu kontrolü).
3. **Bilardo dizilişi:** 8 top üçgenin merkezinde değildi → düzeltildi.
4. **Bilardo scratch takılması:** Cepte topun hızı sıfırlanmadığı için yerleşme kontrolü
   sonsuza dek bekliyordu → cep anında hız sıfırlama + yerleşmede ceptekileri yok sayma.
5. **Bilardo cep ağzı:** Bant çizgisini cep genişliğinde geçen top banda çarpıp dönüyordu → ağızdan cep.
6. **Bilardo ilk temas faulü** yoktu → grup/8-top ilk temas kuralı eklendi.
7. **Bilardo cepte top görünürlüğü:** Yerel oyunda cepteki top masada görünür kalıyordu → gizleme/geri getirme.
8. **Bilardo CPU yerleşimi:** İlk nokta doluysa takılma riski → aday nokta döngüsü.
9. **`winner=0` falsy hatası:** 1. oyuncu kazanınca kilit/etik kontroller yanlış çalışıyordu →
   `winner===null` kontrolleri (Rulet + Bilardo).
10. **Zar Balot zamanlayıcı sızıntıları:** Bot/zar/kazanan overlay zamanlayıcıları kurulum
    ekranına dönüşte iptal ediliyor, `settleRoll`/`showWinner` görünürlük korumalı.
11. **Zar Balot isim kaybı:** Kişi sayısı değişimi yazılmış isim/tip seçimlerini sıfırlıyordu →
    kalıcı saklama (tırnaklı isimler de bozulmadan).
12. **Şişe Çevirme skorları:** Aynı isimli oyuncuların skoru isim anahtarında birleşiyordu →
    indeks bazlı skor + spin zamanlayıcı iptali (kendi reposunda `ca14d51`).
13. **CSP bağlantı engeli:** `connect-src 'self'`, oyunların relay sunucusuna WS bağlantısını
    engelliyordu → `ws:/wss:` her iki dosyada senkron eklendi (canlıya yansıması için
    Dashboard yapıştırması sabah yapılacak — bkz. `docs/MORNING.md`).

## Doğrulamalar (özet)

- Bilardo/Rulet/Zar: tam oyun döngüleri, CPU scratch→yerleşim→atış, bot kazanma, aynı isimli skor ayrışması.
- Online (2-3 istemci): oda kur/katıl, konuk/host atış senkronu, çift tıklama kilidi, spin yayını,
  scratch→konuk yerleştirme, host/konuk ayrılma varyantlarının tamamı (boşta, atış ortası,
  yerleştirme sırası, kazanan ilanı) — Hepsi CDP ile iki/üç gerçek istemci üzerinde koşuldu.
- Ana site: derin bağlantılar (TF-007 gizli / TF-008 modal), TR dil geçişi (yeni kayıtlar dahil),
  tema kalıcılığı, Türkçe aramalı filtreler, kapanış regresyonu (denetim + sözdizimi + 25 canlı URL `200`).
- Godot: OT test paketi (283/283), DEADZONE QA (93/93).

## Yan işler

- GitHub hesabındaki istenmeyen fork `all-uncensored-ai` silindi (`delete_repo` yetkisiyle).
- **Codex for Open Source başvurusu gönderildi** (OpenAI formu; repo public + MIT yapıldı,
  yanıt e-postası bekleniyor).
- Site metinlerinden yapay zekâ vurguları ayıklandı; açıklamalar özellik anlatımına çevrildi.
- Destek Ol butonları ana site + Bilardo + Rulet + OT/DEADZONE menülerinde placeholder olarak hazır.

## Sabah kalanlar (bkz. `docs/MORNING.md`)

Ödeme kanalı kontrolü → Render CSP yapıştırma → relay deploy → Ko-fi hesabı ve bağlantı noktaları →
itch.io sayfaları → Gumroad asset paketi → OT zip tazeleme (export sonrası) → AdSense kararı.

## Ek — kapanış denetimi sonrası doğrulama turları (aynı gece)

Günlük yazıldıktan sonra kalan tüm senaryolar iki/üç istemcili CDP ile tek tek koşuldu:

- **Bilardo ayrılma varyantları:** host atışı sürerken konuk ayrılması (çözüm sonrası sıra hosta
  döndü), konuk atışı sürerken host ayrılması (konuk güvenle sıfırlandı), konuk yerleştirme
  sırasındayken host ayrılması (konuk sıfırlandı), konuk yerleştirirken ayrılırsa host tarafında
  beyaz topun geri kazanılması — hepsi senkron, takılma yok.
- **Rulet ayrılma varyantları:** konuk sırası/host sırası ayrılmaları, mid-shot ayrılma,
  busy-bekleyen konuğa host ayrılması, 3 oyunculu ilerletme (ayrılan düştü, sıra 3. oyuncuya
  geçti, iki istemci birebir senkron), doğal oyunla **konuk kazanma** (`winner=1` kilidi dahil).
- **Zar Balot:** kurulum ekranına dönerken bot/zar/kazanan zamanlayıcı korumaları (üçü de canlı
  senaryoyla), aynı isimli oyuncuların skor ayrışması (indeks bazlı, `[5,0]→[5,4]`), bot kazanma
  overlay'i, kişi sayısı değişiminde isim/tip koruma (tırnaklı isim dahil).
- **Ana site:** derin bağlantılar (`#/TF-007` gizli/modal kapalı, `#/TF-008` modal açıldı,
  hashchange geçişi), TR dil geçişi (TF-008/009/010 Türkçe başlıklar + *Tarayıcıda Oyna* +
  *Destek Ol* metinleri), tema kalıcılığı (toggle + iki yenilemede korundu),
  Türkçe aramalı filtreler (`İKİNCİ`/`ikinci`/`IKINCI` → TF-001, `zar`, `BİLARDO`, boş, sonuçsuz),
  kapanış regresyonu (8 JS sözdizimi + 25 canlı URL `200`).
- **Sabah artifact denetimi:** asset paketi zip'i, OT zip'i, manifestler, Godot çalıştırılabilirleri,
  OT/fps-godot assetleri ve repo artifactlerinin tamamı yerinde (sonuç `docs/MORNING.md`'ye işlendi);
  tek tarih notu: OT build'i 14 Ara tarihli, kaynak ilerledi (tazeleme akışı hazır).

Bu turların çoğunda kod değişikliği gerekmedi; değişiklik gerekenler (isim koruma, CSP, winner
indeks kontrolleri) ilgili commit'lerde işlendi. Sonrasında README senkronu (`d550c64`) ve sabah
denetimi bölümü (`4e51008`) bu günlüğün üzerine eklendi.
