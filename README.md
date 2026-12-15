# Website HIMAT Cabang Bandung

Website statis untuk Himpunan Mahasiswa Tjiandjoer (HIMAT) Cabang Bandung. Dibangun dengan HTML, CSS, dan JavaScript tanpa framework maupun proses build.

## Struktur proyek

```text
.
├── index.html
├── assets/
│   ├── css/
│   │   └── site.css
│   ├── images/              # Logo dan gambar halaman
│   └── js/
│       ├── head-bootstrap.js
│       ├── himat-core.js
│       ├── organizations.js
│       └── site.js
├── .prettierrc.json
├── .gitignore
└── README.md
```

## Menjalankan secara lokal

Tidak perlu memasang dependensi atau menjalankan proses build. Dari folder proyek, jalankan server HTTP sederhana:

```powershell
py -m http.server 8000
```

Buka <http://localhost:8000> di browser. Jika perintah `py` tidak tersedia, gunakan `python -m http.server 8000`.

## Format kode

Pengaturan format tersedia di `.prettierrc.json`. Untuk merapikan file sumber:

```powershell
npx prettier --write index.html assets/css/site.css "assets/js/*.js"
```

## Deployment

Unggah seluruh folder proyek ke layanan hosting statis dan pertahankan struktur `assets/`. Pastikan `index.html` berada di root agar menjadi halaman utama. Font Fraunces dan Figtree dimuat dari Google Fonts; font fallback tetap digunakan jika layanan tersebut tidak dapat dijangkau.

Form database alumni menggunakan email sebagai fallback saat endpoint database belum dikonfigurasi.
