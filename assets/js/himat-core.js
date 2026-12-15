// Menyediakan konfigurasi bersama, pelaporan error, dan antrean pengiriman formulir.
(function () {
  var config = window.HIMAT_CONFIG || {},
    C = {
      db: typeof config.databaseEndpoint === 'string' ? config.databaseEndpoint.trim() : '',
      notify: '%%HIMAT_NOTIFY_URL%%',
    },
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
  H.save = function (d, m, f) {
    if (!C.db) {
      m.textContent = 'Formulir belum terhubung ke spreadsheet. Silakan hubungi sekretariat HIMAT.';
      m.className = 'err';
      return;
    }
    var requestId = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2),
      frame = document.createElement('iframe'),
      request = document.createElement('form'),
      button = f.querySelector('[type="submit"]'),
      timeout;

    frame.name = 'himat-submit-' + requestId;
    frame.title = 'Status pengiriman data alumni';
    frame.hidden = true;
    frame.setAttribute('aria-hidden', 'true');
    request.method = 'POST';
    request.action = C.db;
    request.target = frame.name;
    request.hidden = true;

    function addField(name, value) {
      var field = document.createElement('input');
      field.type = 'hidden';
      field.name = name;
      field.value = value;
      request.appendChild(field);
    }

    function finish(ok) {
      window.removeEventListener('message', onMessage);
      window.clearTimeout(timeout);
      if (button) button.disabled = false;
      if (ok) {
        f.reset();
        m.textContent = 'Terima kasih! Data Anda berhasil disimpan.';
        m.className = '';
      } else {
        m.textContent =
          'Data belum dapat dikonfirmasi tersimpan. Periksa koneksi, coba lagi, atau hubungi sekretariat.';
        m.className = 'err';
      }
      frame.remove();
      request.remove();
    }

    function onMessage(event) {
      var result = event.data;
      if (!result || result.type !== 'himat-alumni-save' || result.requestId !== requestId) return;
      finish(result.ok === true);
    }

    addField('requestId', requestId);
    addField('payload', JSON.stringify(d));
    window.addEventListener('message', onMessage);
    if (button) button.disabled = true;
    m.textContent = 'Mengirim data ke spreadsheet...';
    m.className = '';
    document.body.appendChild(frame);
    document.body.appendChild(request);
    timeout = window.setTimeout(function () {
      finish(false);
    }, 30000);

    try {
      request.submit();
    } catch (error) {
      H.report('database-submit', error.message || error);
      finish(false);
    }
  };
})();
