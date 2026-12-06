// Light and dark mode.
// This runs in the <head> so the page is drawn in the right colors from the start
// (no white flash before going dark). It follows the device's own setting until
// someone flips the switch in the menu; after that their choice is remembered
// in a cookie (see js/settings.js).
(function () {
    const root = document.documentElement;
    const deviceDark = window.matchMedia("(prefers-color-scheme: dark)");

    // "dark", "light", or null if they've never flipped the switch
    let choice = window.siteSettings.get("theme");

    function apply(dark) {
        root.classList.toggle("theme-dark", dark);
        document.querySelectorAll(".theme-switch").forEach(button => {
            button.setAttribute("aria-checked", String(dark));
        });
    }

    apply(choice ? choice === "dark" : deviceDark.matches);

    // If they haven't picked one, follow the device when it switches (like at sunset)
    if (deviceDark.addEventListener) {
        deviceDark.addEventListener("change", event => {
            if (!choice) apply(event.matches);
        });
    }

    window.siteTheme = {
        isDark: () => root.classList.contains("theme-dark"),
        set(dark) {
            choice = dark ? "dark" : "light";
            window.siteSettings.set("theme", choice);
            apply(dark);
        },
        // Called by header.js once the menu (and its switch) is on the page
        sync: () => apply(root.classList.contains("theme-dark"))
    };
})();
