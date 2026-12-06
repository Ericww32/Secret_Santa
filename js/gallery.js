// Gallery: shows every photo in assets/img/fam_pics/ on its own.
//
// To add a photo, drop it in assets/img/fam_pics/ and push. That's it.
// GitHub Pages can't list what's in a folder, so this asks GitHub (where the code lives)
// for the files in that folder, then loops through them to build the collage.
//
// Optional, to keep the page fast: put smaller copies with the same name, as .jpg, in
//   fam_pics/web/     about 1600px, shown when a photo is opened
//   fam_pics/thumbs/  about 800px, shown in the collage
// When those aren't there, the photo itself is used.
//
// Newest photos come first, going by file name (IMG_2939 before IMG_8 before IMG_1).
(function ($) {
    const REPO = "Ericww32/Secret_Santa";
    const BRANCH = "main";
    const FOLDER = "assets/img/fam_pics";
    const IMAGE = /\.(jpe?g|png|gif|webp|avif)$/i;
    const CACHE_KEY = "galleryPhotos";

    const collage = document.querySelector(".collage");
    const status = document.querySelector(".gallery-status");
    const modal = $("#photoModal");
    const modalEl = document.getElementById("photoModal");
    const viewerImg = document.getElementById("photoModalImg");
    let shown = ""; // the list on screen now, so we only redraw when it changes

    /* ---------- Finding the photos ---------- */

    // Asks GitHub for every file in the repo (one request) and keeps the ones in the photo folders
    async function findPhotos() {
        const response = await fetch(
            `https://api.github.com/repos/${REPO}/git/trees/${BRANCH}?recursive=1`,
            { headers: { Accept: "application/vnd.github+json" } }
        );
        if (!response.ok) throw new Error("GitHub answered " + response.status);
        const files = (await response.json()).tree
            .filter(item => item.type === "blob")
            .map(item => item.path);

        // File names directly inside a folder (not in folders below it)
        const namesIn = sub => {
            const prefix = FOLDER + "/" + sub;
            return files
                .filter(path => path.startsWith(prefix) && !path.slice(prefix.length).includes("/"))
                .map(path => path.slice(prefix.length))
                .filter(name => IMAGE.test(name));
        };
        const baseName = name => name.replace(/\.[^.]+$/, "");

        const originals = namesIn("");
        const web = namesIn("web/");
        const thumbs = namesIn("thumbs/");
        const findIn = (list, base) => list.find(name => baseName(name) === base);

        // Every photo once, whether it's only the original, only a web copy, or both
        const bases = [...new Set([...originals, ...web].map(baseName))];
        bases.sort((a, b) => b.localeCompare(a, undefined, { numeric: true, sensitivity: "base" }));

        return bases.map(base => {
            const original = findIn(originals, base);
            const full = findIn(web, base) ? "web/" + findIn(web, base) : original;
            const thumb = findIn(thumbs, base) ? "thumbs/" + findIn(thumbs, base) : full;
            return { full, thumb };
        });
    }

    function photoUrl(path) {
        return "./" + FOLDER + "/" + path.split("/").map(encodeURIComponent).join("/");
    }

    /* ---------- Building the collage ---------- */

    function render(photos) {
        const key = JSON.stringify(photos);
        if (key === shown) return;
        shown = key;

        collage.innerHTML = "";
        photos.forEach(photo => {
            const link = document.createElement("a");
            link.className = "collage-item";
            link.href = photoUrl(photo.full);

            const img = document.createElement("img");
            img.alt = "Family photo";
            img.loading = "lazy";
            img.decoding = "async";
            img.addEventListener("load", () => link.classList.add("is-loaded"));
            img.addEventListener("error", () => link.remove()); // e.g. listed but not published yet
            img.src = photoUrl(photo.thumb);

            link.appendChild(img);
            collage.appendChild(link);
        });

        status.hidden = photos.length > 0;
        if (!photos.length) status.textContent = "No photos yet.";
    }

    function readCache() {
        try { return JSON.parse(localStorage.getItem(CACHE_KEY)); } catch (e) { return null; }
    }

    function saveCache(photos) {
        try { localStorage.setItem(CACHE_KEY, JSON.stringify(photos)); } catch (e) { }
    }

    // Show the list from last visit straight away (if there is one), then check GitHub for changes
    const cached = readCache();
    if (cached) render(cached);

    findPhotos()
        .then(photos => {
            saveCache(photos);
            // Don't swap the photos out from under someone who's looking at one
            if (!modalEl.classList.contains("show")) render(photos);
        })
        .catch(() => {
            if (!cached) {
                status.hidden = false;
                status.textContent = "The photos couldn't load right now. Try again in a little while.";
            }
        });

    /* ---------- Photo viewer ---------- */

    const items = () => [...collage.querySelectorAll(".collage-item")];
    let current = 0;

    function show(index) {
        const list = items();
        if (!list.length) return;
        current = (index + list.length) % list.length;
        const item = list[current];
        const thumb = item.querySelector("img");

        // Show the small photo straight away, then swap in the full-size one once it loads
        viewerImg.src = thumb.currentSrc || thumb.src;
        viewerImg.alt = thumb.alt;

        const full = new Image();
        full.onload = () => {
            if (items()[current] === item) viewerImg.src = full.src;
        };
        full.src = item.href;
    }

    collage.addEventListener("click", event => {
        const item = event.target.closest(".collage-item");
        if (!item) return;
        event.preventDefault();
        show(items().indexOf(item));
        modal.modal("show");
    });

    document.querySelector(".photo-prev").addEventListener("click", () => show(current - 1));
    document.querySelector(".photo-next").addEventListener("click", () => show(current + 1));

    // Tapping anywhere around the photo closes the viewer
    modalEl.addEventListener("click", event => {
        if (!event.target.closest("img, .photo-button")) modal.modal("hide");
    });

    document.addEventListener("keydown", event => {
        if (!modalEl.classList.contains("show")) return;
        if (event.key === "ArrowLeft") show(current - 1);
        if (event.key === "ArrowRight") show(current + 1);
    });

    // Swipe left or right on phones
    let startX = null;
    modalEl.addEventListener("touchstart", event => {
        startX = event.touches[0].clientX;
    }, { passive: true });
    modalEl.addEventListener("touchend", event => {
        if (startX === null) return;
        const distance = event.changedTouches[0].clientX - startX;
        if (Math.abs(distance) > 50) show(current + (distance < 0 ? 1 : -1));
        startX = null;
    });
})(jQuery);
