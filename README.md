# Website BossTrans

Website tour & travel BossTrans, dibuat dengan Astro dan dipasang ke GitHub Pages.

```bash
npm install
npm run dev
```

## Mengubah isi

Harga, jadwal open trip, armada, destinasi, dan FAQ ada di `src/data.js`. Foto ada di `public/img`.

## Sebelum rilis resmi

- [ ] Isi `whatsapp` di `src/data.js`
- [ ] Ganti harga, kapasitas, jadwal, dan durasi contoh
- [ ] Ganti foto Unsplash dengan dokumentasi asli
- [ ] Ganti tulisan logo dengan file logo asli
- [ ] Ubah `demo` menjadi `false`
- [ ] Bila domain berganti, ubah `site` di `astro.config.mjs`. `base` biarkan saja; hasil build jalan di github.io maupun domain sendiri

## Foto destinasi

Setiap destinasi di `src/data.js` butuh tiga ukuran di `public/img/`: `<slug>-l.webp` (1920x1200), `<slug>-m.webp` (1200x900), dan `<slug>-s.webp` (480x600). Foto berlisensi Creative Commons wajib dicatat di `src/kredit.json`; hapus catatannya kalau fotonya sudah diganti foto sendiri.

Peta di halaman destinasi memakai `koordinat` di `src/data.js`; destinasi baru perlu titiknya juga. Bentuk pulau di `src/peta.json` berasal dari Natural Earth (domain publik).
