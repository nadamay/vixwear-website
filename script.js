// Vix Wear - JavaScript sederhana: menu di layar HP dan penjaga bingkai foto
(function () {
  var tombol = document.querySelector('.tombol-menu');
  var menu = document.getElementById('menu-utama');
  if (tombol && menu) {
    tombol.addEventListener('click', function () {
      var buka = menu.classList.toggle('buka');
      tombol.setAttribute('aria-expanded', buka ? 'true' : 'false');
      tombol.setAttribute('aria-label', buka ? 'Tutup menu' : 'Buka menu');
      tombol.innerHTML = '<svg class="ikon" aria-hidden="true"><use href="#i-' + (buka ? 'tutup' : 'menu') + '"/></svg>';
    });
  }
  // Jika foto belum dimasukkan ke folder images/, sembunyikan ikon gambar rusak
  // supaya bingkai berwarna lembut tetap terlihat rapi.
  document.querySelectorAll('img[data-foto]').forEach(function (img) {
    function sembunyi() { img.style.visibility = 'hidden'; }
    img.addEventListener('error', sembunyi);
    if (img.complete && img.naturalWidth === 0) { sembunyi(); }
  });
})();
