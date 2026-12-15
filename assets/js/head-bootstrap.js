// Mengaktifkan gaya khusus JavaScript; timeout mengembalikan tampilan jika inisialisasi gagal.
document.documentElement.className += ' js';
setTimeout(function () {
  if (!window.__ok) document.documentElement.classList.remove('js');
}, 4000);
