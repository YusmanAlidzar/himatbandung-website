// Menginisialisasi navigasi, panel halaman, direktori, database alumni, dan animasi.
var Y = new Date().getFullYear();
document.getElementById('y62').textContent = Y - 1962;
document.getElementById('y67').textContent = Y - 1967;
document.getElementById('y').textContent = Y;
document.querySelectorAll('.tab').forEach(function (b) {
  b.onclick = function () {
    document.querySelectorAll('.tab').forEach(function (x) {
      x.setAttribute('aria-selected', x === b);
    });
    document.querySelectorAll('.panel').forEach(function (p) {
      p.hidden = p.id !== b.dataset.p;
    });
  };
});
var lb = document.getElementById('lb');
document.querySelectorAll('.g img').forEach(function (i) {
  i.parentNode.onclick = function () {
    lb.firstChild.src = i.src;
    lb.style.display = 'flex';
  };
});
lb.onclick = function () {
  lb.style.display = 'none';
};

(function () {
  var h = document.documentElement,
    $ = function (s) {
      return Array.prototype.slice.call(document.querySelectorAll(s));
    };
  window.__ok = 1;
  var logo = document.querySelector('.logo img').src;
  var pre = document.createElement('div');
  pre.id = 'pre';
  pre.innerHTML =
    '<span class="pw"><span class="po">' +
    LGO.map(function (k, i) {
      return (
        '<span class="pt" style="--a:' +
        (i * 360) / LGO.length +
        'deg;--i:' +
        i +
        '"><img src="' +
        LG[k] +
        '" alt=""></span>'
      );
    }).join('') +
    '</span><div>HIMAT<i></i></div><span class="pgr">Sampurasun, wargi HIMAT</span><span class="ps">Wilujeng Sumping &middot; Selamat Datang</span></span>';
  document.body.appendChild(pre);
  var t0 = Date.now();
  function hide() {
    setTimeout(
      function () {
        pre.classList.add('hide');
        h.classList.add('ready');
      },
      Math.max(0, 3500 - (Date.now() - t0)),
    );
  }
  if (document.readyState === 'complete') hide();
  else addEventListener('load', hide);
  setTimeout(function () {
    h.classList.add('ready');
  }, 4000);
  var hero = document.querySelector('.hero');
  var em = document.createElement('div');
  em.className = 'emblem';
  em.innerHTML = '<img alt="Lambang HIMAT" src="' + logo + '">';
  hero.appendChild(em);
  var mq = document.createElement('div');
  mq.className = 'mq';
  mq.setAttribute('aria-hidden', 'true');
  var tx =
    'AUDACIA ✦ FORTITUDO ✦ GLORIA ✦ HIMAT HARI INI, CIANJUR HARI ESOK ✦ BAKTI KAMI, UNTUK CIANJUR ✦ ';
  mq.innerHTML = '<div>' + tx + tx + tx + tx + '</div>';
  hero.parentNode.insertBefore(mq, hero.nextSibling);
  var eb = {
    bso: 'Badan Semi Otonom',
    tentang: 'Tentang Kami',
    sejarah: 'Jejak Langkah',
    struktur: 'Kepengurusan',
    program: 'Program Kerja',
    kampus: 'Jejaring Kampus',
    galeri: 'Galeri',
    kontak: 'Sekretariat',
  };
  for (var k in eb) {
    var s = document.getElementById(k),
      hh = s && s.querySelector('h2');
    if (hh) {
      var sp = document.createElement('span');
      sp.className = 'eb';
      sp.textContent = eb[k];
      hh.parentNode.insertBefore(sp, hh);
    }
  }
  var io = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        io.unobserve(el);
        el.classList.add('in');
        if (el.classList.contains('tl')) return;
        var d = parseFloat(el.style.getPropertyValue('--d')) || 0;
        setTimeout(
          function () {
            el.classList.remove('rv', 'in');
            el.style.removeProperty('--d');
          },
          1400 + d * 1000,
        );
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  );
  $('.eb,h2,.lead,.tabs,.tools,.card,.info>div,.tl li,.g figure,.steps li,.band,.mark').forEach(
    function (el) {
      el.classList.add('rv');
      el.style.setProperty(
        '--d',
        (Array.prototype.indexOf.call(el.parentNode.children, el) % 6) * 0.09 + 's',
      );
      io.observe(el);
    },
  );
  $('.tl').forEach(function (el) {
    io.observe(el);
  });
  $('#y62,#y67').forEach(function (el) {
    var n = +el.textContent;
    el.textContent = '0';
    var st = 0;
    var o = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting && !st) {
        st = 1;
        var t = null;
        (function f(ts) {
          t = t || ts;
          var p = Math.min((ts - t) / 1800, 1);
          el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(f);
        })(performance.now());
      }
    });
    o.observe(el);
  });
  var bar = document.createElement('div');
  bar.id = 'bar';
  document.body.appendChild(bar);
  var hd = document.querySelector('header'),
    big = document.querySelector('.hero .big');
  function sc() {
    var y = scrollY,
      m = h.scrollHeight - innerHeight;
    bar.style.width = (m > 0 ? (y / m) * 100 : 0) + '%';
    hd.classList.toggle('sc', y > 20);
    if (big && y < 900) big.style.transform = 'translateY(' + y * 0.2 + 'px)';
  }
  var tm;
  function fs() {
    tm = 0;
    $('.rv').forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < innerHeight * 0.95 && r.bottom > 0) el.classList.add('in');
    });
  }
  addEventListener(
    'scroll',
    function () {
      sc();
      if (!tm) tm = setTimeout(fs, 250);
    },
    { passive: true },
  );
  sc();
  var links = $('.nav a.l');
  var so = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting)
          links.forEach(function (a) {
            a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id);
          });
      });
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  $('main>section').forEach(function (s) {
    so.observe(s);
  });
})();

(function () {
  var DB_ENDPOINT = '';
  var FORM = 'https://forms.gle/j5ZyQ7bmU9T9TqW28',
    MAIL = 'himatcabandung@gmail.com';
  var $ = function (s, c) {
      return Array.prototype.slice.call((c || document).querySelectorAll(s));
    },
    E = function (i) {
      return document.getElementById(i);
    };
  var wa = function (n, t) {
    return 'https://wa.me/' + n + '?text=' + encodeURIComponent(t);
  };
  var K = {
    uin: ['Salik', '628211282145', '0821-1282-145'],
    umb: ['Farhan Mubarok', '6285860665639', '0858-6066-5639'],
  };
  var nt =
    'Pola jadwal mengikuti PMB tahun berjalan. Tanggal, syarat, dan biaya resmi hanya ada di portal kampus.';
  var SN = ['SNBP', 'Seleksi nasional berdasarkan prestasi akademik (nilai rapor).'],
    ST = ['SNBT', 'Seleksi nasional berbasis tes (UTBK).'],
    SM = ['Seleksi Mandiri', 'Jalur mandiri tiap kampus, jadwal dan biaya berbeda-beda.'];
  var J = {
    ptkin: [
      ['SPAN-PTKIN', 'Seleksi prestasi akademik berbasis nilai rapor untuk PTKIN.'],
      ['UM-PTKIN', 'Ujian masuk bersama PTKIN berbasis tes.'],
      SM,
      ['Prestasi & KIP Kuliah', 'Hafalan, prestasi, dan bantuan biaya mengikuti ketentuan kampus.'],
    ],
    ptn: [
      SN,
      ST,
      SM,
      [
        'KIP Kuliah',
        'Bantuan biaya kuliah untuk calon mahasiswa berprestasi dari keluarga kurang mampu.',
      ],
    ],
    pts: [
      [
        'Jalur Prestasi',
        'Seleksi nilai rapor, prestasi, atau hafalan; sering ada keringanan biaya.',
      ],
      ['Jalur Reguler', 'Pendaftaran gelombang reguler dengan tes seleksi kampus.'],
      ['Beasiswa & KIP Kuliah', 'Cek program keringanan dan beasiswa yang tersedia.'],
      ['Pindahan', 'Untuk mahasiswa pindahan atau alih jenjang, jika dibuka.'],
    ],
    pol: [SN, ST, SM],
    par: [
      ['SBM Poltekpar', 'Seleksi Bersama Masuk enam Politeknik Pariwisata.'],
      ['Seleksi Mandiri (SMM)', 'Seleksi mandiri yang dikelola tiap politeknik.'],
    ],
  };
  var C = [
    [
      'uin',
      'UIN Sunan Gunung Djati',
      'PTKIN',
      'negeri',
      'Cibiru & Gedebage, Bandung',
      'ptkin',
      'Kampus Islam negeri dengan fakultas Ushuluddin, Syariah, Tarbiyah, Dakwah, dan program lainnya.',
      [['Portal PMB', 'https://pmb.uinsgd.ac.id']],
      160,
    ],
    [
      'unpad',
      'Universitas Padjadjaran',
      'PTN-BH',
      'negeri',
      'Jatinangor & Dipatiukur',
      'ptn',
      'Kampus negeri besar dengan pilihan studi luas: sosial, humaniora, hukum, ekonomi, hingga kesehatan.',
      [['Portal Penerimaan', 'https://penerimaan.unpad.ac.id']],
      350,
    ],
    [
      'upi',
      'Universitas Pendidikan Indonesia',
      'PTN-BH',
      'negeri',
      'Bumi Siliwangi, Setiabudi',
      'ptn',
      'Kampus kependidikan dengan fakultas pendidikan, bahasa, sosial, dan sains.',
      [['Portal PMB', 'https://pmb.upi.edu']],
      20,
    ],
    [
      'itb',
      'Institut Teknologi Bandung',
      'PTN-BH',
      'negeri',
      'Ganesha, Jatinangor & Cirebon',
      'ptn',
      'Kampus sains, teknologi, bisnis, dan seni rupa desain.',
      [['Portal Admission', 'https://admission.itb.ac.id']],
      215,
    ],
    [
      'polban',
      'Politeknik Negeri Bandung',
      'Politeknik Negeri',
      'negeri',
      'Ciwaruga, Bandung Barat',
      'pol',
      'Fokus vokasi teknik dan bisnis terapan.',
      [['Portal PMB', 'https://pmb.polban.ac.id']],
      200,
    ],
    [
      'tel',
      'Telkom University',
      'PTS',
      'swasta',
      'Dayeuhkolot, Bandung Selatan',
      'pts',
      'Kampus teknologi dan bisnis digital terkemuka.',
      [['Portal SMB', 'https://smb.telkomuniversity.ac.id']],
      0,
    ],
    [
      'unisba',
      'Universitas Islam Bandung',
      'PTS Islam',
      'swasta',
      'Tamansari, Bandung',
      'pts',
      'Kampus swasta Islam dengan pilihan hukum, komunikasi, ekonomi, dakwah, dan kedokteran.',
      [['Portal PMB', 'https://pmb.unisba.ac.id']],
      145,
    ],
    [
      'unpas',
      'Universitas Pasundan',
      'PTS',
      'swasta',
      'Tamansari, Lengkong & Setiabudi',
      'pts',
      'Kampus swasta besar dengan banyak pilihan program studi.',
      [['Portal PMB', 'https://pmb.unpas.ac.id']],
      40,
    ],
    [
      'umb',
      'Universitas Muhammadiyah Bandung',
      'PTS',
      'swasta',
      'Jl. Soekarno-Hatta, Bandung',
      'pts',
      'Kampus Muhammadiyah di Bandung Timur dengan beragam program studi.',
      [['Situs Resmi', 'https://umbandung.ac.id']],
      285,
      'umb',
    ],
    [
      'utama',
      'Universitas Widyatama',
      'PTS',
      'swasta',
      'Jl. Cikutra, Bandung',
      'pts',
      'Kampus swasta bidang bisnis, teknik, dan desain.',
      [['Portal PMB', 'https://pmb.widyatama.ac.id']],
      250,
    ],
    [
      'utb',
      'Universitas Teknologi Bandung',
      'PTS',
      'swasta',
      'Jl. Soekarno-Hatta, Bandung',
      'pts',
      'Kampus swasta bidang teknologi dan bisnis.',
      [['Situs Resmi', 'https://utb.ac.id']],
      190,
    ],
    [
      'unpar',
      'Universitas Katolik Parahyangan',
      'PTS',
      'swasta',
      'Ciumbuleuit & Jl. Merdeka',
      'pts',
      'Kampus swasta dengan pilihan hukum, teknik, ekonomi, dan sosial politik.',
      [['Situs Resmi', 'https://unpar.ac.id']],
      90,
    ],
    [
      'binus',
      'BINUS University @Bandung',
      'PTS',
      'swasta',
      'Paskal Hyper Square & Dago Pakar',
      'pts',
      'Kampus swasta bidang teknologi, bisnis, dan desain.',
      [['Situs Resmi', 'https://binus.ac.id/bandung']],
      225,
    ],
    [
      'nhi',
      'Politeknik Pariwisata NHI Bandung',
      'Poltekpar',
      'negeri',
      'Setiabudi & Dayeuhkolot',
      'par',
      'Politeknik pariwisata dan perhotelan di bawah Kementerian Pariwisata.',
      [['Situs Resmi', 'https://poltekpar-nhi.ac.id']],
      175,
    ],
  ];
  C[0][9] = 'uin';
  var BT = { pemerintah: 'Pemerintah', pemda: 'Pemda', lembaga: 'Lembaga', kampus: 'Kampus' };
  var B = [
    [
      'KIP Kuliah Merdeka',
      'Kemdiktisaintek RI',
      'pemerintah',
      'https://kip-kuliah.kemdikbud.go.id',
    ],
    ['KIP Kuliah PTKIN', 'Kementerian Agama RI', 'pemerintah', 'https://pendis.kemenag.go.id'],
    [
      'Beasiswa Indonesia Bangkit',
      'Kemenag RI & LPDP',
      'pemerintah',
      'https://lpdp.kemenkeu.go.id',
    ],
    ['Beasiswa Komdigi', 'Kementerian Komdigi RI', 'pemerintah', 'https://komdigi.go.id'],
    ['Beasiswa Unggulan', 'Kemendikdasmen RI', 'pemerintah', 'https://kemendikdasmen.go.id'],
    ['Beasiswa LPDP', 'Kementerian Keuangan RI', 'pemerintah', 'https://lpdp.kemenkeu.go.id'],
    ['Beasiswa Ti Bupati', 'Pemkab Bandung (Dispora)', 'pemda', 'https://bandungkab.go.id'],
    ['Program Bantuan Pendidikan', 'Pemkot Bandung', 'pemda', 'https://bandung.go.id'],
    [
      'Informasi Beasiswa Pemkab Cianjur',
      'Pemerintah Kabupaten Cianjur',
      'pemda',
      'https://cianjurkab.go.id',
    ],
    ['Djarum Beasiswa Plus', 'Djarum Foundation', 'lembaga', 'https://djarumbeasiswaplus.org'],
    ['Tanoto Scholars', 'Tanoto Foundation', 'lembaga', 'https://tanotofoundation.org'],
    [
      'Beasiswa Pertamina Foundation',
      'Pertamina Foundation',
      'lembaga',
      'https://pertaminafoundation.org',
    ],
    [
      'Bright Scholarship',
      'YBM BRILiaN (Bank BRI)',
      'lembaga',
      'https://brilianscholarship.id/bright/pendaftaran',
    ],
    ['Beasiswa Cendekia BAZNAS', 'BAZNAS RI', 'lembaga', 'https://baznas.go.id'],
    ['BSI Scholarship', 'Bank Syariah Indonesia', 'lembaga', 'https://www.bankbsi.co.id'],
    ['Beasiswa Bank Indonesia', 'Bank Indonesia', 'lembaga', 'https://www.bi.go.id'],
    ['Beasiswa Karya Salemba Empat', 'Yayasan Karya Salemba Empat', 'lembaga', 'https://kse.or.id'],
    ['Paragon Scholarship', 'ParagonCorp', 'lembaga', 'https://paragoncorp.com'],
    ['Beasiswa Bakti BCA', 'PT Bank Central Asia Tbk', 'lembaga', 'https://bakti.bca.co.id'],
    ['Beasiswa Internal UIN SGD', 'UIN SGD Bandung', 'kampus', 'https://uinsgd.ac.id'],
    ['Beasiswa UPI', 'Universitas Pendidikan Indonesia', 'kampus', 'https://upi.edu'],
    ['Beasiswa ITB', 'Institut Teknologi Bandung', 'kampus', 'https://itb.ac.id'],
    ['Beasiswa Telkom University', 'Telkom University', 'kampus', 'https://telkomuniversity.ac.id'],
    ['Beasiswa UNPAS', 'Universitas Pasundan', 'kampus', 'https://unpas.ac.id'],
    ['Beasiswa UNPAR', 'Universitas Katolik Parahyangan', 'kampus', 'https://unpar.ac.id'],
    ['Beasiswa Widyatama', 'Universitas Widyatama', 'kampus', 'https://widyatama.ac.id'],
    ['Beasiswa UNPAD', 'Universitas Padjadjaran', 'kampus', 'https://unpad.ac.id'],
    ['Beasiswa UNISBA', 'Universitas Islam Bandung', 'kampus', 'https://unisba.ac.id'],
    ['Beasiswa POLBAN', 'Politeknik Negeri Bandung', 'kampus', 'https://polban.ac.id'],
    ['Beasiswa UMB', 'Universitas Muhammadiyah Bandung', 'kampus', 'https://umbandung.ac.id'],
  ];
  var BD = {
    pemerintah: [
      'WNI dan terdaftar atau akan terdaftar di perguruan tinggi; memenuhi kriteria ekonomi atau prestasi yang ditetapkan.',
      'Daftar akun di portal resmi, lengkapi data dan berkas, verifikasi oleh kampus atau kementerian, lalu pengumuman.',
    ],
    pemda: [
      'Penduduk daerah penyelenggara (KTP/KK), terdaftar di perguruan tinggi, dan melampirkan surat pengantar atau rekomendasi.',
      'Cek pengumuman dinas terkait, ajukan berkas, verifikasi, lalu penetapan penerima.',
    ],
    lembaga: [
      'Prestasi akademik dan non-akademik, IPK sesuai ketentuan, esai atau motivasi, serta rekomendasi bila diminta.',
      'Seleksi administrasi, tes atau esai, wawancara, lalu pengumuman penerima.',
    ],
    kampus: [
      'Terdaftar sebagai mahasiswa kampus penyelenggara; kriteria prestasi, hafalan, atau kondisi ekonomi mengikuti kampus.',
      'Pantau pengumuman kemahasiswaan, ajukan berkas, seleksi, lalu penetapan.',
    ],
  };
  var mdE = E('md'),
    mb = E('mb');
  function open(h) {
    mb.innerHTML = h;
    mdE.classList.add('o');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    mdE.classList.remove('o');
    document.body.style.overflow = '';
  }
  E('mx').onclick = close;
  mdE.onclick = function (e) {
    if (e.target === mdE) close();
  };
  addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });
  function lg(c) {
    var u = window.LG[c[0]];
    return u
      ? '<img src="' + u + '" alt="" loading="lazy">'
      : '<img src="assets/logos/logo_' +
          c[0] +
          '.png" alt="" loading="lazy" onerror="this.remove()">';
  }
  function ini(n) {
    return (
      n
        .replace(/[^A-Za-z ]/g, '')
        .split(' ')
        .filter(function (w) {
          return w.length > 2;
        })
        .slice(0, 2)
        .map(function (w) {
          return w[0];
        })
        .join('')
        .toUpperCase() || n[0]
    );
  }
  // jalur
  E('l-jalur').innerHTML = C.map(function (c, i) {
    return (
      '<button class="it tilt" style="--i:' +
      i * 0.04 +
      's" data-c="' +
      i +
      '"><span class="lg" style="--h:' +
      c[8] +
      '">' +
      ini(c[1]) +
      lg(c) +
      '</span><span class="tx"><b>' +
      c[1] +
      '</b><small>' +
      c[4] +
      '</small></span><i>&rsaquo;</i></button>'
    );
  }).join('');
  function campusModal(i) {
    var c = C[i],
      k = (c[9] && K[c[9]]) || null,
      pt = J[c[5]];
    open(
      '<span class="lg" style="--h:' +
        c[8] +
        '">' +
        ini(c[1]) +
        lg(c) +
        '</span><br><span class="pill">' +
        c[2] +
        '</span><h3>' +
        c[1] +
        '</h3><small>' +
        c[4] +
        '</small><p>' +
        c[6] +
        '</p><ul>' +
        pt
          .map(function (p) {
            return '<li><b>' + p[0] + '</b><span>' + p[1] + '</span></li>';
          })
          .join('') +
        '</ul><p class="nt">' +
        nt +
        '</p>' +
        c[7]
          .map(function (p) {
            return (
              '<a class="btn" href="' +
              p[1] +
              '" target="_blank" rel="noopener">' +
              p[0] +
              ' &nearr;</a>'
            );
          })
          .join('') +
        (k
          ? '<a class="btn ghost" href="' +
            wa(
              k[1],
              "Assalamu'alaikum Kang " +
                k[0] +
                ', saya mahasiswa/calon mahasiswa asal Cianjur ingin bertanya tentang ' +
                c[1] +
                '.',
            ) +
            '" target="_blank" rel="noopener">Hubungi Koor</a>'
          : ''),
    );
  }
  E('l-jalur').onclick = function (e) {
    var b = e.target.closest('[data-c]');
    if (b) campusModal(+b.dataset.c);
  };
  // kost
  var KS = [
    [
      'Cibiru & Cipadung',
      'Dekat UIN SGD',
      'Lingkungan religius dengan banyak masjid dan pesantren mahasiswa. Biaya kost umumnya terjangkau dan makan mudah dicari.',
      'uin',
    ],
    [
      'Bandung Kota',
      'Dago, Tamansari, Setiabudi',
      'Kawasan strategis dekat ITB, UNISBA, UNPAS, UPI, dan POLBAN, dengan banyak angkutan dan tempat belajar.',
    ],
    [
      'Soekarno-Hatta & Bandung Timur',
      'Dekat UMB, UTB, dan Widyatama',
      'Akses mudah ke kampus swasta di koridor timur Bandung dan angkutan menuju pusat kota.',
      'umb',
    ],
    [
      'Jatinangor',
      'Dekat UNPAD & ITB Jatinangor',
      'Kawasan pendidikan dengan mobilitas tinggi, banyak kost, dan komunitas mahasiswa perantau.',
    ],
  ];
  E('l-kost').innerHTML = KS.map(function (k, i) {
    return (
      '<button class="it tilt" style="--i:' +
      i * 0.06 +
      's" data-k="' +
      i +
      '"><span class="lg" style="--h:' +
      (i * 70 + 160) +
      '">&#8962;</span><span class="tx"><b>' +
      k[0] +
      '</b><small>' +
      k[1] +
      '</small></span><i>&rsaquo;</i></button>'
    );
  }).join('');
  E('l-kost').onclick = function (e) {
    var b = e.target.closest('[data-k]');
    if (!b) return;
    var k = KS[+b.dataset.k],
      n = k[3] && K[k[3]];
    open(
      '<span class="pill">Kawasan Kost</span><h3>' +
        k[0] +
        '</h3><small>' +
        k[1] +
        '</small><p>' +
        k[2] +
        '</p>' +
        (n
          ? '<p><b>Narahubung:</b> ' +
            n[0] +
            ' &middot; ' +
            n[2] +
            '</p><a class="btn" href="' +
            wa(
              n[1],
              "Assalamu'alaikum Kang " +
                n[0] +
                ', saya mahasiswa asal Cianjur ingin konsultasi kost kawasan ' +
                k[0] +
                '.',
            ) +
            '" target="_blank" rel="noopener">Chat WA</a>'
          : '<p class="nt">Narahubung kawasan ini belum tersedia. Tanyakan lewat Instagram @himatbandung.</p>') +
        '<a class="btn ghost" href="https://mamikos.com/cari/bandung/all/bulanan/0-15000000" target="_blank" rel="noopener">Cari di Mamikos &nearr;</a>',
    );
  };
  // beasiswa
  var bf = 'all',
    bAll = 0,
    bl = E('l-bea');
  function rb() {
    var q = E('bq').value.toLowerCase().trim(),
      L = B.map(function (b, i) {
        return [b, i];
      }).filter(function (x) {
        return (
          (bf === 'all' || x[0][2] === bf) &&
          (!q || (x[0][0] + ' ' + x[0][1]).toLowerCase().indexOf(q) > -1)
        );
      });
    E('bc').innerHTML =
      '<b>' + L.length + '</b> beasiswa &middot; ketuk untuk syarat, tahapan, dan tautan resmi.';
    E('be').style.display = L.length ? 'none' : 'block';
    var show = bAll || q || bf !== 'all' ? L : L.slice(0, 12);
    E('bm').style.display = L.length > 12 && !q && bf === 'all' ? 'inline-flex' : 'none';
    E('bm').textContent = bAll ? 'Tampilkan lebih sedikit' : 'Lihat semua beasiswa';
    bl.innerHTML = show
      .map(function (x, i) {
        var b = x[0];
        return (
          '<button class="it tilt" style="--i:' +
          (i % 12) * 0.03 +
          's" data-b="' +
          x[1] +
          '"><span class="lg" style="--h:' +
          ((x[1] * 37) % 360) +
          '"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3 2 8l10 5 10-5-10-5zM2 13l10 5 10-5M2 18l10 5 10-5"/></svg></span><span class="tx"><b>' +
          b[0] +
          '</b><small>' +
          b[1] +
          '</small></span><em class="pill">' +
          BT[b[2]] +
          '</em><i>&rsaquo;</i></button>'
        );
      })
      .join('');
  }
  bl.onclick = function (e) {
    var t = e.target.closest('[data-b]');
    if (!t) return;
    var b = B[+t.dataset.b],
      d = BD[b[2]];
    open(
      '<span class="pill">' +
        BT[b[2]] +
        '</span><h3>' +
        b[0] +
        '</h3><small>Penyelenggara: ' +
        b[1] +
        '</small><ul><li><b>Syarat umum</b><span>' +
        d[0] +
        '</span></li><li><b>Tahapan umum</b><span>' +
        d[1] +
        '</span></li></ul><p class="nt">Ketentuan, kuota, dan jadwal berubah tiap periode. Selalu rujuk tautan resmi penyelenggara.</p><a class="btn" href="' +
        b[3] +
        '" target="_blank" rel="noopener">Buka tautan resmi &nearr;</a>',
    );
  };
  E('bq').oninput = rb;
  E('bm').onclick = function () {
    bAll = !bAll;
    rb();
  };
  E('bf').onclick = function (e) {
    var c = e.target.closest('.chip');
    if (!c) return;
    bf = c.dataset.f;
    $('.chip', E('bf')).forEach(function (x) {
      x.classList.toggle('on', x === c);
    });
    rb();
  };
  rb();
  // narahubung
  E('l-nara').innerHTML = [
    [
      'uin',
      'Koordinator UIN SGD Bandung',
      'Pendampingan mahasiswa baru, konsultasi jurusan, dan informasi perkuliahan di UIN SGD.',
    ],
    [
      'umb',
      'Koordinator UMB',
      'Pendampingan mahasiswa baru dan informasi perkuliahan di Universitas Muhammadiyah Bandung.',
    ],
  ]
    .map(function (n) {
      var k = K[n[0]];
      return (
        '<div class="card tilt sp"><div class="ava">' +
        k[0][0] +
        '</div><h3>' +
        k[0] +
        '</h3><small>' +
        n[1] +
        '</small><p>' +
        n[2] +
        '</p><small>+62 ' +
        k[2].slice(1) +
        '</small><br><a class="btn sm" style="margin-top:10px" href="' +
        wa(
          k[1],
          "Assalamu'alaikum Kang " +
            k[0] +
            ', saya mahasiswa asal Cianjur ingin konsultasi pendampingan kuliah di Bandung.',
        ) +
        '" target="_blank" rel="noopener">Hubungi WA</a></div>'
      );
    })
    .join('');
  // seg tabs
  var seg = document.querySelector('.seg'),
    sb = $('button', seg),
    si = seg.querySelector('i');
  function pos(b) {
    si.style.left = b.offsetLeft + 'px';
    si.style.width = b.offsetWidth + 'px';
  }
  sb.forEach(function (b) {
    b.onclick = function () {
      sb.forEach(function (x) {
        x.classList.toggle('on', x === b);
      });
      pos(b);
      ['jalur', 'kost', 'bea', 'nara'].forEach(function (t) {
        E('pn-' + t).hidden = t !== b.dataset.t;
      });
    };
  });
  pos(sb[0]);
  addEventListener('resize', function () {
    pos(seg.querySelector('.on'));
  });
  setTimeout(function () {
    pos(seg.querySelector('.on'));
  }, 600);
  // direktori
  var cf = 'all',
    cAll = 0;
  function rc() {
    var q = E('cq').value.toLowerCase().trim(),
      L = C.filter(function (c) {
        return (cf === 'all' || c[3] === cf) && (!q || c.join(' ').toLowerCase().indexOf(q) > -1);
      });
    E('ce').style.display = L.length ? 'none' : 'block';
    var show = cAll || q || cf !== 'all' ? L : L.slice(0, 6);
    E('cm').style.display = L.length > 6 && !q && cf === 'all' ? 'inline-flex' : 'none';
    E('cm').textContent = cAll
      ? 'Tampilkan lebih sedikit'
      : 'Selengkapnya +' + (L.length - 6) + ' Kampus';
    E('cg').innerHTML = show
      .map(function (c, i) {
        var k = c[9] && K[c[9]];
        return (
          '<article class="cc tilt sp" style="--h:' +
          c[8] +
          ';--i:' +
          i * 0.07 +
          's"><img class="ph" src="assets/kampus/kampus_' +
          c[0] +
          '.jpg" alt="" loading="lazy" onerror="this.remove()"><div class="bg">' +
          ini(c[1]) +
          '</div><div class="in"><span class="lg" style="--h:' +
          c[8] +
          '">' +
          ini(c[1]) +
          lg(c) +
          '</span><span class="n">' +
          ('0' + (C.indexOf(c) + 1)).slice(-2) +
          '</span><h3>' +
          c[1] +
          '</h3><span class="tag">' +
          c[2] +
          '</span><p>' +
          c[6] +
          '</p><div class="ch">' +
          (k
            ? '<span>Koor: ' + k[0] + '</span><span>' + k[2] + '</span>'
            : '<span>Koordinator belum tersedia</span>') +
          '<span>' +
          c[4] +
          '</span></div><div class="ac">' +
          c[7]
            .map(function (p) {
              return (
                '<a href="' + p[1] + '" target="_blank" rel="noopener">' + p[0] + ' &nearr;</a>'
              );
            })
            .join('') +
          (k
            ? '<a class="g" href="' +
              wa(
                k[1],
                'Halo Koor HIMAT ' + c[1] + ' (' + k[0] + '), saya mahasiswa asal Cianjur...',
              ) +
              '" target="_blank" rel="noopener">Hubungi Koor</a>'
            : '') +
          '</div></div></article>'
        );
      })
      .join('');
  }
  E('cq').oninput = rc;
  E('cm').onclick = function () {
    cAll = !cAll;
    rc();
  };
  $('.chip', E('kampus')).forEach(function (c) {
    c.onclick = function () {
      cf = c.dataset.f;
      $('.chip', E('kampus')).forEach(function (x) {
        x.classList.toggle('on', x === c);
      });
      rc();
    };
  });
  rc();
  E('dbk').innerHTML +=
    C.map(function (c) {
      return '<option>' + c[1] + '</option>';
    }).join('') + '<option>Kampus lainnya</option>';
  // karusel 3D + footer logo
  var c3o = E('car3');
  c3o.innerHTML = C.map(function (c, i) {
    return (
      '<button class="ci" type="button" title="' +
      c[1] +
      '" aria-label="' +
      c[1] +
      '" data-n="' +
      c[1] +
      '" style="--a:' +
      (i * 360) / C.length +
      'deg"><img src="' +
      window.LG[c[0]] +
      '" alt="' +
      c[1] +
      '"></button>'
    );
  }).join('');
  c3o.onclick = function (e) {
    var b = e.target.closest('.ci');
    if (!b) return;
    var q = E('cq');
    q.value = b.dataset.n;
    q.dispatchEvent(new Event('input'));
    E('cg').scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  var carE = E('car');
  carE.addEventListener('pointermove', function (e) {
    var r = carE.getBoundingClientRect();
    E('carx').style.setProperty('--cx', -6 - ((e.clientY - r.top) / r.height - 0.5) * 14 + 'deg');
  });
  var fw = document.querySelector('footer .wrap'),
    fl = document.createElement('div');
  fl.className = 'fl';
  fl.setAttribute('aria-label', 'Kampus jejaring HIMAT');
  fl.innerHTML = C.map(function (c) {
    return (
      '<span title="' +
      c[1] +
      '"><img src="' +
      window.LG[c[0]] +
      '" alt="' +
      c[1] +
      '" loading="lazy"></span>'
    );
  }).join('');
  fw.insertBefore(fl, fw.firstChild);
  // database form
  E('dbf').onsubmit = function (ev) {
    ev.preventDefault();
    var f = ev.target,
      d = {},
      m = E('dbm');
    ['nama', 'angkatan', 'wa', 'domisili', 'asal', 'kampus', 'jurusan', 'status'].forEach(
      function (k) {
        d[k] = (f.elements[k].value || '').trim();
      },
    );
    m.className = '';
    if (!d.nama || !d.angkatan || !d.wa || !d.kampus) {
      m.textContent = 'Mohon lengkapi kolom yang bertanda *.';
      m.className = 'err';
      return;
    }
    if (!/^(\+?62|0)8[0-9]{7,12}$/.test(d.wa.replace(/[\s-]/g, ''))) {
      m.textContent = 'Nomor WhatsApp belum valid (contoh: 08123456789).';
      m.className = 'err';
      return;
    }
    d.waktu = new Date().toISOString();
    var txt = Object.keys(d)
      .map(function (k) {
        return k + ': ' + d[k];
      })
      .join('\n');
    HIMAT.save(d, m, f, txt);
  };
  // routing
  function route() {
    var db = location.hash === '#database';
    document.body.classList.toggle('db', db);
    if (db) scrollTo(0, 0);
    else {
      var t = location.hash && E(location.hash.slice(1));
      if (t)
        setTimeout(function () {
          t.scrollIntoView();
        }, 40);
    }
    E('menu').classList.remove('o');
    E('bg').setAttribute('aria-expanded', 'false');
  }
  addEventListener('hashchange', route);
  if (location.hash === '#database') route();
  E('bg').onclick = function () {
    var o = E('menu').classList.toggle('o');
    this.setAttribute('aria-expanded', o);
  };
  E('menu').onclick = function (e) {
    if (e.target.tagName === 'A') {
      E('menu').classList.remove('o');
      E('bg').setAttribute('aria-expanded', 'false');
    }
  };
  document.addEventListener('click', function (e) {
    if (!e.target.closest('header')) E('menu').classList.remove('o');
  });
  // hero 3D cluster
  var hero = document.querySelector('.hero'),
    logo = document.querySelector('.logo img').src,
    seen = {},
    im = [];
  $('.g img').forEach(function (i) {
    if (!seen[i.src] && im.length < 8) {
      seen[i.src] = 1;
      im.push(i.src);
    }
  });
  var P = [
    [6, 8, 150, -8, 18, 60],
    [56, 0, 170, 6, -16, 90],
    [72, 32, 140, 10, -22, 40],
    [0, 40, 160, -10, 20, 100],
    [60, 64, 170, 4, -14, 70],
    [16, 70, 150, -5, 14, 30],
    [36, 84, 130, 8, -8, 110],
    [30, -2, 120, 3, 10, 20],
  ];
  var cl = document.createElement('div');
  cl.className = 'cluster';
  cl.setAttribute('aria-hidden', 'true');
  var ORB =
    '<div class="lor">' +
    LGO.map(function (k, i) {
      return (
        '<span class="lt" style="--a:' +
        (i * 360) / LGO.length +
        'deg"><img src="' +
        LG[k] +
        '" alt=""></span>'
      );
    }).join('') +
    '</div>';
  cl.innerHTML =
    '<div class="cl3" id="cl3"><div class="ring" style="width:430px;height:430px"></div><div class="ring" style="width:560px;height:560px"></div><div class="ring" style="width:300px;height:300px"></div>' +
    im
      .map(function (s, i) {
        var p = P[i];
        return (
          '<div class="pc" style="left:' +
          p[0] +
          '%;top:' +
          p[1] +
          '%;width:' +
          p[2] +
          'px;--rz:' +
          p[3] +
          'deg;--ry:' +
          p[4] +
          'deg;--z:' +
          p[5] +
          'px"><img src="' +
          s +
          '" alt="" style="--d:-' +
          i * 0.8 +
          's"></div>'
        );
      })
      .join('') +
    ORB +
    '<div class="core"><img src="' +
    logo +
    '" alt=""></div></div>';
  hero.insertBefore(cl, hero.querySelector('.stats'));
  var c3 = E('cl3');
  hero.addEventListener('pointermove', function (e) {
    var r = hero.getBoundingClientRect(),
      x = (e.clientX - r.left) / r.width - 0.5,
      y = (e.clientY - r.top) / r.height - 0.5;
    c3.style.setProperty('--cry', x * 30 - 12 + 'deg');
    c3.style.setProperty('--crx', -y * 22 + 'deg');
  });
  hero.addEventListener('pointerleave', function () {
    c3.style.setProperty('--cry', '-12deg');
    c3.style.setProperty('--crx', '0deg');
  });
  addEventListener(
    'scroll',
    function () {
      if (scrollY < 900) c3.style.setProperty('--crx', scrollY * 0.02 + 'deg');
    },
    { passive: true },
  );
  // particles
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
    var cv = document.createElement('canvas');
    cv.className = 'pcv';
    hero.insertBefore(cv, hero.firstChild);
    var x = cv.getContext('2d'),
      W,
      H,
      Q = [],
      on = 1;
    function rs() {
      W = cv.width = hero.offsetWidth;
      H = cv.height = hero.offsetHeight;
      Q = [];
      for (var i = 0; i < Math.min(60, W / 20); i++)
        Q.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.6 + 0.6,
        });
    }
    rs();
    addEventListener('resize', rs);
    new IntersectionObserver(function (e) {
      on = e[0].isIntersecting;
    }).observe(hero);
    (function f() {
      if (on) {
        x.clearRect(0, 0, W, H);
        for (var i = 0; i < Q.length; i++) {
          var p = Q[i];
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > W) p.vx *= -1;
          if (p.y < 0 || p.y > H) p.vy *= -1;
          x.fillStyle = 'rgba(124,199,242,.7)';
          x.beginPath();
          x.arc(p.x, p.y, p.r, 0, 6.3);
          x.fill();
          for (var j = i + 1; j < Q.length; j++) {
            var q = Q[j],
              d = Math.hypot(p.x - q.x, p.y - q.y);
            if (d < 120) {
              x.strokeStyle = 'rgba(124,199,242,' + 0.18 * (1 - d / 120) + ')';
              x.beginPath();
              x.moveTo(p.x, p.y);
              x.lineTo(q.x, q.y);
              x.stroke();
            }
          }
        }
      }
      requestAnimationFrame(f);
    })();
  }
  // effects: ripple, tilt, spotlight
  document.addEventListener('pointerdown', function (e) {
    var t = e.target.closest && e.target.closest('.btn,.seg button,.chip,.it,.burger,.ac a');
    if (!t) return;
    var r = t.getBoundingClientRect(),
      s = document.createElement('span'),
      d = Math.max(r.width, r.height) * 2;
    s.className = 'rp';
    s.style.cssText =
      'width:' +
      d +
      'px;height:' +
      d +
      'px;left:' +
      (e.clientX - r.left - d / 2) +
      'px;top:' +
      (e.clientY - r.top - d / 2) +
      'px';
    t.appendChild(s);
    setTimeout(function () {
      s.remove();
    }, 700);
  });
  var TS = '.card,.cc,.it,.mark,.pg,.g figure,.band,.info>div,.oc';
  $('.card,.mark,.pg,.g figure,.band').forEach(function (el) {
    el.classList.add('tilt', 'sp');
  });
  document.addEventListener(
    'pointermove',
    function (e) {
      var t = e.target.closest && e.target.closest(TS);
      if (!t || t.closest('.md')) return;
      var r = t.getBoundingClientRect(),
        x = (e.clientX - r.left) / r.width,
        y = (e.clientY - r.top) / r.height;
      t.style.setProperty('--ry', ((x - 0.5) * 10).toFixed(1) + 'deg');
      t.style.setProperty('--rx', ((0.5 - y) * 10).toFixed(1) + 'deg');
      t.style.setProperty('--mx', x * 100 + '%');
      t.style.setProperty('--my', y * 100 + '%');
    },
    { passive: true },
  );
  function lv(e) {
    var t = e.target.closest && e.target.closest(TS);
    if (t) {
      t.style.setProperty('--rx', '0deg');
      t.style.setProperty('--ry', '0deg');
    }
  }
  document.addEventListener('pointerout', lv);
  document.addEventListener('pointerup', function (e) {
    if (e.pointerType === 'touch') lv(e);
  });
})();

(function () {
  var rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (rm) return;
  function sw(id) {
    var t = id && document.getElementById(id);
    if (!t || t.tagName !== 'SECTION') return;
    var w = t.querySelector(':scope>.wrap');
    if (!w) return;
    w.classList.remove('swing');
    void w.offsetWidth;
    w.classList.add('swing');
    setTimeout(function () {
      w.classList.remove('swing');
    }, 1100);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (a && a.getAttribute('href').length > 1)
      setTimeout(function () {
        sw(a.getAttribute('href').slice(1));
      }, 450);
  });
  addEventListener('hashchange', function () {
    setTimeout(function () {
      sw(location.hash.slice(1));
    }, 450);
  });
  document.addEventListener('pointerdown', function (e) {
    if (e.target.closest && e.target.closest('.md,input,select')) return;
    var d = document.createElement('i');
    d.className = 'tp';
    d.style.left = e.clientX + 'px';
    d.style.top = e.clientY + 'px';
    document.body.appendChild(d);
    setTimeout(function () {
      d.remove();
    }, 750);
  });
  var S = [].slice.call(document.querySelectorAll('main>section:not(.hero)')).map(function (s) {
      return [s, s.querySelector(':scope>.wrap')];
    }),
    tk = 0;
  function tilt() {
    tk = 0;
    var vh = innerHeight;
    S.forEach(function (p) {
      var r = p[0].getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      var d = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh));
      p[1].style.transform =
        'perspective(1400px) rotateX(' +
        (d * -2.5).toFixed(2) +
        'deg) translateZ(' +
        (-Math.abs(d) * 30).toFixed(1) +
        'px)';
    });
  }
  addEventListener(
    'scroll',
    function () {
      if (!tk) tk = requestAnimationFrame(tilt);
    },
    { passive: true },
  );
  addEventListener('load', tilt);
})();

(function () {
  var $ = function (i) {
    return document.getElementById(i);
  };
  function esc(t) {
    return String(t)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function slug(n) {
    return n
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }
  function ini(n) {
    var w = n
      .replace(/[’'.]/g, '')
      .split(/\s+/)
      .filter(function (x) {
        return x && !/^(M|Den|Muhamad|Muhammad)$/i.test(x);
      });
    return ((w[0] || n)[0] + ((w[1] || '')[0] || '')).toUpperCase();
  }
  function av(n, c) {
    return (
      '<span class="av ' +
      (c || '') +
      '"><i>' +
      ini(n) +
      '</i><img src="assets/foto/' +
      slug(n) +
      '.jpg" alt="' +
      esc(n) +
      '" loading="lazy" onerror="this.remove()"></span>'
    );
  }
  var Q = {
    filsuf: [
      [
        'Hidup yang tidak diperiksa tidak layak untuk dijalani.',
        'Socrates',
        'Dikisahkan Plato dalam Apologia',
      ],
      [
        'Bukan karena sulit kita tak berani, tetapi karena kita tak berani maka semuanya menjadi sulit.',
        'Seneca',
        'Surat kepada Lucilius',
      ],
      [
        'Apa yang menghalangi jalan justru menjadi jalan itu sendiri.',
        'Marcus Aurelius',
        'Meditations, V.20',
      ],
      [
        'Siapa yang punya alasan untuk hidup, sanggup menanggung hampir segala cara.',
        'Friedrich Nietzsche',
        'Twilight of the Idols',
      ],
      [
        'Kita adalah apa yang berulang kali kita lakukan; maka keunggulan adalah kebiasaan, bukan tindakan sesaat.',
        'Will Durant',
        'Merangkum pemikiran Aristoteles',
      ],
    ],
    motivasi: [
      [
        'Beri aku sepuluh pemuda, niscaya akan kuguncangkan dunia.',
        'Ir. Soekarno',
        'Pidato kepada pemuda',
      ],
      [
        'Di depan memberi teladan, di tengah membangun semangat, di belakang memberi dorongan.',
        'Ki Hajar Dewantara',
        'Ing ngarsa sung tuladha, ing madya mangun karsa, tut wuri handayani',
      ],
      ['Habis gelap terbitlah terang.', 'R.A. Kartini', 'Kumpulan surat Kartini'],
      ['Menulis adalah bekerja untuk keabadian.', 'Pramoedya Ananta Toer', 'Rumah Kaca'],
      [
        'Indonesia besar bukan karena obor di Jakarta, melainkan karena lilin-lilin di desa.',
        'Mohammad Hatta',
        'Dinisbatkan',
      ],
    ],
    sunda: [
      [
        'Silih asih, silih asah, silih asuh.',
        'Piwuruk Sunda',
        'Saling mengasihi, saling mengasah ilmu, saling menjaga',
      ],
      [
        'Cikaracak ninggang batu, laun-laun jadi legok.',
        'Paribasa Sunda',
        'Tetes air menimpa batu, lambat laun melubanginya: ketekunan',
      ],
      [
        'Ngaos, mamaos, maenpo.',
        'Jati diri budaya Cianjur',
        'Mengaji, seni mamaos Cianjuran, dan pencak silat',
      ],
      [
        'Bengkung ngariung, bongkok ngaronyok.',
        'Paribasa Sunda',
        'Susah dan senang selalu bersama',
      ],
      ['Cageur, bageur, bener, pinter.', 'Piwuruk Sunda', 'Sehat, baik hati, benar, cerdas'],
      [
        'Mun teu ngakal moal ngakeul, mun teu ngoyo moal kaduga.',
        'Paribasa Sunda',
        'Tanpa akal dan kerja keras, tak akan ada hasil',
      ],
    ],
  };
  var CAT = { filsuf: 'Filsuf', motivasi: 'Motivasi', sunda: 'Tutur Sunda · Cianjur' };
  var ALL = [];
  Object.keys(Q).forEach(function (k) {
    Q[k].forEach(function (q) {
      ALL.push([q, k]);
    });
  });
  function qi(t) {
    for (var i = 0; i < ALL.length; i++) if (ALL[i][0][0] === t) return i;
    return 0;
  }
  var TOP = [
    ['Sekretaris Umum', 'M. Syaiban Aroil Ulum', Q.filsuf[1]],
    ['Ketua Umum', 'M. Nazki Toriqissalam', Q.motivasi[0], 1],
    [
      'Bendahara Umum',
      'Salwa Salsabila Kilan Sari',
      ['Sacangreud pageuh, sagolek pangkek.', 'Paribasa Sunda', 'Teguh memegang janji dan amanah'],
    ],
  ];
  var B = [
    {
      n: 'Pengembangan Aparatur Organisasi',
      s: 'PAO',
      ket: 'Den Ahmad Sayyid',
      sek: 'Adelia Erawati',
      ang: [
        'Agni Nur Azizah',
        'Asep Zaenal Mutaqin',
        'Dendi Tegar Daristianzah',
        'M. Aditia Raya',
        'M. Diaz Alrapif',
        'M. Najwan Musyaffa',
        'M. Salik Ruqy',
      ],
      visi: 'Menggerakkan roda organisasi dan menyalurkan informasi seluas-luasnya kepada mahasiswa asal Cianjur.',
      q: Q.motivasi[1],
      p: [
        [
          'Pelantikan, Upgrading dan Rapat Kerja',
          'Adelia Erawati, Dendi Tegar Daristianzah',
          'Awal periode',
          'Seremoni yang menandai dimulainya masa jabatan dan memperkenalkan pengurus 2026–2027.',
        ],
        [
          'Forum Orientasi Mahasiswa Tjiandjur (FOSMAT)',
          'Den Ahmad Sayyid, M. Diaz Alrapif',
          'Februari/Maret',
          'Orientasi bagi mahasiswa baru tentang nilai kemahasiswaan, keorganisasian, dan kehimatan.',
        ],
        [
          'HIMAT Goes to School (GTS)',
          'M. Salik Ruqy, M. Aditia Raya',
          'Januari–Februari',
          'Sosialisasi perguruan tinggi untuk siswa kelas XII di Cianjur.',
        ],
        [
          'Pleno Tengah',
          'Najwan Musyaffa, Asep Zaenal Mutaqin',
          'April',
          'Pertanggungjawaban setengah periode, evaluasi program kerja, dan resuffle pengurus.',
        ],
        [
          'Monitoring & Evaluasi Bulanan',
          'Den Ahmad Sayyid, Adelia Erawati',
          'Kondisional',
          'Memastikan seluruh bidang bekerja terarah dan selaras dengan tujuan organisasi.',
        ],
        [
          'Musyawarah Anggota',
          'Agni Nur Azizah, Asep Zaenal Mutaqin',
          'September',
          'LPJ satu periode dan pemilihan ketua baru untuk periode selanjutnya.',
        ],
        [
          'Milad HIMAT',
          'M. Diaz Alrapif, Najwan Musyaffa',
          '21 Juni 2027',
          'Peringatan hari jadi HIMAT.',
        ],
        [
          'Makrab',
          'Agni Nur Azizah, Dendi',
          'Agustus',
          'Malam keakraban untuk mempererat kebersamaan pengurus dan anggota.',
        ],
        [
          'Studi Banding',
          'M. Salik Ruqy, M. Aditia Raya',
          'Kondisional',
          'Belajar dari organisasi lain untuk memperkaya cara berorganisasi.',
        ],
      ],
    },
    {
      n: 'Pengembangan Intelektual',
      s: 'PI',
      ket: 'M. Rajib Padilah',
      sek: 'Fakhran Ghalib Muhtadi',
      ang: [
        'Ahmad Syauqi Shah Birron',
        'Aria Fajartama',
        'M. Alif Rahman',
        'M. Reza Abdilah',
        'M. Zahwan Zaky',
        'Nadine Deskhia Salma',
        'Nurul Alam',
      ],
      visi: 'Terwujudnya ruang intelektual yang kritis, progresif, dan berdaya dalam membangun tradisi keilmuan, memperluas wawasan, dan mengaktualisasikan pemikiran.',
      q: Q.filsuf[0],
      p: [
        [
          'NYARITA (Nyawang Realita Ngabangun Cita-Cita)',
          'M. Reza Abdilah, Ahmad Syauqi Shah Birron',
          'Setiap akhir bulan',
          'Diskusi bulanan untuk mengasah daya pikir kritis lewat pertukaran gagasan yang terstruktur.',
        ],
        [
          'Media Propaganda',
          'Nadine Deskhia Salma, Fakhran Ghalib Muhtadi',
          'Fleksibel',
          'Menyebarkan gagasan dan wacana kritis lewat media digital yang kreatif dan informatif.',
        ],
        [
          'Lapak Baca',
          'Nurul Alam, M. Zahwan Zaky, M. Alif Rahman',
          'Minimal seminggu sekali',
          'Ruang literasi alternatif: buku hukum, sosial, politik, filsafat, keislaman, hingga bacaan umum.',
        ],
        [
          'Bedah Film',
          'M. Rajib Padilah, Aria Fajartama',
          'Kondisional',
          'Menonton lalu membedah film sebagai media belajar dan refleksi kritis.',
        ],
      ],
    },
    {
      n: 'Pengembangan Minat dan Bakat',
      s: 'PMB',
      ket: 'Azkia Tsabita',
      sek: 'M. Dimas Satria',
      ang: [
        'Akmal Mulki Nuh',
        'Amanda',
        'Hanif Muslim Abdilah',
        'Karina Ahmadinawati',
        'M. Farhan Mubarok',
        'M. Rizhan Ubaidilah',
        'Miranda Oktavia Ramadhani',
        'Rizki Juniandra Rosid',
      ],
      visi: 'Wadah menyalurkan minat dan bakat anggota di bidang nonakademik: olahraga, seni, dan kreativitas, sekaligus membangun kebersamaan.',
      q: Q.sunda[4],
      p: [
        [
          'HIMAT Competition',
          'Hanif, Miranda, Amanda',
          'Sekali per periode',
          'Ajang kompetisi untuk menjalin silaturahmi lintas organisasi daerah.',
        ],
        [
          'S² (Small Sport)',
          'Akmal, Rizki',
          'Sebulan sekali, minggu ke-3',
          'Olahraga bersama: sehat, jagjag, waringkas, dan kompak.',
        ],
        [
          'Artivity',
          'Miranda, Karina, Amanda',
          'Kondisional',
          'Kerajinan tangan seperti bunga abadi dan face/finger painting, karyanya dipamerkan di Instagram.',
        ],
        [
          'AKAR (Ajang Kebersamaan Anak Rantau)',
          'Dimas, Hanif, Ubaidillah',
          'Sebulan sekali, awal bulan',
          'Mempererat keakraban dan suasana kekeluargaan mahasiswa rantau.',
        ],
      ],
    },
    {
      n: 'Sosial dan Budaya',
      s: 'SOSBUD',
      ket: 'Rismayanty Nurul Fitri',
      sek: 'Tiara Cahaya Kirani',
      ang: [
        'Afwa Afdhila Ramadhani',
        'Ai Sifa Rahmawati',
        'M. Ridho Mudzakir',
        'Muzaki Syabani',
        'Nazwa Aulia Nnisa',
        'Neng Sevti Awaliah',
        'Royyan Maulana',
        'Siti Nadia Maulida Awaliah',
      ],
      visi: 'Membangun kerja sama yang kuat, berkelanjutan, dan inklusif atas dasar saling percaya, transparansi, dan inovasi bersama demi dampak positif bagi anggota dan masyarakat.',
      q: Q.sunda[0],
      p: [
        [
          'WISUDA (Wisata Diajar Budaya)',
          'Ai Sifa Rahmawati',
          '23/24 Januari 2027',
          'Kunjungan edukatif ke tempat bersejarah atau pusat budaya Jawa Barat, lengkap dengan misi budaya.',
        ],
        [
          'Himat Asih',
          'M. Ridho Mudzakir, Siti Nadia Maulida Awaliah',
          'Ramadhan 2027 & 10/11 April 2027',
          'Buka bersama, silaturahmi alumni, santunan anak yatim, dan kunjungan sosial.',
        ],
        [
          'Tutur Rampa',
          'Muzaki Syabani, Nazwa Aulia Nnisa',
          '9 Mei 2027',
          'Belajar bahasa isyarat dan berinteraksi dengan komunitas Tuli untuk lingkungan yang inklusif.',
        ],
        [
          'Jagatirta (Jaga Alam, Lestarikan Air)',
          'Afwa Afdhila Ramadhani',
          '5 Juni 2027',
          'Bersih-bersih sungai Bandung bersama komunitas River Clean Up.',
        ],
        [
          'Sapa Desa',
          'Royyan Maulana, Neng Sevti Awaliah',
          '18–24 Juli 2027',
          'Pengabdian masyarakat desa: riset kebutuhan lalu dihubungkan ke lembaga sebagai desa binaan.',
        ],
      ],
    },
    {
      n: 'Media dan Pers',
      s: 'MEDPERS',
      ket: 'Yusman Alidzar Abdullah',
      sek: 'M. Rifqi Zuhrul Anaam',
      ang: [
        'M. Alvin Kurniawan',
        'M. Fajar Muntaha',
        'M. Najib Saepul Alam Ulumuddin',
        'M. Subhan Asy’arie',
        'Meisya Putri Hidayat',
        'Nisrina Qathtunada Elbarida',
      ],
      visi: 'Menciptakan ruang media dan pers yang berdaya dan estetik, mengemas informasi dengan desain yang kreatif dan bermakna.',
      q: Q.motivasi[3],
      p: [
        [
          'Himat Apresiasi',
          'Alvin, Rifqi, Najib',
          'Sebulan sekali',
          'Ucapan selamat bagi kader berprestasi dan apresiasi bulanan untuk pengurus terbaik.',
        ],
        [
          'Himat Update',
          'Najib, Rifqi, Alvin',
          'Kondisional',
          'Informasi terkini: hari besar, beasiswa, dan kabar terbaru.',
        ],
        [
          'Himat Aksara',
          'Nisrina',
          'Sebulan sekali',
          'Motivasi dan kata mutiara dari berbagai tokoh dalam desain visual.',
        ],
        [
          'Himat Konten',
          'Meisya',
          'Dua kali sebulan',
          'Konten kreatif, rekap kegiatan, dan live-report untuk media sosial.',
        ],
        [
          'Komat (Kolaborasi Himat)',
          'Fajar',
          'Kondisional',
          'Membantu bidang lain menyalurkan informasi kegiatan lewat pamflet dan konten.',
        ],
        [
          'Himat Profile Website',
          'Subhan, Yusman',
          '1–3 bulan + pemeliharaan',
          'Situs resmi HIMAT Cabang Bandung sebagai pusat informasi terpadu.',
        ],
      ],
    },
    {
      n: 'Ekonomi Kreatif',
      s: 'EKRAF',
      ket: 'Zahwa Rantikasari',
      sek: 'Salis Lailatul Hilmiah',
      ang: [
        'Afipah Misrizani',
        'Darin Syakira Nahdah',
        'M. Azka',
        'M. Rizka Aliansyah',
        'Nani Hidayat',
        'Rofi Riyadhoh',
        'Tuah Harti Ansori',
      ],
      visi: 'Mewujudkan bidang ekonomi kreatif yang inovatif, produktif, dan mandiri demi kemandirian ekonomi dan eksistensi HIMAT.',
      q: Q.sunda[5],
      p: [
        [
          'PDH + Merchandise HIMAT',
          'Salis Lailatul Hilmiah, Afipah Misrizani',
          'Setelah FOSMAT',
          'Pakaian dinas harian dan atribut resmi anggota HIMAT, sistem pre-order.',
        ],
        [
          'Arisan HIMAT',
          'Zahwa Rantikasari, Salis Lailatul Hilmiah',
          'Berkala',
          'Iuran dan pengundian berkala untuk mempererat silaturahmi dan melatih menabung.',
        ],
        [
          'HIMAT Lanyard',
          'Rofi Riyadhoh, Tuah Harti Ansori',
          'Sebelum FOSMAT',
          'Lanyard dengan identitas khas HIMAT Cabang Bandung lewat Open PO.',
        ],
        [
          'HIMAT Niaga',
          'M. Azka, Nani Hidayat',
          'Berkala selama periode',
          'Wirausaha Open PO makanan, minuman, dan produk lain untuk menambah kas.',
        ],
        [
          'HIMAT Wear',
          'Darin Syakira Nahdah, M. Rizka Aliansyah',
          'Sekali per periode',
          'Kaos dan merchandise bergaya kasual dengan desain khas HIMAT.',
        ],
      ],
    },
  ];
  // pimpinan
  $('otop').innerHTML = TOP.map(function (t, i) {
    var q = t[2];
    return (
      '<div class="rvo ' +
      (t[3] ? 'mid' : '') +
      '" style="--d:' +
      i * 0.12 +
      's"><article class="oc tilt sp">' +
      av(t[1], 'lg2') +
      '<span class="role">' +
      t[0] +
      '</span><h3>' +
      esc(t[1]) +
      '</h3><p class="qt">“' +
      esc(q[0]) +
      '”</p><span class="qs">— ' +
      esc(q[1]) +
      '</span></article></div>'
    );
  }).join('');
  // tabs
  var cur = 0;
  $('otabs').innerHTML = B.map(function (b, i) {
    return (
      '<button class="ot' +
      (i ? '' : ' on') +
      '" role="tab" data-i="' +
      i +
      '"><b>0' +
      (i + 1) +
      '</b>' +
      b.s +
      '</button>'
    );
  }).join('');
  function pr(m, l) {
    return (
      '<div class="oc tilt sp">' +
      av(m, '') +
      '<div><small>' +
      l +
      '</small><h4>' +
      esc(m) +
      '</h4></div></div>'
    );
  }
  function qblock(q, k) {
    return (
      '<small class="ql">' +
      CAT[k] +
      '</small><p>“' +
      esc(q[0]) +
      '”</p><footer>— <b>' +
      esc(q[1]) +
      '</b> · ' +
      esc(q[2]) +
      '</footer><button type="button" id="qn">Kata lainnya ↻</button>'
    );
  }
  function panel(i) {
    var b = B[i],
      qq = ALL[qi(b.q[0])];
    $('opanel').innerHTML =
      '<div class="opan"><div class="oh"><div class="onum">0' +
      (i + 1) +
      '</div><div><h3>Bidang ' +
      esc(b.n) +
      '</h3><p>' +
      esc(b.visi) +
      '</p><div class="ostat"><span>' +
      (b.ang.length + 2) +
      ' pengurus</span><span>' +
      b.p.length +
      ' program kerja</span></div></div></div>' +
      '<div class="osub">Pimpinan Bidang</div><div class="opair">' +
      pr(b.ket, 'Ketua Bidang').replace('class="oc tilt sp"', 'class="oc tilt sp"') +
      pr(b.sek, 'Sekretaris Bidang') +
      '</div>' +
      '<div class="osub">Anggota</div><div class="omg">' +
      b.ang
        .map(function (m) {
          return (
            '<div class="oc omem tilt sp">' +
            av(m, 'sm') +
            '<div><small>Anggota</small><b>' +
            esc(m) +
            '</b></div></div>'
          );
        })
        .join('') +
      '</div>' +
      '<div class="osub">Program Kerja</div><div class="opg">' +
      b.p
        .map(function (p, j) {
          return (
            '<article class="oc opr tilt sp"><span class="n">' +
            (j < 9 ? '0' : '') +
            (j + 1) +
            '</span><h5>' +
            esc(p[0]) +
            '</h5><p>' +
            esc(p[3]) +
            '</p><div class="pj"><b>PJ:</b> ' +
            esc(p[1]) +
            '</div><span class="wk">' +
            esc(p[2]) +
            '</span></article>'
          );
        })
        .join('') +
      '</div>' +
      '<blockquote class="qb" id="qb">' +
      qblock(qq[0], qq[1]) +
      '</blockquote></div>';
    var qn = $('qn'),
      idx = qi(b.q[0]);
    qn.onclick = function () {
      idx = (idx + 1) % ALL.length;
      $('qb').innerHTML = qblock(ALL[idx][0], ALL[idx][1]);
      $('qn').onclick = qn.onclick;
    };
  }
  $('otabs').onclick = function (e) {
    var t = e.target.closest('.ot');
    if (!t) return;
    cur = +t.dataset.i;
    [].forEach.call(this.children, function (x) {
      x.classList.toggle('on', x === t);
    });
    panel(cur);
  };
  panel(0);
  // kata mutiara 3D flip
  var cat = 'filsuf',
    n = 0,
    f = $('oqf'),
    hov = 0;
  $('oqc').innerHTML = Object.keys(CAT)
    .map(function (k) {
      return (
        '<button type="button" data-k="' +
        k +
        '" class="' +
        (k === cat ? 'on' : '') +
        '">' +
        CAT[k] +
        '</button>'
      );
    })
    .join('');
  function show() {
    var q = Q[cat][n % Q[cat].length];
    f.innerHTML =
      '<p>“' + esc(q[0]) + '”</p><small><em>' + esc(q[1]) + '</em><br>' + esc(q[2]) + '</small>';
  }
  function flip() {
    f.classList.add('fl');
    setTimeout(function () {
      show();
      f.classList.remove('fl');
    }, 450);
  }
  $('oqc').onclick = function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    cat = b.dataset.k;
    n = 0;
    [].forEach.call(this.children, function (x) {
      x.classList.toggle('on', x === b);
    });
    flip();
  };
  f.onmouseenter = function () {
    hov = 1;
  };
  f.onmouseleave = function () {
    hov = 0;
  };
  show();
  setInterval(function () {
    if (!hov && !document.hidden) {
      n++;
      flip();
    }
  }, 7000);
  // reveal
  var els = [].slice.call(document.querySelectorAll('.rvo'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    els.forEach(function (x) {
      io.observe(x);
    });
  }
  setTimeout(function () {
    els.forEach(function (x) {
      x.classList.add('in');
    });
  }, 6000);
  window.__ready = 1;
})();
