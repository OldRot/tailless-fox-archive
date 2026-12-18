/* TAILLESS FOX Archive — application script
   Data is loaded from projects.json; FALLBACK_PROJECTS is used if the request fails. */
const I18N = {
            en: {
                siteTitle: "TAILLESS FOX",
                siteSubtitle: "Software, Apps & Project Archive",
                menuBtn: "☰ Menu",
                themeDark: "Dark",
                themeLight: "Light",
                skipLink: "Skip to main content",
                searchPlaceholder: "Search archive (TF-005, Dusk...)",
                searchLabel: "Search archive",
                closeLabel: "Close",
                btnPublish: "Publish Project",
                sideDevTitle: "Developer",
                sideDevName: "Developer: Rot",
                sideDevBio: "Independent software developer building desktop utilities, web applications, and experimental tools.",
                sideCategories: "Categories",
                catAll: "All",
                catSoftware: "Software",
                catWebApps: "Web Apps",
                catTools: "Tools & Scripts",
                catGames: "Games",
                sideClassFilter: "Status",
                classAll: "All",
                statusLive: "Live",
                statusDev: "Development",
                resetFilters: "Clear search & filters",
                sideOverview: "Archive Overview",
                statTotal: "Total Projects:",
                btnResetDefaults: "Reset Default Archive",
                btnResetConfirm: "Click again to confirm reset",
                mainHeading: "Software & Project Archive",
                mainSubCode: "ARCHIVE INDEX: TF-MAIN // STATUS: ACTIVE",
                noticeTitle: "NOTICE: TAILLESS FOX ARCHIVE ACCESS",
                noticeBody: "This archive lists the projects developed by Rot. Click any item to open its full dossier. Blackened [REDACTED] blocks can be clicked or hovered to reveal hidden notes.",
                newsTitle: "LATEST UPDATES",
                news1: "Accessibility: modal focus trap, labelled search, live result count and reduced-motion support.",
                news2: "Security hardening: strict CSP, URL allowlist and pinned dependencies.",
                news3: "THE MACHINE: local observation node with face-gated access and relevance rules.",
                supportBtn: "Support",
                supportSoon: "Support page coming soon — the link will appear here once it is ready.",
                backToTop: "Back to top",
                showingPrefix: "Showing:",
                filesCount: "files",
                fileCountOne: "file",
                openFile: "Open File »",
                noResults: "[NO RECORDS FOUND] — No projects match your current filter or search query.",
                footerTitle: "TAILLESS FOX ARCHIVE",
                footerCopy: "Personal Software & Project Repository — Rot © 2026",
                btnCloseFile: "Close File",
                dossierItem: "Item #:",
                dossierClass: "Status:",
                dossierCategory: "Category:",
                dossierVersion: "Version:",
                dossierDesc: "Description:",
                dossierTech: "Tech Stack:",
                dossierLink: "Download / Repo Link:",
                dossierLinkBtn: "Open Project Link ↗",
                playGameBtn: "🎱 Play in Browser",
                downloadBtn: "⬇ Download APK",
                noLink: "No external link provided.",
                dossierNotes: "Developer Notes:",
                btnDelete: "Delete Project",
                btnDeleteConfirm: "Confirm Delete?",
                pubModalTitle: "Publish Project",
                pubModalSub: "TAILLESS FOX ARCHIVE // NEW ENTRY",
                fCode: "Item Code *",
                fTitle: "Title *",
                fVersion: "Version *",
                fCategory: "Category *",
                fClass: "Object Class *",
                fTech: "Tech Stack (comma-separated) *",
                fDesc: "Description *",
                fDescHint: "Tip: Use [REDACTED: hidden text] to create an interactive censor bar.",
                fUrl: "Project / Download / Repo URL",
                fNotes: "Developer Notes (Optional)",
                btnCancel: "Cancel",
                btnSubmit: "Publish to Archive",
                toastPublished: "archived successfully.",
                toastDeleted: "removed from archive.",
                toastReset: "Archive restored to default projects.",
                secretFound: "⚠ Secret file found: TF-000"
            },
            tr: {
                siteTitle: "KUYRUKSUZ TİLKİ",
                siteSubtitle: "Yazılım, Uygulama ve Proje Arşivi",
                menuBtn: "☰ Menü",
                themeDark: "Koyu",
                themeLight: "Açık",
                skipLink: "Ana içeriğe atla",
                searchPlaceholder: "Arşivde ara (TF-005, Dusk...)",
                searchLabel: "Arşivde ara",
                closeLabel: "Kapat",
                btnPublish: "Yeni Proje Yayınla",
                sideDevTitle: "Geliştirici",
                sideDevName: "Geliştirici: Rot",
                sideDevBio: "Masaüstü araçları, web uygulamaları ve deneysel yazılımlar geliştiren bağımsız yazılım geliştiricisi.",
                sideCategories: "Kategoriler",
                catAll: "Tümü",
                catSoftware: "Yazılım",
                catWebApps: "Web Uygulamaları",
                catTools: "Araçlar & Betikler",
                catGames: "Oyunlar",
                sideClassFilter: "Durum",
                classAll: "Tümü",
                statusLive: "Yayında",
                statusDev: "Geliştirme",
                resetFilters: "Arama ve filtreleri temizle",
                sideOverview: "Arşiv Özeti",
                statTotal: "Toplam Proje:",
                btnResetDefaults: "Varsayılan Arşivi Sıfırla",
                btnResetConfirm: "Sıfırlamak için tekrar tıklayın",
                mainHeading: "Yazılım ve Proje Arşivi",
                mainSubCode: "ARŞİV DİZİNİ: TF-ANA // DURUM: AKTİF",
                noticeTitle: "BİLGİ: KUYRUKSUZ TİLKİ ARŞİV ERİŞİMİ",
                noticeBody: "Bu arşiv, Rot tarafından geliştirilen projeleri listeler. Detaylı dosyayı açmak için herhangi bir kayda tıklayın. Siyah [REDACTED] sansür çubuklarına tıklayarak veya üzerine gelerek gizli metni görebilirsiniz.",
                newsTitle: "SON GÜNCELLEMELER",
                news1: "Erişilebilirlik: modal odak hapsi, etiketli arama, canlı sonuç sayacı ve azaltılmış hareket desteği.",
                news2: "Güvenlik sıkılaştırma: katı CSP, URL izin listesi ve sabitlenmiş bağımlılıklar.",
                news3: "THE MACHINE: yüz doğrulamalı erişim ve ilgi kuralları olan yerel gözlem düğümü.",
                supportBtn: "Destek Ol",
                supportSoon: "Destek sayfası yakında — hazır olunca bağlantı buraya gelecek.",
                backToTop: "Başa dön",
                showingPrefix: "Gösterilen:",
                filesCount: "kayıt",
                fileCountOne: "kayıt",
                openFile: "Dosyayı Aç »",
                noResults: "[KAYIT BULUNAMADI] — Mevcut filtre veya arama kriterinize uygun proje yok.",
                footerTitle: "KUYRUKSUZ TİLKİ ARŞİVİ",
                footerCopy: "Kişisel Yazılım ve Proje Arşivi — Rot © 2026",
                btnCloseFile: "Dosyayı Kapat",
                dossierItem: "Öğe #:",
                dossierClass: "Durum:",
                dossierCategory: "Kategori:",
                dossierVersion: "Sürüm:",
                dossierDesc: "Açıklama:",
                dossierTech: "Teknolojiler:",
                dossierLink: "İndirme / Repo Bağlantısı:",
                dossierLinkBtn: "Proje Bağlantısını Aç ↗",
                playGameBtn: "🎱 Tarayıcıda Oyna",
                downloadBtn: "⬇ APK İndir",
                noLink: "Harici bağlantı eklenmemiş.",
                dossierNotes: "Geliştirici Notları:",
                btnDelete: "Projeyi Sil",
                btnDeleteConfirm: "Silmeyi Onayla?",
                pubModalTitle: "Yeni Proje Yayınla",
                pubModalSub: "KUYRUKSUZ TİLKİ ARŞİVİ // YENİ KAYIT",
                fCode: "Öğe Kodu *",
                fTitle: "Proje Adı *",
                fVersion: "Sürüm *",
                fCategory: "Kategori *",
                fClass: "Nesne Sınıfı *",
                fTech: "Teknolojiler (virgülle ayırın) *",
                fDesc: "Açıklama *",
                fDescHint: "İpucu: Etkileşimli sansür çubuğu eklemek için [REDACTED: gizli metin] yazabilirsiniz.",
                fUrl: "Proje / İndirme / Repo Bağlantısı",
                fNotes: "Geliştirici Notları (İsteğe Bağlı)",
                btnCancel: "İptal",
                btnSubmit: "Arşive Yayınla",
                toastPublished: "başarıyla arşivlendi.",
                toastDeleted: "arşivden silindi.",
                toastReset: "Arşiv varsayılan projelere sıfırlandı.",
                secretFound: "⚠ Gizli dosya bulundu: TF-000"
            }
        };

const FALLBACK_PROJECTS = [
            {"id": "TF-003", "status": "development", "category": "Software", "version": "dev", "tech": ["Electron", "Chromium"], "image": "assets/projects/own-browser-cover.svg", "logo": "assets/logos/TF-003.svg", "title": {"en": "Own Browser — Secure Focused Desktop Browser", "tr": "Own Browser — Güvenli, Odaklı Masaüstü Tarayıcı"}, "description": {"en": "Own Browser is a Chromium-based desktop browser focused on safety and focus, built with Electron. It is currently in development; its source files are not publicly accessible from this archive, so no repository or download link is provided.", "tr": "Own Browser, Electron ile geliştirilen, Chromium tabanlı; güvenliğe ve odaklanmaya önem veren bir masaüstü tarayıcıdır. Şu anda geliştirme aşamasındadır; kaynak dosyalarına bu arşivden ulaşılamaz, bu nedenle depo veya indirme bağlantısı sunulmaz."}, "url": null, "notes": {"en": "In development. This entry is a placeholder record in the archive — no files can be accessed from here yet. Details will be published when the project is ready.", "tr": "Geliştirme aşamasında. Bu kayıt arşivde yer tutucudur — buradan henüz hiçbir dosyaya ulaşılamaz. Proje hazır olduğunda detaylar yayınlanacaktır."}},
            {"id": "TF-004", "status": "development", "category": "Software", "version": "dev", "tech": ["Python"], "image": "assets/projects/arachne-cover.svg", "logo": "assets/logos/TF-004.svg", "title": {"en": "Arachne — Desktop Spider Pet", "tr": "Arachne — Masaüstü Örümcek Peti"}, "description": {"en": "Arachne is a lightweight Windows desktop spider pet: a transparent, click-through overlay companion that hunts worms you drop for it, carries them back to its web and levels up. It has zero dependencies and is built only on the Python standard library. It is currently in development; its source files are not publicly accessible from this archive, so no repository or download link is provided.", "tr": "Arachne, hafif bir Windows masaüstü örümcek petidir: şeffaf, tıklama geçirgen bir kaplama arkadaşıdır; düşürdüğünüz solucanları avlar, ağına taşır ve seviye atlar. Bağımlılığı yoktur; yalnızca Python standart kütüphanesiyle geliştirilmiştir. Şu anda geliştirme aşamasındadır; kaynak dosyalarına bu arşivden ulaşılamaz, bu nedenle depo veya indirme bağlantısı sunulmaz."}, "url": null, "notes": {"en": "In development. This entry is a placeholder record in the archive — no files can be accessed from here yet. Details will be published when the project is ready.", "tr": "Geliştirme aşamasında. Bu kayıt arşivde yer tutucudur — buradan henüz hiçbir dosyaya ulaşılamaz. Proje hazır olduğunda detaylar yayınlanacaktır."}},
            {"id": "TF-005", "status": "development", "category": "Games", "version": "dev", "tech": ["Unity"], "image": "assets/projects/dusk-cover.svg", "logo": "assets/logos/TF-005.svg", "title": {"en": "Project Dusk Alpha", "tr": "Project Dusk Alpha"}, "description": {"en": "Project Dusk Alpha is a Unity game project currently in development, with its roadmap and completed phase plans recorded in the archive. No project files, builds or repository links are accessible from this entry.", "tr": "Project Dusk Alpha, şu anda geliştirme aşamasında olan bir Unity oyun projesidir; yol haritası ve tamamlanmış faz planları arşifte kayıtlıdır. Bu kayıttan proje dosyalarına, derlemelere veya depo bağlantılarına ulaşılamaz."}, "url": null, "notes": {"en": "In development. This entry is a placeholder record in the archive — no files can be accessed from here yet. Details will be published when the project is ready.", "tr": "Geliştirme aşamasında. Bu kayıt arşivde yer tutucudur — buradan henüz hiçbir dosyaya ulaşılamaz. Proje hazır olduğunda detaylar yayınlanacaktır."}},
            {"id": "TF-006", "status": "development", "category": "Games", "version": "dev", "tech": ["Godot 4.7"], "image": "assets/projects/ot-prototype-cover.svg", "logo": "assets/logos/TF-006.svg", "title": {"en": "OnTheRoad — Off-Road Vehicle Prototype", "tr": "OnTheRoad — Arazi Aracı Prototipi"}, "description": {"en": "OnTheRoad is the development roadmap for a Godot off-road vehicle prototype. It is currently in development; no project files or repository links are accessible from this archive entry — only these details are published.", "tr": "OnTheRoad, Godot tabanlı bir arazi aracı prototipinin geliştirme yol haritasıdır. Şu anda geliştirme aşamasındadır; bu arşiv kaydından proje dosyalarına veya depo bağlantılarına ulaşılamaz — burada yalnızca detaylar yayınlanır."}, "url": null, "notes": {"en": "In development. This entry is a placeholder record in the archive — no files can be accessed from here yet. Details will be published when the project is ready.", "tr": "Geliştirme aşamasında. Bu kayıt arşivde yer tutucudur — buradan henüz hiçbir dosyaya ulaşılamaz. Proje hazır olduğunda detaylar yayınlanacaktır."}},
            {"id": "TF-007", "hidden": true, "status": "development", "category": "Games", "version": "dev", "tech": ["HTML", "CSS", "JavaScript"], "image": "assets/projects/sise-cevirme-cover.jpg", "logo": "assets/logos/TF-007.svg", "title": {"en": "Bottle Spin — Pass & Play Party Game", "tr": "Şişe Çevirme — Pass & Play Parti Oyunu"}, "description": {"en": "Bottle Spin is a standalone pass-and-play party game for one device: add 2-8 players around a table, spin the bottle, and the chosen player draws a Truth or Dare card (Light or Deep levels), with scores kept on screen. It is currently in development; no live link is published from this archive entry.", "tr": "Şişe Çevirme, tek cihazda oynanan bağımsız bir parti oyunudur: 2-8 oyuncuyu masanın etrafına dizin, şişeyi çevirin; seçilen oyuncu Doğruluk ya da Cesaret kartı çeker (Hafif/Derin seviyeleri) ve puanlar ekranda tutulur. Şu anda geliştirme aşamasındadır; bu arşiv kaydından canlı bağlantı yayınlanmaz."}, "url": null, "notes": {"en": "Development record. No repository or file links are accessible from this archive entry.", "tr": "Geliştirme kaydı. Bu arşiv kaydından depo veya dosya bağlantılarına ulaşılamaz."}},
            {"id": "TF-011", "status": "live", "category": "Web Apps", "version": "v1.0.0", "tech": ["HTML", "CSS", "SVG", "JavaScript"], "image": "assets/projects/tree-gallery-cover.svg", "logo": "assets/logos/TF-011.svg", "title": {"en": "Tree Gallery — Procedural Trees in 3D", "tr": "Ağaç Galerisi — 3B Prosedürel Ağaçlar"}, "description": {"en": "A living gallery of procedurally modeled trees built with the Sculta modeling engine and Blender. Each tree is generated from code — curved trunks, branching limbs and clustered canopies — then rendered from multiple angles for browsing. New specimens are added as the generator improves.", "tr": "Sculta modelleme motoru ve Blender ile koddan üretilmiş ağaçların canlı galerisi. Her ağaç; eğri gövdeler, dallanan kollar ve kümelenmiş taç yapraklarla prosedürel olarak üretilir ve birden çok açıdan görüntülenir. Üretici geliştikçe yeni örnekler eklenir."}, "url": "trees.html", "notes": {"en": "Original tree models generated with Sculta and Blender. Open the gallery to browse full-screen renders of each specimen.", "tr": "Sculta ve Blender ile üretilmiş özgün ağaç modelleri. Örneklerin tam ekran görüntülerini görmek için galeriyi açın."}},
            {"id": "TF-012", "status": "live", "category": "Software", "version": "v1.0.0", "tech": ["Python", "Kotlin", "Android"], "image": "assets/projects/fox-cover.svg", "logo": "assets/logos/TF-012.svg", "title": {"en": "Fox — Local Internet & Quota Console", "tr": "Fox — Yerel İnternet ve Kota Konsolu"}, "description": {"en": "Fox is a local-first companion for dormitory (GSB) internet life on Windows and Android. It shows connection status, data quota and session state at a glance, refreshes instantly when your network changes, and keeps everything on your device — no account, no cloud, no tracking. Manage modems, DNS profiles and accounts from one quiet, fast console.", "tr": "Fox; yurt (GSB) internet hayatı için Windows ve Android'de çalışan, yerel öncelikli bir arkadaştır. Bağlantı durumunu, kota ve oturum bilgisini tek bakışta gösterir; ağ değiştiğinde anında yenilenir ve her şeyi cihazınızda tutar — hesap yok, bulut yok, takip yok. Modemleri, DNS profillerini ve hesapları tek ve sakin bir konsoldan yönetin."}, "url": "https://github.com/OldRot/tailless-fox-quota-console", "notes": {"en": "Open-source desktop (Windows) and Android builds in the repository. The local control bridge binds to 127.0.0.1 only; credentials are stored encrypted on the device and are only ever sent to the dormitory portal.", "tr": "Depoda açık kaynak masaüstü (Windows) ve Android sürümleri bulunur. Yerel kontrol köprüsü yalnızca 127.0.0.1'e bağlanır; kimlik bilgileri cihazda şifreli saklanır ve yalnızca yurt portalına gönderilir."}},
            {"id": "TF-013", "status": "live", "category": "Software", "version": "v0.1.0", "tech": ["Python", "MediaPipe", "OpenCV", "pywebview"], "image": "assets/projects/the-machine-cover.svg", "logo": "assets/logos/TF-013.svg", "title": {"en": "THE MACHINE — Local Observation Node", "tr": "THE MACHINE — Yerel Gözlem Düğümü"}, "description": {"en": "THE MACHINE is a local, Person of Interest–inspired observation terminal for your own computer. It watches system telemetry (processes, ports, connections) with anomaly scoring, tracks faces in real time, and gates access to the first enrolled face — the ADMIN; every other face stays UNKNOWN behind an ACCESS DENIED lock. The monochrome MPOV-style console narrates everything into a live machine log. Camera frames never leave the device.", "tr": "THE MACHINE; kendi bilgisayarınız için Person of Interest'ten ilham alan yerel bir gözlem terminalidir. Sistem telemetrisini (süreçler, portlar, bağlantılar) anomali skorlamasıyla izler, yüzleri gerçek zamanlı takip eder ve erişimi ilk kaydedilen yüze — ADMIN'e — kapılar; diğer her yüz UNKNOWN olarak kalır ve ACCESS DENIED kilidinin arkasında tutulur. Monokrom MPOV tarzı konsol her şeyi canlı makine günlüğüne yazar. Kamera görüntüleri cihazdan asla ayrılmaz."}, "url": "https://github.com/OldRot/the-machine", "notes": {"en": "Desktop app (Windows exe) and full source in the repository. Runs entirely on 127.0.0.1: telemetry API on port 8798, console on 8777. The admin face template is stored locally next to the app and is git-ignored.", "tr": "Masaüstü uygulaması (Windows exe) ve tüm kaynak kod depoda bulunur. Tamamen 127.0.0.1 üzerinde çalışır: telemetri API 8798 portunda, konsol 8777 portundadır. Admin yüz şablonu uygulamanın yanında yerel olarak saklanır ve git tarafından yok sayılır."}}
        ];

const STORAGE_LANG = "tailless_fox_lang_v2";
const STORAGE_THEME = "tailless_fox_theme_v1";

let currentLang = "en";
let projects = [];
let activeCategory = "All";
let activeClass = "All";
let currentModalProject = null;
let lastFocusedElement = null;

function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
}

function getLocalized(field) {
    if (typeof field === "string") return field;
    if (field && typeof field === "object") {
        return field[currentLang] || field.en || field.tr || "";
    }
    return "";
}

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

/* URL allowlist: only absolute https:// links are rendered as clickable hrefs;
   images may additionally be same-origin relative paths under assets/. */
function safeHttpUrl(value) {
    const url = String(value ?? "").trim();
    return /^https:\/\/[^\s"'<>]+$/i.test(url) ? url : null;
}
/* Play/download links: https URL or a simple same-origin relative path (e.g. games/bilardo/, games/bilardo/bilardo.apk). */
function safeLinkUrl(value) {
    const url = String(value ?? "").trim();
    if (safeHttpUrl(url)) return url;
    if (/^(games|assets)\/[A-Za-z0-9\-_\/\.]+$/i.test(url) && !url.includes("..") && !url.includes("//")) return url;
    return null;
}
function safeImageSrc(value) {
    const url = String(value ?? "").trim();
    if (/^https:\/\/[^\s"'<>]+$/i.test(url)) return url;
    if (/^(assets|profile\.(webp|png))[^\s"'<>]*$/i.test(url) && !url.includes("..")) return url;
    return null;
}

/* ==================== THEME (LIGHT / DARK) ==================== */
function isDarkTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark";
}

function updateThemeToggleBtn() {
    const btn = document.getElementById("themeToggleBtn");
    if (!btn) return;
    const dark = isDarkTheme();
    btn.textContent = dark ? `☀️ ${t("themeLight")}` : `🌙 ${t("themeDark")}`;
    btn.setAttribute("aria-pressed", dark ? "true" : "false");
    btn.setAttribute("aria-label", dark ? t("themeLight") : t("themeDark"));
}

function toggleTheme() {
    document.documentElement.classList.add("theme-animating");
    setTimeout(() => document.documentElement.classList.remove("theme-animating"), 420);
    const dark = !isDarkTheme();
    if (dark) {
        document.documentElement.setAttribute("data-theme", "dark");
    } else {
        document.documentElement.removeAttribute("data-theme");
    }
    try { localStorage.setItem(STORAGE_THEME, dark ? "dark" : "light"); } catch (e) {}
    updateThemeToggleBtn();
}

/* ==================== LANGUAGE ==================== */
function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    try { localStorage.setItem(STORAGE_LANG, lang); } catch (e) {}

    document.getElementById("langBtnEn").style.background = (lang === "en") ? "#525252" : "transparent";
    document.getElementById("langBtnTr").style.background = (lang === "tr") ? "#525252" : "transparent";

    document.title = `${t("siteTitle")} — ${t("siteSubtitle")}`;
    document.getElementById("siteTitle").textContent = t("siteTitle");
    document.getElementById("siteSubtitle").textContent = t("siteSubtitle");
    document.getElementById("searchInput").placeholder = t("searchPlaceholder");
    document.getElementById("searchInput").setAttribute("aria-label", t("searchLabel"));
    const dossierCloseBtn = document.getElementById("dossierCloseBtn");
    if (dossierCloseBtn) dossierCloseBtn.setAttribute("aria-label", t("closeLabel"));
    const scrollTopBtn = document.getElementById("scrollTopBtn");
    if (scrollTopBtn) { scrollTopBtn.setAttribute("aria-label", t("backToTop")); scrollTopBtn.title = t("backToTop"); }

    const skip = document.getElementById("skipLink");
    if (skip) skip.textContent = t("skipLink");

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (I18N[lang][key]) {
            el.textContent = I18N[lang][key];
        }
    });

    updateThemeToggleBtn();
    renderProjects();

    if (currentModalProject && !document.getElementById("dossierModal").classList.contains("hidden")) {
        openDossierModal(currentModalProject.id, false);
    }
}

/* ==================== DATA ==================== */
async function loadProjects() {
    try {
        const res = await fetch("projects.json", { cache: "no-cache" });
        if (!res.ok) throw new Error("projects.json: HTTP " + res.status);
        const data = await res.json();
        if (!Array.isArray(data) || data.length === 0) throw new Error("projects.json: invalid data");
        projects = data;
    } catch (e) {
        console.warn("Could not load projects.json, using embedded fallback data.", e);
        projects = JSON.parse(JSON.stringify(FALLBACK_PROJECTS));
    }
}

/* ==================== RENDERING & FILTERS ==================== */
function getStatusBadge(status) {
    return status === "live" ? "badge-live" : "badge-dev";
}

function statusLabel(status) {
    if (status === "live") return t("statusLive");
    if (status === "development") return t("statusDev");
    return String(status || "");
}

function getCategoryLabel(cat) {
    const map = {
        "All": t("catAll"),
        "Software": t("catSoftware"),
        "Web Apps": t("catWebApps"),
        "Tools & Scripts": t("catTools"),
        "Games": t("catGames")
    };
    return map[cat] || cat;
}

function hideEmptyFilters() {
    document.querySelectorAll('[data-action="cat"]').forEach(btn => {
        const cat = btn.dataset.cat;
        if (cat && cat !== "All" && !projects.some(p => p.category === cat)) btn.style.display = "none";
    });
    document.querySelectorAll('[data-action="cls"]').forEach(btn => {
        const cls = btn.dataset.cls;
        if (cls && cls !== "All" && !projects.some(p => p.status === cls)) btn.style.display = "none";
    });
}

function parseRedactedText(rawText) {
    const escaped = escapeHtml(rawText);
    return escaped.replace(/\[REDACTED:\s*([^\]]+)\]/gi, (_, hidden) => {
        return `<span class="redacted" tabindex="0" title="Click or hover to reveal">${hidden}</span>`;
    });
}

/* Türkçe/aksan duyarsız arama: "ikinci", "İKİNCİ" ve "IKINCI" aynı sonucu verir. */
function normalizeForSearch(value) {
    return String(value ?? "")
        .toLocaleLowerCase("tr")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/ı/g, "i");
}

function renderProjects() {

    const listEl = document.getElementById("projectList");
    const searchInput = document.getElementById("searchInput");
    const searchVal = normalizeForSearch(searchInput ? searchInput.value : "");

    const filtered = projects.filter(p => {
        if (p.hidden) return false;
        const matchCat = activeCategory === "All" || p.category === activeCategory;
        const matchClass = activeClass === "All" || p.status === activeClass;
        const haystacks = [
            p.id,
            getLocalized(p.title), p.title?.en, p.title?.tr,
            getLocalized(p.description), p.description?.en, p.description?.tr,
            (p.tech || []).join(" "),
        ];
        const matchSearch = !searchVal ||
            haystacks.some(h => normalizeForSearch(h).includes(searchVal));
        return matchCat && matchClass && matchSearch;
    });

    document.getElementById("activeFilterLabel").textContent =
        `${t("showingPrefix")} ${getCategoryLabel(activeCategory)}` + (activeClass !== "All" ? ` / ${statusLabel(activeClass)}` : "");
    document.getElementById("projectCountLabel").textContent = `${filtered.length} ${filtered.length === 1 ? t("fileCountOne") : t("filesCount")}`;

    if (filtered.length === 0) {
        listEl.innerHTML = `
            <div class="border border-dashed rounded p-6 text-center mono-font text-xs" style="border-color: var(--border-main); color: var(--text-muted);">
                ${escapeHtml(t("noResults"))}<br>
                <button type="button" class="btn-reset-filters" data-action="reset-filters">${escapeHtml(t("resetFilters"))}</button>
            </div>
        `;
        return;
    }

    listEl.innerHTML = filtered.map(p => {
        const descRaw = getLocalized(p.description);
        const titleText = getLocalized(p.title);
        const playUrl = safeLinkUrl(p.url);
        const downloadUr = safeLinkUrl(p.downloadUrl);
        const logoSrc = safeImageSrc(p.logo);

        return `
        <article class="scp-card rounded p-4">
            ${safeImageSrc(p.image) ? `<img class="project-thumb mb-3" src="${escapeHtml(safeImageSrc(p.image))}" alt="${escapeHtml(titleText)}" width="800" height="450" loading="lazy" decoding="async" data-project="${escapeHtml(p.id)}">` : ""}
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div class="flex items-center gap-2 flex-wrap">
                    ${logoSrc ? `<img class="project-logo" src="${escapeHtml(logoSrc)}" alt="" width="34" height="34" loading="lazy">` : ""}
                    <span class="mono-font font-bold text-xs px-2 py-0.5 rounded border" style="background: var(--accent-light); color: var(--text-heading); border-color: var(--border-main);">
                        ${escapeHtml(p.id)}
                    </span>
                    <h3 data-project="${escapeHtml(p.id)}" tabindex="0" role="button" class="font-bold text-sm sm:text-base cursor-pointer hover:underline" style="color: var(--text-heading);">
                        ${escapeHtml(titleText)}
                    </h3>
                    <span class="mono-font text-[11px]" style="color: var(--text-muted);">${escapeHtml(p.version)}</span>
                </div>
                <div class="flex items-center gap-1.5">
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded uppercase ${getStatusBadge(p.status)}">
                        ${escapeHtml(statusLabel(p.status))}
                    </span>
                    <span class="text-[10px] px-2 py-0.5 rounded border" style="background: var(--bg-subtle); border-color: var(--border-main); color: var(--text-muted);">
                        ${escapeHtml(getCategoryLabel(p.category))}
                    </span>
                </div>
            </div>

            <p class="project-desc text-xs mb-3 leading-relaxed" style="color: var(--text-muted);">
                ${parseRedactedText(descRaw)}
            </p>

            <div class="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t" style="border-color: var(--border-main);">
                <div class="flex flex-wrap gap-1">
                    ${(p.tech || []).map(tk => `<span class="mono-font text-[10px] px-1.5 py-0.5 rounded border" style="background: var(--bg-subtle); border-color: var(--border-main);">${escapeHtml(tk)}</span>`).join("")}
                </div>
                <div class="flex flex-wrap items-center gap-3">
                    ${playUrl ? `<a href="${escapeHtml(playUrl)}" target="_blank" rel="noopener noreferrer" class="text-xs scp-link font-bold">${escapeHtml(downloadUr || p.category === "Games" ? t("playGameBtn") : t("dossierLinkBtn"))}</a>` : ""}
                    ${downloadUr ? `<a href="${escapeHtml(downloadUr)}" download class="text-xs scp-link font-bold">${escapeHtml(t("downloadBtn"))}</a>` : ""}
                    <button data-project="${escapeHtml(p.id)}" class="text-xs scp-link font-bold">
                        ${escapeHtml(t("openFile"))}
                    </button>
                </div>
            </div>
        </article>
        `;
    }).join("");
}

function filterByCategory(cat) {
    activeCategory = cat;
    document.querySelectorAll('[data-action="cat"]').forEach(btn => {
        const active = btn.dataset.cat === cat;
        btn.setAttribute("aria-pressed", active ? "true" : "false");
        if (!btn.classList.contains("cat-btn")) return;
        if (active) {
            btn.classList.add("font-bold");
            btn.style.background = "var(--accent-light)";
        } else {
            btn.classList.remove("font-bold");
            btn.style.background = "transparent";
        }
    });
    renderProjects();
    if (window.innerWidth < 768) {
        document.getElementById("sidebar").classList.add("hidden");
    }
}

function filterByClass(cls) {
    activeClass = cls;
    document.querySelectorAll('[data-action="cls"]').forEach(btn => {
        const active = btn.dataset.cls === cls;
        btn.setAttribute("aria-pressed", active ? "true" : "false");
        if (!btn.classList.contains("cls-btn")) return;
        if (active) {
            btn.classList.add("font-bold");
            btn.style.background = "var(--accent-light)";
        } else {
            btn.classList.remove("font-bold");
            btn.style.background = "transparent";
        }
    });
    renderProjects();
    if (window.innerWidth < 768) {
        document.getElementById("sidebar").classList.add("hidden");
    }
}

function resetFiltersAndHome() {
    document.getElementById("searchInput").value = "";
    filterByClass("All");
    filterByCategory("All");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleMobileSidebar() {
    document.getElementById("sidebar").classList.toggle("hidden");
}

/* Gizli dosya (yalnızca Konami koduyla açılır; listede görünmez) */
const SECRET_PROJECT = {
    id: "TF-000",
    image: "assets/favicon.svg",
    logo: "assets/logos/TF-000.svg",
    status: "classified",
    category: "Games",
    version: "v0.0",
    tech: ["Konami Code", "Curiosity"],
    title: { en: "Subject TF-000 — The Tail That Wasn't", tr: "Nesne TF-000 — Olmayan Kuyruk" },
    description: {
        en: "You found the file that is not in the archive. TF-000 documents the one thing this archive never had: a tail. Generations of researchers searched every shelf, drawer and [REDACTED: fox den] for it. It was never lost — there simply never was one. The fox remains tailless, unbothered, and entirely unbothered by your curiosity.",
        tr: "Arşivde olmayan dosyayı buldun. TF-000, bu arşivin hiç sahip olmadığı tek şeyi belgeliyor: bir kuyruk. Nesillerdir araştırmacılar her rafı, çekmeceyi ve [REDACTED: tilki ini]ni aradı. Hiç kaybolmadı — sadece hiç olmadı. Tilki kuyruksuz, rahat ve merakın karşısında tamamen kayıtsız olmaya devam ediyor."
    },
    notes: {
        en: "Konami accomplished. There is no TF-000. There never was. The fox saw you coming.",
        tr: "Konami tamamlandı. TF-000 diye bir şey yok. Hiç olmadı. Tilki yaklaştığını gördü."
    },
    url: null,
};
function findProject(projectId) {
    const found = projects.find(item => item.id === projectId);
    if (found && found.hidden) return null;
    return found || (projectId === SECRET_PROJECT.id ? SECRET_PROJECT : null);
}

let toastTimer = null;
function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove("translate-y-20", "opacity-0");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add("translate-y-20", "opacity-0"), 2800);
}

/* ==================== PROJECT FILE MODAL ==================== */
function openDossierModal(projectId, pushHash = true) {
    const p = findProject(projectId);
    if (!p) return;

    currentModalProject = p;

    const wasHidden = document.getElementById("dossierModal").classList.contains("hidden");
    if (wasHidden) lastFocusedElement = document.activeElement;

    document.getElementById("modalCode").textContent = p.id;
    document.getElementById("modalTitle").textContent = getLocalized(p.title);
    const modalLogo = document.getElementById("modalLogo");
    if (modalLogo) {
        const modalLogoSrc = safeImageSrc(p.logo);
        if (modalLogoSrc) { modalLogo.src = modalLogoSrc; modalLogo.hidden = false; }
        else { modalLogo.removeAttribute("src"); modalLogo.hidden = true; }
    }

    const notesText = getLocalized(p.notes);
    const bodyEl = document.getElementById("dossierBody");

    const modalImg = document.getElementById("modalImage");
    if (modalImg) {
        const safeImg = safeImageSrc(p.image);
        if (safeImg) { modalImg.src = safeImg; modalImg.alt = getLocalized(p.title); modalImg.hidden = false; }
        else modalImg.hidden = true;
    }

    bodyEl.innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-3.5 rounded border" style="background: var(--bg-subtle); border-color: var(--border-main);">
            <div><strong>${escapeHtml(t("dossierItem"))}</strong> <span class="mono-font font-bold" style="color: var(--text-heading);">${escapeHtml(p.id)}</span></div>
            <div>
                <strong>${escapeHtml(t("dossierClass"))}</strong>
                <span class="text-[11px] font-bold px-2 py-0.5 rounded uppercase ${getStatusBadge(p.status)}">${escapeHtml(statusLabel(p.status))}</span>
            </div>
            <div><strong>${escapeHtml(t("dossierCategory"))}</strong> ${escapeHtml(getCategoryLabel(p.category))}</div>
            <div><strong>${escapeHtml(t("dossierVersion"))}</strong> <span class="mono-font">${escapeHtml(p.version)}</span></div>
        </div>

        <div>
            <h4 class="font-bold border-b pb-1 mb-1.5" style="color: var(--text-heading); border-color: var(--border-main);">${escapeHtml(t("dossierDesc"))}</h4>
            <p class="whitespace-pre-line">${parseRedactedText(getLocalized(p.description))}</p>
        </div>

        <div>
            <h4 class="font-bold border-b pb-1 mb-2" style="color: var(--text-heading); border-color: var(--border-main);">${escapeHtml(t("dossierTech"))}</h4>
            <div class="flex flex-wrap gap-1.5">
                ${(p.tech || []).map(tk => `<span class="mono-font px-2 py-0.5 rounded text-xs border" style="background: var(--bg-subtle); border-color: var(--border-main);">${escapeHtml(tk)}</span>`).join("")}
            </div>
        </div>

        <div>
            <h4 class="font-bold border-b pb-1 mb-2" style="color: var(--text-heading); border-color: var(--border-main);">${escapeHtml(t("dossierLink"))}</h4>
            ${safeLinkUrl(p.url) || safeLinkUrl(p.downloadUrl)
                ? `<div class="flex flex-wrap gap-2">
                    ${safeLinkUrl(p.url) ? `<a href="${escapeHtml(safeLinkUrl(p.url))}" target="_blank" rel="noopener noreferrer" class="inline-block px-3.5 py-1.5 text-white font-bold rounded text-xs" style="background: var(--accent);">${escapeHtml(p.downloadUrl || p.category === "Games" ? t("playGameBtn") : t("dossierLinkBtn"))}</a>` : ""}
                    ${safeLinkUrl(p.downloadUrl) ? `<a href="${escapeHtml(safeLinkUrl(p.downloadUrl))}" download class="inline-block px-3.5 py-1.5 text-white font-bold rounded text-xs border" style="background: var(--bg-subtle); color: var(--text-heading); border-color: var(--border-main);">${escapeHtml(t("downloadBtn"))}</a>` : ""}
                   </div>`
                : `<span class="italic text-xs" style="color: var(--text-muted);">${escapeHtml(t("noLink"))}</span>`
            }
        </div>

        ${notesText ? `
        <div class="p-3.5 rounded border" style="background: var(--bg-subtle); border-color: var(--border-main);">
            <h4 class="mono-font font-bold text-xs mb-1.5" style="color: var(--text-heading);">${escapeHtml(t("dossierNotes"))}</h4>
            <p class="mono-font text-xs whitespace-pre-line" style="color: var(--text-main);">${escapeHtml(notesText)}</p>
        </div>
        ` : ""}
    `;

    const modal = document.getElementById("dossierModal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");

    if (pushHash) {
        history.pushState(null, "", `#/${p.id}`);
    }
    const closeBtn = document.getElementById("dossierCloseBtn");
    if (closeBtn) closeBtn.focus({ preventScroll: true });
}

/* Modal açıkken Tab odağını diyalog içinde tutar (ekran klavyesi kullanıcıları için). */
function trapModalTab(e) {
    const modal = document.getElementById("dossierModal");
    if (!modal || modal.classList.contains("hidden")) return;
    const focusable = Array.from(modal.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter(el => el.offsetParent !== null || el === document.activeElement);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
    }
}

function closeDossierModal(pushHash = true) {
    const modal = document.getElementById("dossierModal");
    if (modal.classList.contains("hidden")) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    currentModalProject = null;
    if (pushHash && location.hash) {
        history.pushState(null, "", location.pathname + location.search);
    }
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus({ preventScroll: true });
    }
}

function openProjectFromHash() {
    const match = location.hash.match(/^#\/(.+)$/);
    if (match && findProject(match[1])) {
        openDossierModal(match[1], false);
    } else if (match) {
        closeDossierModal(false);
    }
}

/* ==================== EVENTS ==================== */
document.addEventListener("click", (e) => {
    const redacted = e.target.closest(".redacted");
    if (redacted) {
        redacted.classList.toggle("revealed");
        return;
    }
    if (e.target === document.getElementById("dossierModal")) {
        closeDossierModal();
        return;
    }
    const proj = e.target.closest("[data-project]");
    if (proj) {
        openDossierModal(proj.dataset.project);
        return;
    }
    const act = e.target.closest("[data-action]");
    if (!act) return;
    const action = act.dataset.action;
    if (action === "lang") setLanguage(act.dataset.lang);
    else if (action === "cat") filterByCategory(act.dataset.cat);
    else if (action === "cls") filterByClass(act.dataset.cls);
    else if (action === "home") resetFiltersAndHome();
    else if (action === "reset-filters") {
        const searchInput = document.getElementById("searchInput");
        if (searchInput) searchInput.value = "";
        filterByClass("All");
        filterByCategory("All");
    }
    else if (action === "menu") toggleMobileSidebar();
    else if (action === "close-dossier") closeDossierModal();
    else if (action === "support") { e.preventDefault(); showToast(t("supportSoon")); }
    else if (action === "scroll-top") {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    }
});

const KONAMI_SEQUENCE = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
let konamiBuffer = [];

document.addEventListener("keydown", (e) => {
    const konamiKey = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    konamiBuffer.push(konamiKey);
    if (konamiBuffer.length > KONAMI_SEQUENCE.length) konamiBuffer = konamiBuffer.slice(-KONAMI_SEQUENCE.length);
    if (konamiBuffer.join(",") === KONAMI_SEQUENCE.join(",")) {
        konamiBuffer = [];
        openDossierModal(SECRET_PROJECT.id);
        showToast(t("secretFound"));
    }
    if ((e.key === "Enter" || e.key === " ") && e.target.closest && e.target.closest('[data-project][tabindex="0"]')) {
        e.preventDefault();
        openDossierModal(e.target.closest('[data-project]').dataset.project);
    }
    if (e.key === "Tab") trapModalTab(e);
    if (e.key === "Escape") closeDossierModal();
    if (e.key === "Enter" && e.target.classList && e.target.classList.contains("redacted")) {
        e.target.classList.toggle("revealed");
    }
});

window.addEventListener("hashchange", openProjectFromHash);

/* 09 Tek Çizgi Tilki girişi: kontur çizilir, dolgu+gözler belirir, kuyruklar
   salınıp sonda tamamen yok olur; ekran temiz açılır (her yüklemede rastgele
   varyant seçilir; azaltılmış hareket tercihinde hiç gösterilmez, dekoratif). */
function startFoxEntry() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const overlay = document.createElement("div");
    overlay.className = "fox-entry";
    // İki giriş varyantı: klasik üçgen gözler (%66), badem/blink (%34)
    const roll = Math.random();
    overlay.dataset.variant = roll < 0.66 ? "classic" : "almond";
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML = `
        <svg class="fox-svg" viewBox="-30 -30 260 210" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
                <linearGradient id="foxGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#ffffff"/>
                    <stop offset="1" stop-color="#8f8f8f"/>
                </linearGradient>
                <linearGradient id="foxFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#ffffff"/>
                    <stop offset="1" stop-color="#b4b4b4"/>
                </linearGradient>
            </defs>
            <g class="tails">
                <path class="tailArc" style="--sw:-2.5deg; --op:.38; transform-origin:66px 126px" d="M66 126 C 38 124, 8 112, -18 96 C 6 124, 36 140, 72 136 Z"/>
                <path class="tailArc" style="--sw:2deg; --op:.45; transform-origin:58px 104px" d="M58 104 C 34 94, 10 78, -6 58 C 18 78, 40 96, 66 104 Z"/>
                <path class="tailArc" style="--sw:-2deg; --op:.5; transform-origin:64px 86px" d="M64 86 C 44 66, 26 42, 14 18 C 36 42, 54 66, 72 84 Z"/>
                <path class="tailArc" style="--sw:2.5deg; --op:.54; transform-origin:78px 110px" d="M78 110 C 66 78, 60 44, 56 2 C 72 38, 82 72, 88 104 Z"/>
                <path class="tailArc" style="--sw:-2deg; --op:.56; transform-origin:100px 132px" d="M100 134 C 86 98, 84 48, 100 8 C 116 48, 114 98, 100 134 Z"/>
                <path class="tailArc" style="--sw:2deg; --op:.54; transform-origin:122px 110px" d="M122 110 C 134 78, 140 44, 144 2 C 128 38, 118 72, 112 104 Z"/>
                <path class="tailArc" style="--sw:-2.5deg; --op:.5; transform-origin:136px 86px" d="M136 86 C 156 66, 174 42, 186 18 C 164 42, 146 66, 128 84 Z"/>
                <path class="tailArc" style="--sw:2deg; --op:.45; transform-origin:142px 104px" d="M142 104 C 166 94, 190 78, 206 58 C 182 78, 160 96, 134 104 Z"/>
                <path class="tailArc" style="--sw:-2deg; --op:.38; transform-origin:134px 126px" d="M134 126 C 162 124, 192 112, 218 96 C 194 124, 164 140, 128 136 Z"/>
            </g>
            <path class="fillp" d="M42 14 L74 42 L100 50 L126 42 L158 14 L150 74 L160 92 L146 104 L100 150 L54 104 L40 92 L50 74 Z"/>
            <path class="fox-outline" pathLength="100" d="M42 14 L74 42 L100 50 L126 42 L158 14 L150 74 L160 92 L146 104 L100 150 L54 104 L40 92 L50 74 Z"/>
            <path class="detail" pathLength="100" d="M58 30 L78 52"/>
            <path class="detail" pathLength="100" d="M142 30 L122 52"/>
            <polygon class="triEye triL" points="70,94 92,99 76,108"/>
            <polygon class="triEye triR" points="130,94 108,99 124,108"/>
            <path class="slit" pathLength="100" d="M70 101 L96 101"/>
            <path class="slit" pathLength="100" d="M104 101 L130 101"/>
            <path class="eyeMain eyeL" d="M68 100 Q82 90 97 100 Q82 109 68 100 Z"/>
            <path class="eyeMain eyeR" d="M103 100 Q118 90 132 100 Q118 109 103 100 Z"/>
            <polygon class="noseFade" points="93,126 107,126 100,138"/>
        </svg>`;
    document.body.appendChild(overlay);

    // Animasyon sürerken arka plan kaydırılamasın (kaydırma çubuğu kaymasın diye
    // genişliği padding ile telafi edilir; bitince her şey geri alınır).
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.setProperty("--fox-scrollbar", scrollbarWidth + "px");
    document.documentElement.classList.add("fox-entry-active");

    // Tıklama/Esc ile giriş atlanabilir; kuyruklar zaten sonda yok oluyor.
    let entryDone = false;
    const finishEntry = (fromPointer = false) => {
        if (entryDone) return;
        entryDone = true;
        document.documentElement.classList.remove("fox-entry-active");
        document.removeEventListener("keydown", skipEntryKey, true);
        overlay.classList.add("done");
        // Atlama dokunuşunun ardından gelen click arkadaki karta ulaşmasın:
        // solma süresince overlay tıklamayı emer, sonra kaldırılır.
        if (fromPointer) overlay.style.pointerEvents = "auto";
        setTimeout(() => overlay.remove(), 350);
    };
    overlay.addEventListener("pointerdown", () => finishEntry(true));
    const skipEntryKey = (e) => {
        if (e.key === "Escape") finishEntry();
    };
    document.addEventListener("keydown", skipEntryKey, true);

    // Animasyon ilk kareden itibaren başlasın diye çift rAF ile başlat;
    // kapanış zamanlaması da bu başlangıçtan sayılır (yarıda kesilme olmasın).
    requestAnimationFrame(() => requestAnimationFrame(() => {
        overlay.classList.add("play");
        const safety = setTimeout(finishEntry, 7000);
        setTimeout(() => {
            clearTimeout(safety);
            finishEntry();
        }, 4550);
    }));
}
startFoxEntry();

/* ==================== INITIALIZE ==================== */
window.addEventListener("load", async () => {
    await loadProjects();
    hideEmptyFilters();

    let savedLang = "en";
    try {
        // URL parameter wins over the stored preference (e.g. ?lang=tr shared links)
        const urlLang = new URLSearchParams(location.search).get("lang");
        savedLang = (urlLang === "tr" || urlLang === "en") ? urlLang : (localStorage.getItem(STORAGE_LANG) || "en");
    } catch (e) {}

    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);


    const searchInput = document.getElementById("searchInput");
    if (searchInput) searchInput.addEventListener("input", renderProjects);

    const scrollTopBtn = document.getElementById("scrollTopBtn");
    if (scrollTopBtn) {
        const updateScrollTopBtn = () => scrollTopBtn.classList.toggle("visible", window.scrollY > 400);
        window.addEventListener("scroll", updateScrollTopBtn, { passive: true });
        updateScrollTopBtn();
    }

    setLanguage(savedLang);
    filterByClass("All");
    filterByCategory("All");
    openProjectFromHash();

    if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("sw.js").catch(() => {});
    }
});
