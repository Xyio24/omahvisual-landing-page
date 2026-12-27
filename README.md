# Omah Visual LED – Landing Page

Website company profile **Omah Visual LED**, penyedia jasa sewa LED videotron untuk event indoor dan outdoor di Malang.

## Menjalankan di lokal

Butuh [Node.js](https://nodejs.org) 22.23.4 atau lebih baru.

```bash
git clone https://github.com/Xyio24/omahvisual-landing-page.git
cd omahvisual-landing-page
npm install
npm run dev
```

Buka http://localhost:3000.

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Server development, halaman ikut berubah saat file disimpan |
| `npm run build` | Membuat website siap deploy di folder `dist/` |
| `npm run preview` | Membuka hasil build di http://localhost:3000 |
| `npm run sync:rental` | Menyalin produk, harga, dan foto terbaru dari web rental |

## Status halaman

Website sedang dipindahkan bertahap ke [Astro](https://astro.build). Halaman yang belum dipindah tetap berjalan dari HTML di `public/`.

| URL | Status | File |
| --- | --- | --- |
| `/` | Astro | `src/pages/index.astro` |
| `/catalog` | Astro | `src/pages/catalog.astro` |
| `/catalog/led` | Astro | `src/pages/catalog/led.astro` |
| `/catalog/kamera` | Astro | `src/pages/catalog/kamera.astro` |
| `/about-us` | HTML lama | `public/about-us.html` |
| `/project` | HTML lama | `public/project.html` |
| `/project/<nama-project>` | HTML lama | `public/project/<nama-project>.html` |
| Halaman tidak ditemukan | HTML lama | `public/404.html` |

## Mengubah isi

| Yang diubah | File |
| --- | --- |
| Teks, foto, harga, review, dan FAQ halaman utama | `src/data/home.ts` |
| Paket dan contoh layout di katalog LED | `src/data/led.ts` |
| Nomor WhatsApp, link sosial media, menu, dan pencarian | `src/data/site.ts` |
| Warna, font, dan gaya umum | `src/styles/global.css` |
| Waktu dan bentuk efek muncul | `src/scripts/appear.ts` |

Foto disimpan di `src/assets/`. Ukuran dan formatnya dioptimalkan otomatis saat build.

## Struktur folder

```
src/
  pages/             Halaman, satu file untuk satu URL
  components/        Header, footer, dan komponen bersama
  components/home/   Bagian-bagian halaman utama
  data/              Isi website
  layouts/           Kerangka HTML dan metadata
  scripts/           Animasi bersama: smooth scroll, efek muncul, ticker, tepi robek
  assets/            Gambar dan font
public/              Disalin apa adanya ke hasil build
  *.html, project/   Halaman yang belum dipindah
  assets/            Aset halaman yang belum dipindah
  .htaccess          Aturan URL untuk Apache/LiteSpeed
scripts/             Skrip sync katalog rental
server.mjs           Server untuk `npm run preview`
```

## Katalog kamera

Produk, harga, dan foto di `/catalog/kamera` berasal dari web rental (`rental.omahvisual.com`), jadi perubahan dilakukan di sana.

- `npm run sync:rental` menyimpan data ke `src/data/rental.json` dan foto ke `src/assets/rental/`. Keduanya ikut di-commit. Foto yang sudah tersimpan tidak diunduh lagi.
- Di website yang sudah online, harga dan daftar produk juga diperbarui langsung di browser. Kalau web rental tidak bisa dihubungi, yang tampil adalah data dari sync terakhir. Ini hanya jalan di `https://omahvisual.com` karena web rental menolak domain lain, termasuk `localhost`.
- Kalau jumlah produk turun lebih dari separuh, sync berhenti supaya katalog tidak kosong karena gangguan. Untuk tetap melanjutkan: `npm run sync:rental -- --force`.
- Tombol Sewa membuka produk dan durasi yang sama di web rental.

## Animasi

Animasi memakai [Motion](https://motion.dev) dan smooth scroll memakai [Lenis](https://github.com/darkroomengineering/lenis).

- Efek muncul: tambahkan `data-appear="nama"` di elemen. Daftar nama ada di `src/scripts/appear.ts`.
- Deretan yang berjalan terus: bungkus dengan `data-ticker="kecepatan"` (piksel per detik), lalu isi di dalam `.track`. Tambahkan `data-reverse` untuk arah sebaliknya.
- Tepi robek di bawah hero digambar dengan WebGL di `src/scripts/torn-edge.ts`.
- Kalau pengunjung mengaktifkan "kurangi gerakan" di perangkatnya, animasi dimatikan.

## Yang perlu diketahui

- Form kontak dan form promo membuka WhatsApp dengan pesan yang sudah terisi. Data tidak disimpan di server.
- Feed Instagram dimuat dari FeedSpring. Kalau layanannya bermasalah, yang tampil hanya kartu profil.
- HTML lama adalah build statis Framer. JavaScript-nya mengambil alih tampilan saat halaman dibuka, jadi teks yang hanya diubah di HTML bisa kembali ke versi lama. Untuk perubahan besar, pindahkan halamannya ke Astro.
- Setelah sebuah halaman dibuat di `src/pages/`, hapus versi HTML-nya di `public/`.

## Deploy

Jalankan `npm run build`, lalu upload seluruh isi folder `dist/`, termasuk `.htaccess`, ke root domain. Website tidak bisa dipasang di subfolder.

## Aturan commit

Satu commit untuk satu perubahan, dengan pesan yang menjelaskan isinya:

```
feat: tambah halaman paket sewa
fix: perbaiki link WhatsApp di footer
docs: perbarui panduan deploy
```

## Lisensi

Proprietary. Lihat [LICENSE](LICENSE).
