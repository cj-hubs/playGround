/* Shared by every page: theme, WhatsApp links, small helpers */
(function () {
    var cfg = window.JKM_CONFIG || {};
    var root = document.documentElement;

    /* ---------- Theme (light by default, remembers the visitor's choice) ---------- */
    var btn = document.getElementById('themeToggle');

    function applyTheme(theme) {
        root.setAttribute('data-theme', theme);
        if (btn) {
            btn.textContent = theme === 'dark' ? '☀' : '☾';
            btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
        }
    }

    var saved = null;
    try { saved = localStorage.getItem('jkm-theme'); } catch (e) {}
    applyTheme(saved === 'dark' ? 'dark' : 'light');

    if (btn) {
        btn.addEventListener('click', function () {
            var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            try { localStorage.setItem('jkm-theme', next); } catch (e) {}
        });
    }

    /* ---------- WhatsApp ---------- */
    function number() { return String(cfg.whatsappNumber || '').replace(/\D/g, ''); }
    function ready() { return number().length >= 10; }
    function url(text) { return 'https://wa.me/' + number() + '?text=' + encodeURIComponent(text); }

    window.JKM = { waReady: ready, waUrl: url };

    var defaultText = 'Hello JKM Tours & Travels, I would like to make a booking enquiry.';

    document.querySelectorAll('[data-wa]').forEach(function (link) {
        if (ready()) {
            link.href = url(link.getAttribute('data-wa-text') || defaultText);
            link.target = '_blank';
            link.rel = 'noopener';
        } else {
            link.href = link.getAttribute('data-fallback') || '#booking';
        }
    });

    var details = document.getElementById('contactDetails');
    if (details && (ready() || cfg.phoneDisplay)) {
        var html = '';
        if (cfg.phoneDisplay) {
            html += '<a href="tel:+' + number() + '">Call ' + cfg.phoneDisplay + '</a>';
        }
        if (ready()) {
            html += '<a href="' + url(defaultText) + '" target="_blank" rel="noopener">WhatsApp us</a>';
        }
        details.innerHTML = html;
        details.hidden = false;
        var soon = document.getElementById('contactSoon');
        if (soon) soon.hidden = true;
    }

    /* ---------- Keyboard access for clickable category cards ---------- */
    document.querySelectorAll('.car-card[onclick]').forEach(function (card) {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'link');
        card.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); }
        });
    });

    /* ---------- Footer year ---------- */
    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
})();
