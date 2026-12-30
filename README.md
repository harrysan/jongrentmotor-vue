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

Kode halaman ada di `src/pages/`. Halaman umum hanya berisi informasi untuk calon penyewa.

Halaman admin ada di `/admin.html`: status unit, jadwal mendatang, serta formulir sewa dan cetak PDF yang diproses di browser. Halaman ini tidak memakai login dan tidak ditautkan dari situs umum. Jadwal hanya bisa diubah di Google Sheets, sesuai izin edit sheet tersebut. Isi sheet dapat dibaca publik, jadi jangan masukkan data pribadi penyewa ke dalamnya.

 Halaman Ketersediaan membaca data Google Sheets melalui `src/jadwal-sheet.js`. Jika sheet belum bisa dibaca atau belum berisi jadwal valid, pengunjung dapat mengonfirmasi lewat WhatsApp.
