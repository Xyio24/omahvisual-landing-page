// Dipakai halaman lama (HTML di public/): link ke beranda dibuka dengan memuat ulang,
// supaya yang tampil beranda versi Astro, bukan versi lama yang tersimpan di JavaScript Framer.
addEventListener('click', (event) => {
  const link = event.target instanceof Element && event.target.closest('a[href]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
  const url = new URL(link.href, location.href);
  if (url.origin !== location.origin || !['/', '/catalog'].includes(url.pathname)) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  location.assign(url.href);
}, true);
