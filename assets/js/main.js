/* ==========================================================================
   Gabriel Piercecchi - personal website scripts
   --------------------------------------------------------------------------
   Loaded at the end of <body>, so all the page elements already exist
   when this code runs.

   Contents
     1. Footer year
     2. Active menu entry while scrolling
     3. Light / dark theme toggle
     4. Animated favicon (the shield mascot blinks)

   Note: the saved theme is applied by a tiny inline script in the <head>
   of index.html, BEFORE the page is drawn. Doing it here (at the end of
   the page) would show the dark page for a moment before switching.
   ========================================================================== */


/* 1. FOOTER YEAR
   --------------------------------------------------------------------------
   Writes the current year in the copyright line (<span id="year">),
   so it never has to be updated by hand.
   ========================================================================== */

document.getElementById('year').textContent =
    new Date().getFullYear();


/* 2. ACTIVE MENU ENTRY WHILE SCROLLING
   --------------------------------------------------------------------------
   Highlights in the sidebar the entry of the section currently on screen,
   by adding the "is-active" class (styled in style.css).
   ========================================================================== */

(function () {
    // Sidebar links and the sections they point to (href="#about" -> #about)
    var links = document.querySelectorAll('.w3-sidebar a.nav-item');
    var sections = Array.prototype.map.call(links, function (a) {
        return document.querySelector(a.getAttribute('href'));
    });

    function update() {
        // The current section is the last one whose top edge has passed
        // the upper 35% of the window
        var current = 0;
        sections.forEach(function (sec, i) {
            if (sec && sec.getBoundingClientRect().top <= window.innerHeight * 0.35) {
                current = i;
            }
        });

        // At the very bottom of the page the last section (Contact) may be
        // too short to reach that line: select it anyway
        if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
            current = sections.length - 1;
        }

        // Apply the class; aria-current tells screen readers which one is active
        links.forEach(function (a, i) {
            a.classList.toggle('is-active', i === current);
            if (i === current) a.setAttribute('aria-current', 'true');
            else a.removeAttribute('aria-current');
        });
    }

    // passive: true = the listener never blocks scrolling (smoother on mobile)
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();   // set the right entry immediately on page load
})();


/* 3. LIGHT / DARK THEME TOGGLE
   --------------------------------------------------------------------------
   The theme is stored as an attribute on <html>:
     - no attribute         -> dark theme (default)
     - data-theme="light"   -> light theme (overrides in style.css)
   The visitor's choice is saved in localStorage, so it is kept on the
   next visit.
   ========================================================================== */

(function () {
    var root = document.documentElement;                      // the <html> element
    var toggles = document.querySelectorAll('.theme-toggle'); // sidebar + mobile buttons

    // Updates the buttons to match the current theme.
    // The buttons always show the theme you can SWITCH TO:
    // in dark mode a sun + "LIGHT", in light mode a moon + "DARK".
    function render() {
        var light = root.getAttribute('data-theme') === 'light';

        toggles.forEach(function (btn) {
            // Text read by screen readers
            btn.setAttribute('aria-label',
                light ? 'Switch to dark theme' : 'Switch to light theme');

            // Swap the Font Awesome icon (fa-sun-o <-> fa-moon-o)
            var icon = btn.querySelector('i');
            icon.className = icon.className
                .replace(/fa-(sun|moon)-o/, light ? 'fa-moon-o' : 'fa-sun-o');

            // Only the sidebar button has a text label
            var label = btn.querySelector('.theme-label');
            if (label) label.textContent = light ? 'DARK' : 'LIGHT';
        });

        // Colour of the browser bar on mobile phones
        document.querySelector('meta[name="theme-color"]')
            .setAttribute('content', light ? '#f7f7f5' : '#000000');
    }

    // On click: switch theme, remember the choice, refresh the buttons
    toggles.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var light = root.getAttribute('data-theme') !== 'light';

            if (light) root.setAttribute('data-theme', 'light');
            else root.removeAttribute('data-theme');

            // localStorage can be blocked (e.g. some private modes):
            // in that case the theme still changes, it is just not saved
            try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (e) {}

            render();
        });
    });

    render();   // show the right icon/label on page load
})();


/* 4. ANIMATED FAVICON
   --------------------------------------------------------------------------
   The shield mascot in the browser tab blinks every few seconds, and
   closes its eyes ("sleeps") while the visitor is on another tab.

   How: favicon.svg is loaded once, then two variants are built by
   changing only the eyes (closed eyes = flat ellipses, no highlights).
   The <link rel="icon" type="image/svg+xml"> is pointed at one of the
   three versions as a data: URL.

   Skipped when the visitor prefers reduced motion, or when the SVG
   cannot be loaded (e.g. page opened as a local file): in both cases
   the normal static favicon stays.
   ========================================================================== */

(function () {
    var link = document.querySelector('link[rel="icon"][type="image/svg+xml"]');
    if (!link || !window.fetch) return;
    if (window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    function toUrl(svg) {
        return 'data:image/svg+xml,' + encodeURIComponent(svg);
    }

    fetch(link.href)
        .then(function (r) { return r.ok ? r.text() : Promise.reject(); })
        .then(function (svg) {
            // Closed eyes: flatten the eye ellipses and hide the white highlights
            var closed = svg
                .replace(/ry="4\.6"/g, 'ry="0.9"')
                .replace(/r="1\.4"/g, 'r="0"');

            var open = toUrl(svg);
            var shut = toUrl(closed);
            var timer = null;

            function blink() {
                link.href = shut;
                setTimeout(function () {
                    if (!document.hidden) link.href = open;
                }, 160);
                // Next blink after 2.5-6 s, so it does not look mechanical
                timer = setTimeout(blink, 2500 + Math.random() * 3500);
            }

            // Other tab: sleep with eyes closed. Back on the page: wake up.
            document.addEventListener('visibilitychange', function () {
                clearTimeout(timer);
                if (document.hidden) {
                    link.href = shut;
                } else {
                    link.href = open;
                    timer = setTimeout(blink, 1200);
                }
            });

            timer = setTimeout(blink, 2000);
        })
        .catch(function () { /* keep the static favicon */ });
})();
