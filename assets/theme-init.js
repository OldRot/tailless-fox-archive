try {
            var savedTheme = localStorage.getItem("tailless_fox_theme_v1");
            if (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches) savedTheme = "dark";
            if (savedTheme === "dark") document.documentElement.setAttribute("data-theme", "dark");
        } catch (e) {}
