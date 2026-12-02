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
   The shield mascot in the browser tab is "alive":
   - its eyes follow the mouse pointer around the page;
   - every few seconds it does something at random: blinks, double-blinks,
     looks around, winks, smiles (^ ^), looks surprised, tilts its head;
   - on another tab it falls asleep (closed eyes, "z z" floating up);
     coming back it wakes up surprised, blinks and smiles.

   How: browsers do not play animations inside a favicon, so every frame
   is a complete SVG built here by frame(), turned into a data: URL and
   set on <link rel="icon" type="image/svg+xml">. Frames are cached.
   favicon.svg stays the static version (same drawing, eyes open).

   Skipped when the visitor prefers reduced motion: the static favicon stays.
   ========================================================================== */

(function () {
    var link = document.querySelector('link[rel="icon"][type="image/svg+xml"]');
    if (!link) return;
    if (window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var EYE = '#7dffea', INK = '#0b1320';

    // One eye. mode: open | closed | happy | wide
    function eye(cx, mode, dx, dy) {
        var x = cx + dx, y = 30.5 + dy;
        if (mode === 'closed') {
            return '<path d="M' + (x - 4) + ' ' + (y + 0.5) + ' Q' + x + ' ' + (y + 3) + ' ' +
                (x + 4) + ' ' + (y + 0.5) + '" fill="none" stroke="' + EYE +
                '" stroke-width="2.4" stroke-linecap="round"/>';
        }
        if (mode === 'happy') {
            return '<path d="M' + (x - 4) + ' ' + (y + 2) + ' Q' + x + ' ' + (y - 5) + ' ' +
                (x + 4) + ' ' + (y + 2) + '" fill="none" stroke="' + EYE +
                '" stroke-width="2.6" stroke-linecap="round"/>';
        }
        var rx = mode === 'wide' ? 4.6 : 4, ry = mode === 'wide' ? 5.6 : 4.6;
        return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry +
            '" fill="' + EYE + '"/><circle cx="' + (x + 1.5) + '" cy="' + (y - 1.9) +
            '" r="' + (mode === 'wide' ? 1.8 : 1.4) + '" fill="#fff"/>';
    }

    // Floating "z" for the sleeping animation (n = how many are visible)
    function zzz(n) {
        var out = '', zs = [[47, 14, 7], [53, 6, 9]];
        for (var i = 0; i < n && i < zs.length; i++) {
            var x = zs[i][0], y = zs[i][1], s = zs[i][2];
            var d = 'M' + x + ' ' + y + ' h' + s + ' l-' + s + ' ' + s + ' h' + s;
            out += '<path d="' + d + '" fill="none" stroke="' + INK +
                '" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>' +
                '<path d="' + d + '" fill="none" stroke="#fff"' +
                ' stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>';
        }
        return out;
    }

    /* s = { l, r: eye modes; dx, dy: where the eyes look; tilt: degrees;
             mouth: smile | o; z: sleeping z count } */
    function frame(s) {
        var mouth = s.mouth === 'o'
            ? '<ellipse cx="32" cy="48" rx="2.6" ry="3" fill="' + INK + '"/>'
            : '<path d="M27 46 Q32 51.5 37 46" fill="none" stroke="' + INK +
              '" stroke-width="2.8" stroke-linecap="round"/>';
        var t = s.tilt || 0;
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
            '<defs><linearGradient id="b" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0" stop-color="#4ff5dc"/><stop offset="1" stop-color="#17a9c4"/>' +
            '</linearGradient></defs>' +
            '<g transform="rotate(' + t + ' 32 34)' + (t ? ' translate(32 34) scale(.93) translate(-32 -34)' : '') + '">' +
            '<path d="M32 3.5 L57 11.5 V29 C57 45.5 46.5 55.5 32 61 C17.5 55.5 7 45.5 7 29 V11.5 Z"' +
            ' fill="url(#b)" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
            '<path d="M13 15 L30 9.5" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/>' +
            '<rect x="14.5" y="21" width="35" height="19" rx="9.5" fill="' + INK + '"/>' +
            eye(24.5, s.l, s.dx, s.dy) + eye(39.5, s.r, s.dx, s.dy) +
            '<ellipse cx="16.5" cy="45" rx="3.4" ry="2.2" fill="#ff4f9a" fill-opacity="' + (s.l === 'happy' ? 1 : 0.85) + '"/>' +
            '<ellipse cx="47.5" cy="45" rx="3.4" ry="2.2" fill="#ff4f9a" fill-opacity="' + (s.l === 'happy' ? 1 : 0.85) + '"/>' +
            mouth + '</g>' + zzz(s.z || 0) + '</svg>';
    }

    var cache = {};
    var gaze = { dx: 0, dy: 0 };   // where the mouse is, as eye offset
    var busy = false;              // true while an action is playing

    function show(part) {
        var s = { l: 'open', r: 'open', dx: gaze.dx, dy: gaze.dy, tilt: 0, mouth: 'smile', z: 0 };
        for (var k in part) s[k] = part[k];
        var key = JSON.stringify(s);
        if (!cache[key]) cache[key] = 'data:image/svg+xml,' + encodeURIComponent(frame(s));
        if (link.href !== cache[key]) link.href = cache[key];
    }

    // Actions: lists of [frame, milliseconds]
    var C = { l: 'closed', r: 'closed' };
    var actions = [
        [3, [[C, 140]]],                                                   // blink
        [1, [[C, 110], [{}, 120], [C, 110]]],                              // double blink
        [2, [[{ dx: -3 }, 650], [{ dx: 3 }, 650], [{ dx: 0 }, 150]]],      // look around
        [1, [[{ dx: 0, dy: -2 }, 500], [{ dx: 0, dy: 2 }, 400]]],          // look up, then down
        [1, [[{ r: 'closed', tilt: 8 }, 380]]],                            // wink
        [2, [[{ l: 'happy', r: 'happy' }, 1000]]],                         // smile ^ ^
        [1, [[{ l: 'wide', r: 'wide', mouth: 'o' }, 700], [C, 120]]],      // surprised
        [1, [[{ tilt: -9 }, 600], [{ tilt: 9 }, 600]]]                     // head tilt
    ];
    var totalWeight = actions.reduce(function (n, a) { return n + a[0]; }, 0);

    var timer = null, run = 0;

    function play(steps, then) {
        var id = ++run, i = 0;
        busy = true;
        (function next() {
            if (id !== run) return;            // cancelled by a newer play()
            if (i >= steps.length) { busy = false; show({}); then(); return; }
            show(steps[i][0]);
            timer = setTimeout(next, steps[i++][1]);
        })();
    }

    function idle() {
        clearTimeout(timer);
        timer = setTimeout(function () {
            var r = Math.random() * totalWeight, a = 0;
            while ((r -= actions[a][0]) > 0) a++;
            play(actions[a][1], idle);
        }, 1500 + Math.random() * 3000);
    }

    // Asleep: z count cycles 0 -> 1 -> 2 (background tabs tick about 1/s)
    function sleep() {
        var n = 0, id = ++run;
        busy = true;
        clearTimeout(timer);
        (function tick() {
            if (id !== run) return;
            show({ l: 'closed', r: 'closed', dx: 0, dy: 1, z: n });
            n = (n + 1) % 3;
            timer = setTimeout(tick, 1000);
        })();
    }

    document.addEventListener('visibilitychange', function () {
        clearTimeout(timer);
        if (document.hidden) { sleep(); return; }
        // Wake up: surprised, blink, smile
        play([[{ l: 'wide', r: 'wide', mouth: 'o', dx: 0, dy: 0 }, 500], [C, 120],
              [{}, 150], [C, 120], [{ l: 'happy', r: 'happy' }, 900]], idle);
    });

    // Eyes follow the mouse (only when no action is playing)
    var pending = false;
    document.addEventListener('mousemove', function (e) {
        gaze.dx = Math.round((e.clientX / window.innerWidth - 0.5) * 6);
        gaze.dy = Math.round((e.clientY / window.innerHeight - 0.5) * 4);
        if (busy || pending) return;
        pending = true;
        setTimeout(function () { pending = false; if (!busy) show({}); }, 80);
    });

    // Hello: a wink and a smile when the page opens
    play([[{}, 800], [{ r: 'closed', tilt: 8 }, 400], [{ l: 'happy', r: 'happy' }, 900]], idle);
})();
