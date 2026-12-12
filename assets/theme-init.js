try {
            var savedTheme = localStorage.getItem("tailless_fox_theme_v1");
            if (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches) savedTheme = "dark";
            if (savedTheme === "dark") document.documentElement.setAttribute("data-theme", "dark");
            var savedAccent = localStorage.getItem("tailless_fox_accent_v1");
            if (savedAccent === "purple") document.documentElement.setAttribute("data-accent", "purple");
        } catch (e) {}
