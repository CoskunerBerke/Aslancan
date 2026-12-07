(function () {
  var SUBNAV_ITEMS = [
    { href: '/', label: 'Ana Sayfa' },
    { href: '/denizli-toptan-havlu.html', label: 'Havlu' },
    { href: '/denizli-otel-havlusu.html', label: 'Otel Havlusu' },
    { href: '/denizli-toptan-bornoz.html', label: 'Bornoz' },
    { href: '/kuafor-berber-spor-salonu-havlusu.html', label: 'Spor Havlusu' },
    { href: '/denizli-ev-havlusu-toptan.html', label: 'Ev Havlusu' },
    { href: '/denizli-nevresim-takimi-carsaf.html', label: 'Nevresim' },
    { href: '/denizli-ev-tekstili-masa-ortusu.html', label: 'Ev Tekstili' },
    { href: '/denizli-sivi-gecirmez-alez-toptan.html', label: 'Alez' },
    { href: '/denizli-toptan-havlu-fiyatlari-2026.html', label: '2026 Fiyatlar' },
    { href: '/denizli-tekstil-toptancilari.html', label: 'Toptancılar' }
  ];

  function isFinePointerAndMotionAllowed() {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    return !reduced && fine;
  }

  function ensureMobileSubnav() {
    var existing = document.querySelector('.mobile-subnav');
    var pathname = window.location.pathname || '/';

    if (!existing) {
      var header = document.querySelector('header');
      if (header && header.parentNode) {
        var nav = document.createElement('nav');
        nav.className = 'mobile-subnav';
        nav.setAttribute('aria-label', 'Hızlı Kategori Geçişi');

        var track = document.createElement('div');
        track.className = 'mobile-subnav-track';

        for (var i = 0; i < SUBNAV_ITEMS.length; i++) {
          var item = SUBNAV_ITEMS[i];
          var link = document.createElement('a');
          link.href = item.href;
          link.textContent = item.label;
          if (pathname === item.href || (item.href === '/' && pathname === '/index.html')) {
            link.className = 'active';
            link.setAttribute('aria-current', 'page');
          }
          track.appendChild(link);
        }

        nav.appendChild(track);
        header.parentNode.insertBefore(nav, header.nextSibling);
        existing = nav;
      }
    }

    if (existing) {
      var activeLink = existing.querySelector('a.active, a[aria-current="page"]');
      if (activeLink && typeof activeLink.scrollIntoView === 'function') {
        activeLink.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'auto' });
      }
    }
  }

  function initNavSlider() {
    var navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;

    var links = navLinks.querySelectorAll('a');
    if (!links.length) return;

    var slider = navLinks.querySelector('.nav-slider');
    if (!slider) {
      slider = document.createElement('span');
      slider.className = 'nav-slider';
      slider.setAttribute('aria-hidden', 'true');
      navLinks.insertBefore(slider, navLinks.firstChild);
    }
    navLinks.classList.add('has-slider');

    var activeLink = navLinks.querySelector('a.active');
    var currentLink = activeLink;

    function moveSliderTo(target) {
      if (!target || navLinks.offsetWidth === 0) {
        slider.style.opacity = '0';
        return;
      }
      slider.style.width = target.offsetWidth + 'px';
      slider.style.transform = 'translate3d(' + target.offsetLeft + 'px, 0, 0)';
      slider.style.opacity = '1';
    }

    for (var i = 0; i < links.length; i++) {
      (function (el) {
        el.addEventListener('mouseenter', function () {
          currentLink = el;
          moveSliderTo(el);
        });
        el.addEventListener('focus', function () {
          currentLink = el;
          moveSliderTo(el);
        });
      })(links[i]);
    }

    navLinks.addEventListener('mouseleave', function () {
      currentLink = activeLink;
      moveSliderTo(activeLink);
    });

    navLinks.addEventListener('focusout', function (e) {
      if (!e.relatedTarget || !navLinks.contains(e.relatedTarget)) {
        currentLink = activeLink;
        moveSliderTo(activeLink);
      }
    });

    function syncSlider() {
      moveSliderTo(currentLink || activeLink);
    }

    window.addEventListener('resize', syncSlider, { passive: true });
    if (typeof window.ResizeObserver === 'function') {
      var ro = new ResizeObserver(syncSlider);
      ro.observe(navLinks);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncSlider);
    }
    syncSlider();
  }

  function initScrollProgressAndHeader() {
    var bar = document.querySelector('.scroll-progress-bar');
    var fill;
    if (!bar && document.body) {
      bar = document.createElement('div');
      bar.className = 'scroll-progress-bar';
      bar.setAttribute('aria-hidden', 'true');
      fill = document.createElement('span');
      fill.className = 'scroll-progress-fill';
      bar.appendChild(fill);
      document.body.insertBefore(bar, document.body.firstChild);
    } else if (bar) {
      fill = bar.querySelector('.scroll-progress-fill');
    }

    var header = document.querySelector('header');
    var ticking = false;

    function updateScrollUI() {
      ticking = false;
      var scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
      var docHeight = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        0
      );
      var ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

      if (fill) {
        fill.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
      }

      if (header) {
        if (scrollTop > 32) {
          header.classList.add('is-scrolled');
        } else {
          header.classList.remove('is-scrolled');
        }
      }
    }

    function requestUpdate() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrollUI);
      }
    }

    updateScrollUI();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
  }

  function initInteractiveSurfaces() {
    if (!isFinePointerAndMotionAllowed()) return;

    function attachSurface(el, withTilt, maxDeg) {
      var rafId = 0;
      var lastX = 0;
      var lastY = 0;

      function applyFrame() {
        rafId = 0;
        var rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        var x = lastX - rect.left;
        var y = lastY - rect.top;
        el.style.setProperty('--mx', x.toFixed(1) + 'px');
        el.style.setProperty('--my', y.toFixed(1) + 'px');

        if (
          withTilt &&
          !el.classList.contains('reveal-pending') &&
          !el.classList.contains('reveal-visible')
        ) {
          var nx = Math.max(-0.5, Math.min(0.5, x / rect.width - 0.5));
          var ny = Math.max(-0.5, Math.min(0.5, y / rect.height - 0.5));
          var rx = (-ny * maxDeg * 2).toFixed(2);
          var ry = (nx * maxDeg * 2).toFixed(2);
          el.style.setProperty('--tilt-rx', rx + 'deg');
          el.style.setProperty('--tilt-ry', ry + 'deg');
          el.classList.add('is-tilting');
        }
      }

      el.addEventListener('mouseenter', function () {
        el.classList.add('is-spotlight-active');
      });

      el.addEventListener('mousemove', function (e) {
        lastX = e.clientX;
        lastY = e.clientY;
        if (!rafId) {
          rafId = window.requestAnimationFrame(applyFrame);
        }
      });

      el.addEventListener('mouseleave', function () {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        el.classList.remove('is-spotlight-active');
        if (withTilt) {
          el.classList.remove('is-tilting');
          el.style.setProperty('--tilt-rx', '0deg');
          el.style.setProperty('--tilt-ry', '0deg');
        }
      });
    }

    var spotlightOnly = document.querySelectorAll('.quote-box, .review-box');
    for (var i = 0; i < spotlightOnly.length; i++) {
      attachSurface(spotlightOnly[i], false, 0);
    }

    var tiltCards = document.querySelectorAll('.card');
    for (var j = 0; j < tiltCards.length; j++) {
      attachSurface(tiltCards[j], true, 3);
    }

    var heroMedia = document.querySelectorAll('.hero-media');
    for (var k = 0; k < heroMedia.length; k++) {
      attachSurface(heroMedia[k], true, 3);
    }
  }

  function initProgressiveReveals() {
    if (
      typeof window.IntersectionObserver !== 'function' ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      return;
    }

    var targets = document.querySelectorAll('.card, .table-wrap, .faq-item, .review-box, .internal-links');
    if (!targets.length) return;

    var pending = [];
    var foldY = window.innerHeight * 0.92;

    for (var i = 0; i < targets.length; i++) {
      var el = targets[i];
      var rect = el.getBoundingClientRect();
      if (rect.top > foldY) {
        var siblingIndex = 0;
        var prev = el.previousElementSibling;
        while (prev) {
          if (prev.className === el.className) {
            siblingIndex++;
          }
          prev = prev.previousElementSibling;
        }
        el.style.setProperty('--reveal-delay', Math.min(siblingIndex * 60, 180) + 'ms');
        el.classList.add('reveal-pending');
        pending.push(el);
      }
    }

    if (!pending.length) return;

    function revealNode(node, observer) {
      if (!node.classList.contains('reveal-pending')) return;
      node.classList.add('reveal-visible');
      node.classList.remove('reveal-pending');
      if (observer) observer.unobserve(node);
      window.setTimeout(function () {
        node.classList.remove('reveal-visible');
        node.style.removeProperty('--reveal-delay');
      }, 720);
    }

    var observer = new IntersectionObserver(
      function (entries) {
        for (var j = 0; j < entries.length; j++) {
          if (entries[j].isIntersecting) {
            revealNode(entries[j].target, observer);
          }
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px -20px 0px' }
    );

    for (var k = 0; k < pending.length; k++) {
      observer.observe(pending[k]);
    }

    function sweepVisibleOnScroll() {
      var remaining = document.querySelectorAll('.reveal-pending');
      if (!remaining.length) {
        window.removeEventListener('scroll', sweepVisibleOnScroll);
        window.removeEventListener('resize', sweepVisibleOnScroll);
        return;
      }
      var cutoff = window.innerHeight + 30;
      for (var m = 0; m < remaining.length; m++) {
        if (remaining[m].getBoundingClientRect().top <= cutoff) {
          revealNode(remaining[m], observer);
        }
      }
    }

    window.addEventListener('scroll', sweepVisibleOnScroll, { passive: true });
    window.addEventListener('resize', sweepVisibleOnScroll, { passive: true });
  }

  function initQuickQuoteForm() {
    var form = document.getElementById('quick-quote-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var productGroup = form.getAttribute('data-product-group') || 'Toptan Tekstil';
      var itemEl = document.getElementById('quote-item');
      var gradeEl = document.getElementById('quote-grade');
      var qtyEl = document.getElementById('quote-qty');

      var item = itemEl ? itemEl.value : productGroup;
      var grade = gradeEl ? gradeEl.value : '1. Kalite';
      var qty = qtyEl && qtyEl.value.trim() ? qtyEl.value.trim() : 'Belirtilmedi';

      var lines = [
        'Merhaba Aslancan Tekstil, web sitenizden güncel fiyat teklifi istiyorum:',
        '',
        '• Ürün Grubu: ' + productGroup,
        '• Seçilen Model / Ebat: ' + item,
        '• Kalite Sınıfı: ' + grade,
        '• Tahmini Adet / KG: ' + qty
      ];

      var url = 'https://wa.me/905358235885?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    ensureMobileSubnav();
    initNavSlider();
    initScrollProgressAndHeader();
    initInteractiveSurfaces();
    initProgressiveReveals();
    initQuickQuoteForm();
  });
})();
