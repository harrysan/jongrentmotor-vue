# Jong Rent Motor

Website sewa motor berbasis Vue 3 dan Vite. Gunakan Node.js 20.19+ atau 22.12+.

## Jalankan di komputer

```sh
npm ci
npm run dev
```

Buka alamat yang ditampilkan Vite, biasanya http://localhost:5173.

## Build

```sh
npm run build
npm run preview
```

Folder `dist/` hasil build siap diunggah ke root hosting statis.

Kode halaman ada di `src/pages/`. Formulir sewa dan cetak PDF diproses di browser. Halaman Ketersediaan membaca data Google Sheets melalui `src/jadwal-sheet.js`. Jika sheet belum bisa dibaca atau belum berisi jadwal valid, pengunjung dapat mengonfirmasi lewat WhatsApp.
