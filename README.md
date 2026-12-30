# Volleyball Tournament Bulan K3 2027

React + Vite + Tailwind CSS 4 + three.js.

## Menjalankan

Perlu Node.js 20.19+ atau 22.12+ (https://nodejs.org).

```bash
npm install     # sekali saja
npm run dev     # http://localhost:5173
npm run build   # hasil produksi di folder dist/
npm run preview # mencoba hasil build
```

## Struktur

```
public/pdf/        halaman PDF: 01-14 technical meeting, 15-32 peraturan detail (dipakai tombol Export PDF)
src/
  assets/images/   logo dan poster
  components/      layout (Slide, DeckControls, Brand) dan ui (BracketTree, Reveal, CountUp)
  data/            teks acara, tim, peraturan
  hooks/           navigasi slide, kocok tim, animasi saat terlihat
  lib/             tata letak bagan, pengacakan, pembuat PDF
  slides/          satu file per slide
  three/           adegan 3D: maskot, bola, lapangan
```

## Yang sering diubah

- Tim: `src/data/teams.js`
- Jadwal dan tempat: `src/data/event.js`
- Peraturan: `src/data/rules.js`
- Hasil undian permanen: `OFFICIAL_DRAW` di `src/data/teams.js`

Hasil kocok disimpan per browser dan per alamat. Undian yang dibuat di file .html lama
tidak otomatis muncul di localhost.

Halaman di `public/pdf/` berupa gambar. Perubahan data tidak otomatis mengubah isi PDF,
kecuali halaman bagan yang digambar ulang dari hasil undian.
