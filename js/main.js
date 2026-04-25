document.addEventListener('DOMContentLoaded', function () {
    // Mobile menu toggle
    var toggle = document.getElementById('menu-toggle');
    var nav = document.getElementById('main-nav');
    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            nav.classList.toggle('open');
            var expanded = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', !expanded);
        });
    }

    // Stat counter animation
    var stats = document.querySelectorAll('.stat-num');
    if (stats.length > 0) {
        var observer = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    var el = entry.target;
                    var end = parseInt(el.getAttribute('data-count'));
                    var start = 0;
                    var duration = 1800;
                    var startTime = null;
                    function step(ts) {
                        if (!startTime) startTime = ts;
                        var progress = Math.min((ts - startTime) / duration, 1);
                        el.textContent = Math.floor(progress * (end - start) + start);
                        if (progress < 1) requestAnimationFrame(step);
                    }
                    requestAnimationFrame(step);
                    obs.unobserve(el);
                }
            });
        }, { threshold: 0.5 });
        stats.forEach(function (s) { observer.observe(s); });
    }

    // FAQ accordion
    var faqBtns = document.querySelectorAll('.faq-q');
    faqBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var wasOpen = btn.getAttribute('aria-expanded') === 'true';
            faqBtns.forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
            if (!wasOpen) btn.setAttribute('aria-expanded', 'true');
        });
    });

    // Product / gallery filtering
    var filterBtns = document.querySelectorAll('.filter-btn');
    var items = document.querySelectorAll('.product-card');
    if (filterBtns.length > 0 && items.length > 0) {
        filterBtns.forEach(function (fb) {
            fb.addEventListener('click', function () {
                filterBtns.forEach(function (b) { b.classList.remove('active'); });
                fb.classList.add('active');
                var filter = fb.getAttribute('data-filter');
                items.forEach(function (item) {
                    item.style.display = (filter === 'all' || item.getAttribute('data-category') === filter) ? '' : 'none';
                });
            });
        });
    }

    // Contact form submission
    var form = document.getElementById('enquiry-form');
    var success = document.getElementById('form-success');
    if (form && success) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var btn = document.getElementById('submit-btn');
            btn.textContent = 'Sending...';
            btn.disabled = true;
            setTimeout(function () {
                form.style.display = 'none';
                success.style.display = 'block';
            }, 800);
        });
    }
});
