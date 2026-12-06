// Simple snowfall: six-armed snowflakes drift down the screen.
// The ❄ switch in the menu turns the snow (and the snow pile at the bottom of the page)
// on and off. The choice is remembered in a cookie (see js/settings.js).
(function () {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // On by default, unless the device asks for less motion or the visitor turned it off
    const saved = window.siteSettings.get("snow"); // "on", "off", or null
    let on = saved !== null ? saved === "on" : !reduceMotion;

    const canvas = document.createElement("canvas");
    canvas.className = "snow-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let dpr = 1;
    let sprites = [];
    let flakes = [];
    let frame = null;
    let lastTime = 0;

    /* ---------- Drawing one snowflake ---------- */

    // Draws a six-armed snowflake once onto its own small canvas, so the animation
    // only has to copy it around instead of redrawing every arm every frame.
    function makeSprite(radius) {
        const pad = 3;
        const size = Math.ceil((radius + pad) * 2 * dpr);
        const sprite = document.createElement("canvas");
        sprite.width = sprite.height = size;
        const c = sprite.getContext("2d");
        c.scale(dpr, dpr);
        c.translate(radius + pad, radius + pad);
        c.lineCap = "round";

        // A soft blue edge first, then white on top, so flakes show on light and dark backgrounds
        [["rgba(110, 150, 200, 0.55)", Math.max(2.5, radius / 3.5)], ["#fff", Math.max(1.2, radius / 7)]]
            .forEach(([color, lineWidth]) => {
                c.strokeStyle = color;
                c.lineWidth = lineWidth;
                for (let arm = 0; arm < 6; arm++) {
                    c.save();
                    c.rotate((Math.PI / 3) * arm);
                    c.beginPath();
                    c.moveTo(0, 0);
                    c.lineTo(0, -radius);
                    // two little branches on each arm
                    c.moveTo(0, -radius * 0.55);
                    c.lineTo(-radius * 0.3, -radius * 0.8);
                    c.moveTo(0, -radius * 0.55);
                    c.lineTo(radius * 0.3, -radius * 0.8);
                    c.stroke();
                    c.restore();
                }
            });

        return { canvas: sprite, size: size / dpr };
    }

    /* ---------- The falling flakes ---------- */

    function newFlake(startAnywhere) {
        const sprite = sprites[Math.floor(Math.random() * sprites.length)];
        const depth = sprite.size / sprites[sprites.length - 1].size; // bigger flakes are "closer" and faster
        return {
            sprite: sprite,
            x: Math.random() * width,
            y: startAnywhere ? Math.random() * height : -sprite.size,
            speed: 25 + depth * 45 + Math.random() * 15,  // pixels per second
            sway: 10 + Math.random() * 25,                  // how far it drifts side to side
            swaySpeed: 0.4 + Math.random() * 0.8,
            phase: Math.random() * Math.PI * 2,
            angle: Math.random() * Math.PI,
            spin: (Math.random() - 0.5) * 0.8,
            opacity: 0.6 + Math.random() * 0.4
        };
    }

    // About one flake per 14,000 square pixels: ~20 on a phone, up to 110 on a big screen
    function flakeCount() {
        return Math.min(110, Math.round((width * height) / 14000));
    }

    function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        sprites = [5, 7, 9, 12].map(makeSprite);
        flakes.forEach(f => f.sprite = sprites[Math.floor(Math.random() * sprites.length)]);

        const target = flakeCount();
        while (flakes.length < target) flakes.push(newFlake(true));
        flakes.length = target;
    }

    function draw(time) {
        // Seconds since the last frame (capped, so coming back to the tab doesn't jump)
        const dt = Math.min((time - lastTime) / 1000, 0.05) || 0;
        lastTime = time;

        ctx.clearRect(0, 0, width, height);
        flakes.forEach((f, i) => {
            f.y += f.speed * dt;
            f.phase += f.swaySpeed * dt;
            f.angle += f.spin * dt;
            const x = f.x + Math.sin(f.phase) * f.sway;

            if (f.y > height + f.sprite.size) {
                flakes[i] = newFlake(false);
                return;
            }

            const half = f.sprite.size / 2;
            ctx.save();
            ctx.globalAlpha = f.opacity;
            ctx.translate(x, f.y);
            ctx.rotate(f.angle);
            ctx.drawImage(f.sprite.canvas, -half, -half, f.sprite.size, f.sprite.size);
            ctx.restore();
        });

        frame = requestAnimationFrame(draw);
    }

    /* ---------- On / off ---------- */

    // The switch itself lives in the menu (js/header.js), next to the dark mode switch
    function apply() {
        root.classList.toggle("snow-off", !on);
        document.querySelectorAll(".snow-switch").forEach(button => {
            button.setAttribute("aria-checked", String(on));
        });

        if (on && frame === null) {
            lastTime = performance.now();
            frame = requestAnimationFrame(draw);
        } else if (!on && frame !== null) {
            cancelAnimationFrame(frame);
            frame = null;
            ctx.clearRect(0, 0, width, height);
        }
    }

    window.siteSnow = {
        isOn: () => on,
        set(value) {
            on = value;
            window.siteSettings.set("snow", on ? "on" : "off");
            apply();
        },
        // Called by header.js once the menu (and its switch) is on the page
        sync: apply
    };

    window.addEventListener("resize", resize);
    resize();
    apply();
})();
