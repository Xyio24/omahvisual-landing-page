# Omah Visual LED – Landing Page

Website company profile **Omah Visual LED**, penyedia jasa sewa LED videotron untuk event indoor dan outdoor di Malang.

## Menjalankan di lokal

Butuh [Node.js](https://nodejs.org) 18 atau lebih baru. Tidak ada dependency yang perlu di-install.

```bash
git clone https://github.com/Xyio24/omahvisual-landing-page.git
cd omahvisual-landing-page
npm run dev
```

Buka http://localhost:3000. Untuk memakai port lain, set environment variable `PORT`.

## Halaman

| URL | File |
| --- | --- |
| `/` | `public/index.html` |
| `/about-us` | `public/about-us.html` |
| `/project` | `public/project.html` |
| `/project/<nama-project>` | `public/project/<nama-project>.html` |
| `/catalog` | `public/catalog.html` |
| Halaman tidak ditemukan | `public/404.html` |

## Struktur folder

```
public/            Isi website, folder inilah yang di-deploy
  assets/images/   Gambar (akhiran -s512, -s1024, dst. adalah versi kecilnya)
  assets/fonts/    Font
  assets/js/       JavaScript hasil build Framer
  assets/icons/    Ikon Phosphor
  assets/media/    Media lain
  assets/cms/      Data project untuk JavaScript
  .htaccess        Aturan URL untuk Apache/LiteSpeed
server.mjs         Server lokal untuk development
```

## Yang perlu diketahui sebelum mengedit

- Halaman ini adalah build statis Framer (React). File di `assets/js/` sudah di-minify dan tidak dimaksudkan untuk diedit manual.
- Konten ada di dua tempat: HTML dan JavaScript. Saat halaman dibuka, JavaScript mengambil alih tampilan, jadi teks yang hanya diubah di HTML bisa kembali ke versi lama.
- Data project tersimpan dalam format biner di `assets/cms/`.
- Form kontak mengirim data ke layanan form Framer, lalu mengarahkan pengunjung ke WhatsApp.
- Feed Instagram (FeedSpring), video YouTube, dan Google Maps dimuat dari layanan aslinya, jadi butuh koneksi internet.

## Deploy

Upload seluruh isi folder `public/`, termasuk `.htaccess`, ke root domain. Path aset diawali `/assets/`, jadi website tidak bisa dipasang di subfolder.

## Aturan commit

Satu commit untuk satu perubahan, dengan pesan yang menjelaskan isinya:

```
feat: tambah halaman paket sewa
fix: perbaiki link WhatsApp di footer
docs: perbarui panduan deploy
```

## Lisensi

Proprietary. Lihat [LICENSE](LICENSE).
