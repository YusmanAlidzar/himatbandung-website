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
│       ├── config.js
│       ├── himat-core.js
│       ├── organizations.js
│       └── site.js
├── google-apps-script/
│   └── Code.js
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
npx prettier --write index.html README.md assets/css/site.css "assets/js/*.js" google-apps-script/Code.js
```

## Deployment

Unggah seluruh folder proyek ke layanan hosting statis dan pertahankan struktur `assets/`. Pastikan `index.html` berada di root agar menjadi halaman utama. Font Fraunces dan Figtree dimuat dari Google Fonts; font fallback tetap digunakan jika layanan tersebut tidak dapat dijangkau.

## Menghubungkan form alumni ke Google Sheets

Form alumni tetap diisi langsung pada halaman website. Endpoint Google Apps Script menerima data,
memvalidasi kolom, lalu menambahkan baris ke spreadsheet. File `Code.js` adalah source untuk project
Apps Script dan tidak dijalankan oleh website.

1. Buat Google Spreadsheet untuk database alumni. Biarkan akses spreadsheet tetap terbatas kepada
   pengurus yang berwenang.
2. Salin ID spreadsheet dari URL, yaitu bagian di antara `/d/` dan `/edit`.
3. Dari spreadsheet, pilih **Extensions > Apps Script**. Salin isi `google-apps-script/Code.js` ke
   file `Code.gs`, lalu ganti `PASTE_SPREADSHEET_ID_HERE` dengan ID spreadsheet.
4. Pilih **Deploy > New deployment > Web app**. Atur **Execute as** ke akun pemilik spreadsheet
   dan **Who has access** ke `Anyone`, jika pilihan ini diizinkan oleh akun Google Anda. Berikan
   izin yang diminta saat deployment.
5. Salin URL Web App yang berakhiran `/exec` ke `databaseEndpoint` di
   `assets/js/config.js`. URL endpoint bersifat publik; jangan menaruh password atau kredensial di
   file konfigurasi website.
6. Deploy ulang website, kirim satu data uji, lalu pastikan baris masuk ke tab `Alumni` dan status
   sukses tampil. Hapus baris data uji setelah verifikasi.

Apps Script membuat tab `Alumni` beserta header jika tab tersebut belum ada atau masih kosong.
Website hanya menampilkan status sukses setelah menerima konfirmasi dari Apps Script. Jika endpoint
belum diisi, form menampilkan pesan bahwa penyimpanan belum dikonfigurasi dan tidak mengalihkan
pengguna ke email.

Endpoint dengan akses `Anyone` dapat menerima permintaan dari internet. Skrip membatasi panjang dan
format data serta menggunakan kolom honeypot, tetapi untuk penggunaan publik yang ramai sebaiknya
tambahkan CAPTCHA atau perlindungan spam lain. Data spreadsheet tetap privat; bagikan hanya kepada
pengurus yang memerlukan akses. Jika akun Google Workspace tidak mengizinkan akses `Anyone`, admin
domain perlu mengatur kebijakan deployment atau gunakan backend yang disetujui organisasi.
