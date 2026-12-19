
# CampusBites

CampusBites merupakan website yang membantu mahasiswa
menemukan tempat makan yang menyediakan layanan delivery
di sekitar Telkom University Bandung.

## menggunakan

- React JS
- Vite
- JavaScript
- CSS
- NestJS
- Prisma dan SQLite
- Vitest

## Unit Testing

Pengujian dilakukan menggunakan Vitest dengan metode
Arrange-Act-Assert pada dua fungsi JavaScript.

### Fungsi

| Fungsi | Perilaku yang diharapkan | Perilaku yang tidak diharapkan |
|---|---|---|
| searchVendors | Menampilkan data sesuai nama atau deskripsi makanan | Menampilkan data yang tidak sesuai pencarian |
| filterByCategory | Menampilkan data sesuai kategori yang dipilih | Menampilkan data dari kategori lain |

### Test Case

1. Pencarian berdasarkan nama.
2. Pencarian menggunakan huruf kapital.
3. Pencarian data yang tidak tersedia.
4. Filter kategori Minuman.
5. Filter semua kategori.
6. Filter kategori yang tidak memiliki data.

## Optimisasi Performa

Optimisasi yang diterapkan:

1. Lazy loading untuk menunda pemuatan gambar di luar layar.
2. useMemo untuk mengurangi perhitungan ulang pada pencarian
   dan filter kategori.

## Hasil Lighthouse

| Metrik | Sebelum | Sesudah |
|---|---|---|
| Performance | 64 | 53 |
| First Contentful Paint | 0.4 s | 0.4 s |
| Largest Contentful Paint | 6.1 s | 6.1 s |
| Total Blocking Time | 120 ms | 20 ms |
| Speed Index | 12.3 s | 3.3 s |
| Cumulative Layout Shift | 0 | 0.31 |

### Rekomendasi Lighthouse

- Minify JavaScript.
- Reduce unused JavaScript.
- Avoid enormous network payloads.

### Analisis Hasil

Setelah optimisasi, Total Blocking Time dan Speed Index
mengalami perbaikan. Namun, skor performa keseluruhan
menurun karena terjadi peningkatan Cumulative Layout Shift.
Website masih memerlukan optimisasi lebih lanjut agar
tampilannya lebih stabil dan waktu pemuatan lebih cepat.

## Dokumentasi

Seluruh screenshot pengujian, optimisasi performa, serta
tampilan desktop dan mobile tersedia pada folder
docs/screenshots.

## Menjalankan

1. npm install
2. npm run dev
3. npm test

Backend harus dijalankan pada localhost:3000 agar frontend
dapat mengambil data dari database.

## Repository Backend

https://github.com/napisang/campusbites-backend

## Identitas

Nama: Nuraini Nafisa Zahira

NIM: 103022400072

Kelas: SE4802
