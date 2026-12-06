// Remembers each visitor's choices (snow on/off, light/dark mode) in a cookie in their
// own browser, with a copy in localStorage as a backup. Nothing is sent anywhere:
// the site is plain files on GitHub Pages and never reads the cookie on a server.
window.siteSettings = (function () {
    const ONE_YEAR = 60 * 60 * 24 * 365; // seconds
    // Only this site's folder (e.g. /Secret_Santa/), not every site on the same github.io address
    const PATH = location.pathname.replace(/[^/]*$/, "") || "/";

    function readCookie(name) {
        const match = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
        return match ? decodeURIComponent(match[1]) : null;
    }

    function writeCookie(name, value) {
        document.cookie = name + "=" + encodeURIComponent(value) +
            "; max-age=" + ONE_YEAR +
            "; path=" + PATH +
            "; SameSite=Lax" +
            (location.protocol === "https:" ? "; Secure" : "");
    }

    return {
        get(name) {
            let value = null;
            try { value = readCookie(name); } catch (e) { }
            if (value === null) {
                // Older visits saved choices only in localStorage
                try { value = localStorage.getItem(name); } catch (e) { }
            }
            if (value !== null) {
                // Save it again so it lasts a year from their latest visit, not their first
                try { writeCookie(name, value); } catch (e) { }
            }
            return value;
        },

        set(name, value) {
            try { writeCookie(name, value); } catch (e) { }
            try { localStorage.setItem(name, value); } catch (e) { }
        }
    };
})();
