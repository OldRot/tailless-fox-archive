/* TAILLESS FOX Archive — application script
   Data is loaded from projects.json; FALLBACK_PROJECTS is used if the request fails. */
const I18N = {
            en: {
                siteTitle: "TAILLESS FOX",
                siteSubtitle: "Software, Apps & Project Archive",
                menuBtn: "☰ Menu",
                themeDark: "Dark",
                themeLight: "Light",
                accentMono: "Mono",
                accentPurple: "Purple",
                skipLink: "Skip to main content",
                searchPlaceholder: "Search archive (TF-001, Pano...)",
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
                sideClassFilter: "Object Class",
                classAll: "All",
                sideOverview: "Archive Overview",
                statTotal: "Total Projects:",
                btnResetDefaults: "Reset Default Archive",
                btnResetConfirm: "Click again to confirm reset",
                mainHeading: "Software & Project Archive",
                mainSubCode: "ARCHIVE INDEX: TF-MAIN // STATUS: ACTIVE",
                noticeTitle: "NOTICE: TAILLESS FOX ARCHIVE ACCESS",
                noticeBody: "This archive lists the projects developed by Rot. Click any item to open its full dossier. Blackened [REDACTED] blocks can be clicked or hovered to reveal hidden notes.",
                showingPrefix: "Showing:",
                filesCount: "files",
                openFile: "Open File »",
                noResults: "[NO RECORDS FOUND] — No projects match your current filter or search query.",
                footerTitle: "TAILLESS FOX ARCHIVE",
                footerCopy: "Personal Software & Project Repository — Rot © 2026",
                btnCloseFile: "Close File",
                dossierItem: "Item #:",
                dossierClass: "Object Class:",
                dossierCategory: "Category:",
                dossierVersion: "Version:",
                dossierDesc: "Description:",
                dossierTech: "Tech Stack:",
                dossierLink: "Download / Repo Link:",
                dossierLinkBtn: "Open Project Link ↗",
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
                toastReset: "Archive restored to default projects."
            },
            tr: {
                siteTitle: "KUYRUKSUZ TİLKİ",
                siteSubtitle: "Yazılım, Uygulama ve Proje Arşivi",
                menuBtn: "☰ Menü",
                themeDark: "Koyu",
                themeLight: "Açık",
                accentMono: "Mono",
                accentPurple: "Mor",
                skipLink: "Ana içeriğe atla",
                searchPlaceholder: "Arşivde ara (TF-001, Pano...)",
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
                sideClassFilter: "Nesne Sınıfı",
                classAll: "Tümü",
                sideOverview: "Arşiv Özeti",
                statTotal: "Toplam Proje:",
                btnResetDefaults: "Varsayılan Arşivi Sıfırla",
                btnResetConfirm: "Sıfırlamak için tekrar tıklayın",
                mainHeading: "Yazılım ve Proje Arşivi",
                mainSubCode: "ARŞİV DİZİNİ: TF-ANA // DURUM: AKTİF",
                noticeTitle: "BİLGİ: KUYRUKSUZ TİLKİ ARŞİV ERİŞİMİ",
                noticeBody: "Bu arşiv, Rot tarafından geliştirilen projeleri listeler. Detaylı dosyayı açmak için herhangi bir kayda tıklayın. Siyah [REDACTED] sansür çubuklarına tıklayarak veya üzerine gelerek gizli metni görebilirsiniz.",
                showingPrefix: "Gösterilen:",
                filesCount: "kayıt",
                openFile: "Dosyayı Aç »",
                noResults: "[KAYIT BULUNAMADI] — Mevcut filtre veya arama kriterinize uygun proje yok.",
                footerTitle: "KUYRUKSUZ TİLKİ ARŞİVİ",
                footerCopy: "Kişisel Yazılım ve Proje Arşivi — Rot © 2026",
                btnCloseFile: "Dosyayı Kapat",
                dossierItem: "Öğe #:",
                dossierClass: "Nesne Sınıfı:",
                dossierCategory: "Kategori:",
                dossierVersion: "Sürüm:",
                dossierDesc: "Açıklama:",
                dossierTech: "Teknolojiler:",
                dossierLink: "İndirme / Repo Bağlantısı:",
                dossierLinkBtn: "Proje Bağlantısını Aç ↗",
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
                toastReset: "Arşiv varsayılan projelere sıfırlandı."
            }
        };

const FALLBACK_PROJECTS = [
            {
                id: "TF-001",
                image: "assets/projects/ikinci-his-cover.svg",
                objectClass: "Safe",
                category: "Web Apps",
                version: "v1.0.0",
                tech: ["Node.js", "JavaScript", "PWA"],
                title: {
                    en: "İkinci His — Two-Person Compatibility Test",
                    tr: "İkinci His — İki Kişilik Uyum Testi"
                },
                description: {
                    en: "İkinci His is a compatibility test designed for two participants, including couples and close friends. One participant creates a room and shares the six-digit code or invitation link; the other participant joins from a separate device, allowing the test to be completed side by side or from different cities. Answers are entered privately and remain stored on the server until both participants have finished. The results, compatibility percentage and a surprise letter are then revealed to both participants simultaneously.",
                    tr: "İkinci His, çiftler ve yakın arkadaşlar dahil olmak üzere iki katılımcı için tasarlanmış bir uyum testidir. Katılımcılardan biri oda oluşturur ve altı haneli kodu ya da davet bağlantısını paylaşır; diğer katılımcı kendi cihazından katılır. Böylece test yan yana veya farklı şehirlerden tamamlanabilir. Cevaplar gizli olarak girilir ve iki katılımcı da testi bitirene kadar sunucuda saklanır. Sonuçlar, uyum yüzdesi ve sürpriz bir mektup daha sonra her iki katılımcıya eş zamanlı olarak gösterilir."
                },
                url: "https://ikinci-his.onrender.com",
                notes: {
                    en: "Published on Render. Tests may contain 10, 16 or 20 questions selected from mixed, relationship and communication, daily life and future, or custom question sets. Rooms remain active for 24 hours. Results may be shared, copied or downloaded as a card.",
                    tr: "Render üzerinde yayınlanmaktadır. Testlerde karma, duygusal ve iletişim, günlük hayat ve gelecek veya özel soru paketlerinden 10, 16 ya da 20 soru kullanılabilir. Odalar 24 saat boyunca aktif kalır. Sonuçlar paylaşılabilir, kopyalanabilir veya kart olarak indirilebilir."
                }
            },
            {
                id: "TF-002",
                image: "assets/projects/pano-cover.svg",
                objectClass: "Safe",
                category: "Web Apps",
                version: "v1.0.0",
                tech: ["TypeScript", "Vite", "Express", "PWA"],
                title: {
                    en: "Pano — Personal Nutrition Tracking Application",
                    tr: "Pano — Kişisel Beslenme Takip Uygulaması"
                },
                description: {
                    en: "Pano is a mobile-first personal nutrition tracking application designed for Apple devices. Meals can be added by photograph or by text. When available, an artificial intelligence model estimates calories and macronutrients; otherwise, a local food catalogue and USDA FoodData Central are used. Macronutrients can also be entered manually. Daily goals are configured through ready-made templates or a Mifflin–St Jeor calculator. Remaining calories and macronutrients, meal history, a seven-day chart and daily water intake are tracked on a single dashboard. Photographs are not stored as files on the server, and the application contains no advertising or third-party tracking.",
                    tr: "Pano, Apple cihazları için tasarlanmış mobil öncelikli bir kişisel beslenme takip uygulamasıdır. Öğünler fotoğraf veya metin yoluyla eklenebilir. Kullanılabilir olduğunda yapay zekâ modeli kalori ve makro besinleri tahmin eder; aksi durumda yerel gıda kataloğu ve USDA FoodData Central kullanılır. Makro besinler manuel olarak da girilebilir. Günlük hedefler, hazır şablonlarla veya Mifflin–St Jeor hesaplayıcısıyla belirlenir. Kalan kalori ve makro besinler, öğün geçmişi, yedi günlük grafik ve günlük su tüketimi tek bir panelden takip edilir. Fotoğraflar sunucuda dosya olarak saklanmaz; uygulamada reklam veya üçüncü taraf izleme bulunmaz."
                },
                url: "https://nutrition-pwa.onrender.com",
                notes: {
                    en: "Published on Render. Users may sign in with e-mail or Google to synchronize their data across devices. The application includes a monthly calendar view, one-tap repetition of previous meals, record editing, and JSON backup (export and import).",
                    tr: "Render üzerinde yayınlanmaktadır. Kullanıcılar, verilerini cihazlar arasında senkronize etmek için e-posta veya Google ile giriş yapabilir. Uygulama; aylık takvim görünümü, önceki öğünlerin tek dokunuşla tekrarı, kayıt düzenleme ve JSON yedeği (dışa aktarma ve içe aktarma) işlevlerini içerir."
                }
            }
        ];

const STORAGE_LANG = "tailless_fox_lang_v2";
const STORAGE_THEME = "tailless_fox_theme_v1";
const STORAGE_ACCENT = "tailless_fox_accent_v1";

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
    const dark = !isDarkTheme();
    if (dark) {
        document.documentElement.setAttribute("data-theme", "dark");
    } else {
        document.documentElement.removeAttribute("data-theme");
    }
    try { localStorage.setItem(STORAGE_THEME, dark ? "dark" : "light"); } catch (e) {}
    updateThemeToggleBtn();
}

/* ==================== ACCENT THEME (MONO / PURPLE) ==================== */
function isPurpleAccent() {
    return document.documentElement.getAttribute("data-accent") === "purple";
}

function updateAccentToggleBtn() {
    const btn = document.getElementById("accentToggleBtn");
    if (!btn) return;
    const purple = isPurpleAccent();
    btn.textContent = purple ? `⚪ ${t("accentMono")}` : `🟣 ${t("accentPurple")}`;
    btn.setAttribute("aria-pressed", purple ? "true" : "false");
    btn.setAttribute("aria-label", purple ? t("accentMono") : t("accentPurple"));
}

function toggleAccent() {
    const purple = !isPurpleAccent();
    if (purple) {
        document.documentElement.setAttribute("data-accent", "purple");
    } else {
        document.documentElement.removeAttribute("data-accent");
    }
    try { localStorage.setItem(STORAGE_ACCENT, purple ? "purple" : "mono"); } catch (e) {}
    updateAccentToggleBtn();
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

    const skip = document.getElementById("skipLink");
    if (skip) skip.textContent = t("skipLink");

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (I18N[lang][key]) {
            el.textContent = I18N[lang][key];
        }
    });

    updateThemeToggleBtn();
    updateAccentToggleBtn();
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
function getClassBadge(objClass) {
    switch (objClass) {
        case "Safe": return "badge-safe";
        case "Euclid": return "badge-euclid";
        case "Keter": return "badge-keter";
        default: return "badge-safe";
    }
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

function updateOverviewStats() {
    document.getElementById("statTotal").textContent = projects.length;
    document.getElementById("statSafe").textContent = projects.filter(p => p.objectClass === "Safe").length;
    document.getElementById("statEuclid").textContent = projects.filter(p => p.objectClass === "Euclid").length;
    document.getElementById("statKeter").textContent = projects.filter(p => p.objectClass === "Keter").length;
}

function hideEmptyFilters() {
    document.querySelectorAll('[data-action="cat"]').forEach(btn => {
        const cat = btn.dataset.cat;
        if (cat && cat !== "All" && !projects.some(p => p.category === cat)) btn.style.display = "none";
    });
    document.querySelectorAll('[data-action="cls"]').forEach(btn => {
        const cls = btn.dataset.cls;
        if (cls && cls !== "All" && !projects.some(p => p.objectClass === cls)) btn.style.display = "none";
    });
}

function parseRedactedText(rawText) {
    const escaped = escapeHtml(rawText);
    return escaped.replace(/\[REDACTED:\s*([^\]]+)\]/gi, (_, hidden) => {
        return `<span class="redacted" tabindex="0" title="Click or hover to reveal">${hidden}</span>`;
    });
}

function renderProjects() {
    updateOverviewStats();

    const listEl = document.getElementById("projectList");
    const searchInput = document.getElementById("searchInput");
    const searchVal = searchInput ? searchInput.value.trim().toLowerCase() : "";

    const filtered = projects.filter(p => {
        const matchCat = activeCategory === "All" || p.category === activeCategory;
        const matchClass = activeClass === "All" || p.objectClass === activeClass;
        const titleStr = getLocalized(p.title).toLowerCase();
        const descStr = getLocalized(p.description).toLowerCase();
        const matchSearch = !searchVal ||
            p.id.toLowerCase().includes(searchVal) ||
            titleStr.includes(searchVal) ||
            descStr.includes(searchVal) ||
            (p.tech || []).join(" ").toLowerCase().includes(searchVal);
        return matchCat && matchClass && matchSearch;
    });

    document.getElementById("activeFilterLabel").textContent =
        `${t("showingPrefix")} ${getCategoryLabel(activeCategory)}` + (activeClass !== "All" ? ` / ${activeClass}` : "");
    document.getElementById("projectCountLabel").textContent = `${filtered.length} ${t("filesCount")}`;

    if (filtered.length === 0) {
        listEl.innerHTML = `
            <div class="border border-dashed rounded p-6 text-center mono-font text-xs" style="border-color: var(--border-main); color: var(--text-muted);">
                ${escapeHtml(t("noResults"))}
            </div>
        `;
        return;
    }

    listEl.innerHTML = filtered.map(p => {
        const descRaw = getLocalized(p.description);
        const descPreview = descRaw.length > 165 ? descRaw.slice(0, 165) + "..." : descRaw;
        const titleText = getLocalized(p.title);

        return `
        <article class="scp-card rounded p-4">
            ${p.image ? `<img class="project-thumb mb-3" src="${escapeHtml(p.image)}" alt="${escapeHtml(titleText)}" loading="lazy" data-project="${escapeHtml(p.id)}">` : ""}
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div class="flex items-center gap-2 flex-wrap">
                    <span class="mono-font font-bold text-xs px-2 py-0.5 rounded border" style="background: var(--accent-light); color: var(--text-heading); border-color: var(--border-main);">
                        ${escapeHtml(p.id)}
                    </span>
                    <h3 data-project="${escapeHtml(p.id)}" class="font-bold text-sm sm:text-base cursor-pointer hover:underline" style="color: var(--text-heading);">
                        ${escapeHtml(titleText)}
                    </h3>
                    <span class="mono-font text-[11px]" style="color: var(--text-muted);">${escapeHtml(p.version)}</span>
                </div>
                <div class="flex items-center gap-1.5">
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded uppercase ${getClassBadge(p.objectClass)}">
                        ${escapeHtml(p.objectClass)}
                    </span>
                    <span class="text-[10px] px-2 py-0.5 rounded border" style="background: var(--bg-subtle); border-color: var(--border-main); color: var(--text-muted);">
                        ${escapeHtml(getCategoryLabel(p.category))}
                    </span>
                </div>
            </div>

            <p class="text-xs mb-3 leading-relaxed" style="color: var(--text-muted);">
                ${parseRedactedText(descPreview)}
            </p>

            <div class="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t" style="border-color: var(--border-main);">
                <div class="flex flex-wrap gap-1">
                    ${(p.tech || []).map(tk => `<span class="mono-font text-[10px] px-1.5 py-0.5 rounded border" style="background: var(--bg-subtle); border-color: var(--border-main);">${escapeHtml(tk)}</span>`).join("")}
                </div>
                <button data-project="${escapeHtml(p.id)}" class="text-xs scp-link font-bold">
                    ${escapeHtml(t("openFile"))}
                </button>
            </div>
        </article>
        `;
    }).join("");
}

function filterByCategory(cat) {
    activeCategory = cat;
    document.querySelectorAll(".cat-btn").forEach(btn => {
        if (btn.dataset.cat === cat) {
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
    document.querySelectorAll(".cls-btn").forEach(btn => {
        if (btn.dataset.cls === cls) {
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

/* ==================== PROJECT FILE MODAL ==================== */
function openDossierModal(projectId, pushHash = true) {
    const p = projects.find(item => item.id === projectId);
    if (!p) return;

    currentModalProject = p;

    const wasHidden = document.getElementById("dossierModal").classList.contains("hidden");
    if (wasHidden) lastFocusedElement = document.activeElement;

    document.getElementById("modalCode").textContent = p.id;
    document.getElementById("modalTitle").textContent = getLocalized(p.title);

    const notesText = getLocalized(p.notes);
    const bodyEl = document.getElementById("dossierBody");

    bodyEl.innerHTML = `
        ${p.image ? `<img class="modal-project-image" src="${escapeHtml(p.image)}" alt="${escapeHtml(getLocalized(p.title))}">` : ""}
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-3.5 rounded border" style="background: var(--bg-subtle); border-color: var(--border-main);">
            <div><strong>${escapeHtml(t("dossierItem"))}</strong> <span class="mono-font font-bold" style="color: var(--text-heading);">${escapeHtml(p.id)}</span></div>
            <div>
                <strong>${escapeHtml(t("dossierClass"))}</strong>
                <span class="text-[11px] font-bold px-2 py-0.5 rounded uppercase ${getClassBadge(p.objectClass)}">${escapeHtml(p.objectClass)}</span>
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
            ${p.url
                ? `<a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer" class="inline-block px-3.5 py-1.5 text-white font-bold rounded text-xs" style="background: var(--accent);">${escapeHtml(t("dossierLinkBtn"))}</a>`
                : `<span class="italic text-xs" style="color: var(--text-muted);">${escapeHtml(t("noLink"))}</span>`
            }
        </div>

        ${notesText ? `
        <div class="p-3.5 rounded border" style="background: var(--bg-subtle); border-color: var(--border-main); border-left: 4px solid var(--accent);">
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
    if (match && projects.some(p => p.id === match[1])) {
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
    else if (action === "menu") toggleMobileSidebar();
    else if (action === "close-dossier") closeDossierModal();
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDossierModal();
    if (e.key === "Enter" && e.target.classList && e.target.classList.contains("redacted")) {
        e.target.classList.toggle("revealed");
    }
});

window.addEventListener("hashchange", openProjectFromHash);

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

    const accentBtn = document.getElementById("accentToggleBtn");
    if (accentBtn) accentBtn.addEventListener("click", toggleAccent);

    const searchInput = document.getElementById("searchInput");
    if (searchInput) searchInput.addEventListener("input", renderProjects);

    setLanguage(savedLang);
    filterByClass("All");
    filterByCategory("All");
    openProjectFromHash();

    if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("sw.js").catch(() => {});
    }
});
