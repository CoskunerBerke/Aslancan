(function () {
  document.addEventListener('DOMContentLoaded', function () {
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
