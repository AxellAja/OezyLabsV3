# OezyLabs V3

Playground REST API bergaya glassmorphism (liquid glass): satu tempat untuk mencoba ribuan endpoint. Situs statis (HTML + CSS + JS), tanpa server.

Dibuat ulang dari proyek SerbaGuna.

## Fitur
- Katalog ribuan endpoint dari banyak provider, dengan pencarian, favorit, dan riwayat.
- Beberapa apiKey cadangan per provider (dipisah `|`), otomatis pindah saat kena limit.
- Proxy CORS opsional, upload file, tema warna.
- Anti inspect element (`anti-inspect-element.js`): blokir klik kanan, F12, Ctrl+Shift+I/C/J, Ctrl+U. Ini hanya penghalang ringan, bukan keamanan sungguhan.

## Deploy
Situs statis, deploy ke Vercel tanpa build (Framework: Other, output root `/`).

## ApiKey
Diisi lewat Pengaturan dan disimpan di localStorage browser. `keys.js` berisi key bawaan. Karena situs statis, siapa pun yang membuka situs bisa membaca isi `keys.js`.

## Menambah endpoint
- Lewat app: tombol Tambah Endpoint (tersimpan di browser).
- Permanen: tambah baris di `catalog.js` dengan format `[provider, kategori, nama, path, 'param1,param2', deskripsi]`.

## Jika muncul "Gagal terhubung"
Biasanya server API memblokir akses langsung dari browser (CORS). Isi Proxy CORS di Pengaturan.

## Pemindai katalog
`scripts/scan.py` dijalankan harian lewat GitHub Actions, menulis `catalog.generated.js` dan `scan-report.json`.

## Lisensi
MIT. Anti inspect element berdasarkan plugin san randry (MIT), lisensinya ada di `vendor-licenses/`.
