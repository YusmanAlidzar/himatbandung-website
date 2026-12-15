// Menyediakan konfigurasi bersama, pelaporan error, dan antrean pengiriman formulir.
(function () {
  var C = { db: '%%HIMAT_DB_ENDPOINT%%', notify: '%%HIMAT_NOTIFY_URL%%' },
    H = (window.HIMAT = { cfg: C }),
    seen = {},
    n = 0;
  for (var k in C) if (C[k].indexOf('%' + '%') === 0) C[k] = '';
  function ls(a, k, v) {
    try {
      if (a === 'g') return JSON.parse(localStorage.getItem(k) || 'null');
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {
      return null;
    }
  }
  function reveal() {
    var d = document.documentElement;
    d.classList.remove('js');
    d.classList.add('ready');
    var p = document.getElementById('pre');
    if (p) p.classList.add('hide');
  }
  H.report = function (t, m) {
    m = String(m).slice(0, 300);
    if (seen[m] || n >= 5) return;
    seen[m] = 1;
    n++;
    var l = ls('g', 'himat_err') || [];
    l.push([new Date().toISOString(), t, m]);
    ls('s', 'himat_err', l.slice(-20));
    if (C.notify && location.protocol !== 'file:')
      try {
        fetch(C.notify, {
          method: 'POST',
          mode: 'no-cors',
          body:
            'HIMAT Bandung [' +
            t +
            '] ' +
            m +
            ' | ' +
            location.pathname +
            ' | ' +
            navigator.userAgent.slice(0, 70),
        });
      } catch (e) {}
  };
  addEventListener('error', function (e) {
    if (e.message) {
      H.report('error', e.message + ' @' + (e.lineno || '?'));
      setTimeout(reveal, 2500);
    }
  });
  addEventListener('unhandledrejection', function (e) {
    H.report('promise', (e.reason && e.reason.message) || e.reason);
  });
  setTimeout(function () {
    if (!window.__ready) reveal();
  }, 7000);
  H.flush = function (m, list) {
    list = list || ls('g', 'himat_q') || [];
    if (!list.length || !C.db) return;
    Promise.all(
      list.map(function (d) {
        return fetch(C.db, { method: 'POST', mode: 'no-cors', body: JSON.stringify(d) });
      }),
    )
      .then(function () {
        ls('s', 'himat_q', []);
        if (m) {
          m.textContent = 'Terima kasih! Data Anda berhasil dikirim.';
          m.className = '';
        }
      })
      .catch(function () {
        if (m) {
          m.textContent =
            'Belum ada koneksi. Data aman di perangkat dan dikirim otomatis saat online.';
          m.className = 'err';
        }
      });
  };
  H.save = function (d, m, f, txt) {
    if (!C.db) {
      m.textContent = 'Membuka aplikasi email untuk mengirim data ke pengurus...';
      location.href =
        'mailto:himatcabandung@gmail.com?subject=' +
        encodeURIComponent('Database Alumni HIMAT Bandung - ' + d.nama) +
        '&body=' +
        encodeURIComponent(txt);
      return;
    }
    var q = (ls('g', 'himat_q') || []).concat([d]);
    ls('s', 'himat_q', q);
    f.reset();
    m.textContent = 'Data tersimpan, mengirim ke pengurus...';
    H.flush(m, q);
  };
  addEventListener('online', function () {
    H.flush();
  });
  addEventListener('load', function () {
    setTimeout(function () {
      H.flush();
    }, 3000);
  });
})();
