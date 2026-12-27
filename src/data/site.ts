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
  { title: 'Omah Visual LED - Rental VideoTron Malang | Sewa LED Malang | Sewa Kebutuhan Event', href: '/', keywords: 'beranda home' },
  { title: 'Katalog LED Videotron', href: '/catalog', keywords: 'catalog harga paket sewa konser wedding spesifikasi layout 3d' },
  { title: 'Project', href: '/project', keywords: 'event led portofolio konser' },
  { title: 'CV. HAN MEDIA TEKINDO', href: '/about-us', keywords: 'about us tentang kami perusahaan omah visual led' },
  { title: 'Groundbreaking Ceremony KT&G', href: '/project/gourndbreaking-ceremony-kt-g', keywords: 'led corporate' },
  { title: 'Nobar At Plaza Begawan', href: '/project/nobar-at-plaza-begawan', keywords: 'led nonton bareng bola' },
  { title: 'Honda Modification at AADK with Sal', href: '/project/honda-modification-at-aadk-with-sal', keywords: 'led konser motor' },
  { title: 'DalboFest Malang', href: '/project/dalbofest-malang', keywords: 'led konser festival dalbo fest' },
  { title: 'Preston Malang', href: '/project/preston-malang', keywords: 'led' },
  { title: 'Externalvaganza - Budi Doremi', href: '/project/budi-doremi', keywords: 'led konser eksternal vaganza' },
  { title: 'Royal Wedding', href: '/project/royal-wedding', keywords: 'led pernikahan nikah' },
  { title: 'BNN - Guyon Waton', href: '/project/bnn-guyon-waton', keywords: 'led konser' },
  { title: 'Fisteria', href: '/project/fisteria', keywords: 'led konser tulus' },
  { title: 'Mak Kun Malang', href: '/project/mak-kun-malang', keywords: 'led' },
  { title: 'Karnaval', href: '/project/karnaval', keywords: 'led outdoor' },
];
