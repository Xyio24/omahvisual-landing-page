// Kontak, link, dan navigasi yang dipakai di seluruh website.

/** Nomor WhatsApp dengan kode negara, tanpa tanda + */
export const phones = {
  adminLed: '6281333445597',
  adminRental: '6282330682323',
};

export const wa = (phone: string, text?: string) =>
  `https://wa.me/${phone}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

/** Nomor tujuan form kontak dan form promo */
export const formPhone = phones.adminRental;

export const site = {
  name: 'Omah Visual LED',
  title: 'Omah Visual LED - Rental VideoTron Malang | Sewa LED Malang | Sewa Kebutuhan Event',
  description:
    'Jasa sewa LED Videotron profesional untuk event indoor & outdoor. Omah Visual LED menyediakan LED screen P3.9 & P2.6 berkualitas tinggi, didukung tim ahli dan pengalaman 1500+ event.',
  ogImage: '/assets/media/K0NhqAhyY4W41hAJr9ozYZAYZN8.png',
  favicon: '/assets/media/RUO67DccA87FV0ry1FLlHWUQJE.png',
  email: 'omahvisualkamstu@gmail.com',
  copyright: 'Omah Visual - Rental & Sewa Kamera, Iphone, VideoTron Malang',
};

export const links = {
  instagramLed: 'https://www.instagram.com/omahvisual.led',
  instagramKamera: 'https://www.instagram.com/omahvisualkamera',
  tiktok: 'https://www.tiktok.com/@omahvisualkamera',
  youtube: 'https://www.youtube.com/@omahvisualkamera7481/',
  websiteKamera: 'https://omahvisualkamera.com',
  lokasi: 'https://share.google/BBgVa0hakATnmGGeS',
  mapsGudangLed: 'https://maps.app.goo.gl/ReF52hEUs4v69q2Z6',
  mapsRental: 'https://maps.app.goo.gl/SiDhWNZUSAVyPJgu8',
  googleReviews:
    'https://www.google.com/search?q=Omah+Visual+Kamera+Rental+Sewa+Kamera+dan+Iphone+Malang+Reviews',
};

export const mapEmbeds = [
  {
    title: 'Peta lokasi Omah Visual Kamera',
    src: 'https://maps.google.com/maps?q=Omah%20Visual%20Kamera%20%2C%20Rental%20%7C%20Sewa%20Kamera%20dan%20Iphone%20Malang&z=15&output=embed',
  },
  {
    title: 'Peta lokasi Gudang Utama Omah Visual LED',
    src: 'https://maps.google.com/maps?q=gudang%20utama%20omah%20visual%20led&z=15&output=embed',
  },
];

export const nav = [
  { label: 'Catalog', href: '/catalog' },
  { label: 'Project', href: '/project' },
  { label: 'Contact', href: '/#contact' },
  { label: 'About Us', href: '/about-us' },
];

/** Halaman yang muncul di pencarian */
export const searchPages = [
  { title: 'Beranda', href: '/', keywords: 'home sewa led videotron malang' },
  { title: 'Katalog LED Videotron', href: '/catalog', keywords: 'harga paket sewa konser wedding spesifikasi layout 3d' },
  { title: 'Project', href: '/project', keywords: 'event portofolio konser' },
  { title: 'About Us', href: '/about-us', keywords: 'tentang kami perusahaan' },
  { title: 'FAQ', href: '/#faq', keywords: 'pertanyaan syarat cara sewa ongkos kirim' },
  { title: 'Kontak', href: '/#contact', keywords: 'whatsapp alamat admin' },
  { title: 'Guyon Waton', href: '/project/bnn-guyon-waton', keywords: 'konser bnn' },
  { title: 'Karnaval', href: '/project/karnaval', keywords: 'outdoor' },
  { title: 'Budi Doremi', href: '/project/budi-doremi', keywords: 'konser' },
  { title: 'Royal Wedding', href: '/project/royal-wedding', keywords: 'pernikahan nikah' },
  { title: 'Mak Kun Malang', href: '/project/mak-kun-malang', keywords: '' },
  { title: 'Fisteria', href: '/project/fisteria', keywords: 'konser tulus' },
  { title: 'Preston Malang', href: '/project/preston-malang', keywords: '' },
  { title: 'Dalbo Fest Malang', href: '/project/dalbofest-malang', keywords: 'konser festival' },
  { title: 'Honda Modification at AADK with Sal', href: '/project/honda-modification-at-aadk-with-sal', keywords: 'konser motor' },
  { title: 'Nobar at Plaza Begawan', href: '/project/nobar-at-plaza-begawan', keywords: 'nonton bareng bola' },
  { title: 'Groundbreaking Ceremony KT&G', href: '/project/gourndbreaking-ceremony-kt-g', keywords: 'corporate' },
];
