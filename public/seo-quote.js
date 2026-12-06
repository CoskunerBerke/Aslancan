(function () {
  var SUBNAV_ITEMS = [
    { href: '/', label: 'Ana Sayfa' },
    { href: '/denizli-toptan-havlu.html', label: 'Havlu' },
    { href: '/denizli-otel-havlusu.html', label: 'Otel Havlusu' },
    { href: '/denizli-toptan-bornoz.html', label: 'Bornoz' },
    { href: '/kuafor-berber-spor-salonu-havlusu.html', label: 'Spor Havlusu' },
    { href: '/denizli-ev-havlusu-toptan.html', label: 'Ev Havlusu' },
    { href: '/denizli-nevresim-takimi-carsaf.html', label: 'Nevresim' },
    { href: '/denizli-sivi-gecirmez-alez-toptan.html', label: 'Alez' },
    { href: '/denizli-tekstil-toptancilari.html', label: 'Toptancılar' }
  ];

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

  document.addEventListener('DOMContentLoaded', function () {
    ensureMobileSubnav();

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
  });
})();
