let header_info = `
                <nav class="navbar navbar-expand-lg christmasHeader text-uppercase fixed-top" id="mainNav">
                        <div class="container">
                                <a class="navbar-brand js-scroll-trigger text-holly"
                                href="index.html#page-top">Not So Secret Santa!</a>
                                <button class="navbar-toggler navbar-toggler-right menu-toggle" type="button"
                                data-toggle="collapse" data-target="#navbarResponsive" aria-controls="navbarResponsive"
                                aria-expanded="false" aria-label="Menu">
                                <span class="menu-bar"></span>
                                <span class="menu-bar"></span>
                                <span class="menu-bar"></span>
                                </button>
                                <div class="collapse navbar-collapse" id="navbarResponsive">
                                <ul class="navbar-nav ml-auto">
                                        <li class="nav-item mx-0 mx-lg-1 text-holly">
                                        <a class="nav-link py-3 px-0 px-lg-3 rounded js-scroll-trigger"
                                                href="index.html#whoGot">Who Got Who?</a>
                                        </li>
                                        <li class="nav-item mx-0 mx-lg-1 text-holly">
                                        <a class="nav-link py-3 px-0 px-lg-3 rounded js-scroll-trigger"
                                                href="gallery.html">Gallery</a>
                                        </li>
                                        <li class="nav-item mx-0 mx-lg-1 text-holly">
                                        <a class="nav-link py-3 px-0 px-lg-3 rounded js-scroll-trigger"
                                                href="family_tree.html">Fam-Tree</a>
                                        </li>
                                        <li class="nav-item mx-0 mx-lg-1 text-holly hide-fam-tree">
                                        <a class="nav-link py-3 px-0 px-lg-3 rounded js-scroll-trigger"
                                                href="reshuffle.html">Reshuffle</a>
                                        </li>
                                        <li class="nav-item mx-0 mx-lg-1 text-holly">
                                        <a class="nav-link py-3 px-0 px-lg-3 rounded js-scroll-trigger"
                                                href="info.html">Info</a>
                                        </li>
                                        <li class="nav-item mx-0 mx-lg-1 text-holly menu-switches">
                                        <button type="button" class="snow-switch" role="switch" aria-checked="true" title="Snow">
                                                <span class="menu-switch-label">Snow</span>
                                                <span class="snow-switch-icon" aria-hidden="true">
                                                <svg viewBox="-12 -12 24 24">
                                                        <g class="snow-switch-flake">
                                                        <g><line x1="0" y1="-10" x2="0" y2="10"/><path d="M-3 -8 L0 -5.5 L3 -8 M-3 8 L0 5.5 L3 8"/></g>
                                                        <g transform="rotate(60)"><line x1="0" y1="-10" x2="0" y2="10"/><path d="M-3 -8 L0 -5.5 L3 -8 M-3 8 L0 5.5 L3 8"/></g>
                                                        <g transform="rotate(120)"><line x1="0" y1="-10" x2="0" y2="10"/><path d="M-3 -8 L0 -5.5 L3 -8 M-3 8 L0 5.5 L3 8"/></g>
                                                        </g>
                                                        <line class="snow-switch-slash" x1="-10" y1="10" x2="10" y2="-10"/>
                                                </svg>
                                                </span>
                                        </button>
                                        <button type="button" class="theme-switch" role="switch" aria-checked="false" title="Dark mode">
                                                <span class="menu-switch-label">Dark Mode</span>
                                                <span class="theme-switch-track" aria-hidden="true">
                                                <span class="theme-switch-knob">
                                                        <svg class="theme-icon-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>
                                                        <svg class="theme-icon-moon" viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>
                                                </span>
                                                </span>
                                        </button>
                                        </li>
                                </ul>
                                </div>
                        </div>
                </nav>
                `;

window.onload = function header_loader() {
        document.getElementById('header-container').innerHTML = header_info;

        // Light / dark mode switch (see js/theme.js)
        window.siteTheme.sync();
        document.querySelector('.theme-switch').addEventListener('click', function () {
                window.siteTheme.set(!window.siteTheme.isDark());
        });

        // Snow on / off switch (see js/snow.js)
        window.siteSnow.sync();
        document.querySelector('.snow-switch').addEventListener('click', function () {
                window.siteSnow.set(!window.siteSnow.isOn());
        });

        (function ($) {
                "use strict"; // Start of use strict

                // The one easing curve we use, so we don't need the whole jQuery Easing plugin
                $.easing.easeInOutExpo = function (x) {
                        if (x === 0 || x === 1) return x;
                        return x < 0.5
                                ? Math.pow(2, 20 * x - 10) / 2
                                : (2 - Math.pow(2, -20 * x + 10)) / 2;
                };

                // Smooth scrolling using jQuery easing
                $('a.js-scroll-trigger[href*="#"]:not([href="#"])').click(function () {
                        if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
                                var target = $(this.hash);
                                target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
                                if (target.length) {
                                        $('html, body').animate({
                                                scrollTop: (target.offset().top - 71)
                                        }, 1000, "easeInOutExpo");
                                        return false;
                                }
                        }
                });

                // Scroll to top button appear
                $(document).scroll(function () {
                        var scrollDistance = $(this).scrollTop();
                        if (scrollDistance > 100) {
                                $('.scroll-to-top').fadeIn();
                        } else {
                                $('.scroll-to-top').fadeOut();
                        }
                });

                // Closes responsive menu when a scroll trigger link is clicked
                $('.js-scroll-trigger').click(function () {
                        $('.navbar-collapse').collapse('hide');
                });

                // Activate scrollspy to add active class to navbar items on scroll
                $('body').scrollspy({
                        target: '#mainNav',
                        offset: 80
                });

                // Collapse Navbar
                var navbarCollapse = function () {
                        if ($("#mainNav").offset().top > 100) {
                                $("#mainNav").addClass("navbar-shrink");
                        } else {
                                $("#mainNav").removeClass("navbar-shrink");
                        }
                };
                // Collapse now if page is not at top
                navbarCollapse();
                // Collapse the navbar when page is scrolled
                $(window).scroll(navbarCollapse);

                // Floating label headings for the contact form
                $(function () {
                        $("body").on("input propertychange", ".floating-label-form-group", function (e) {
                                $(this).toggleClass("floating-label-form-group-with-value", !!$(e.target).val());
                        }).on("focus", ".floating-label-form-group", function () {
                                $(this).addClass("floating-label-form-group-with-focus");
                        }).on("blur", ".floating-label-form-group", function () {
                                $(this).removeClass("floating-label-form-group-with-focus");
                        });
                });

        })(jQuery); // End of use strict
}