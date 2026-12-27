// Semua teks dan gambar halaman utama. Untuk mengubah isi, cukup edit file ini.
import type { ImageMetadata } from 'astro';
import preston from '../assets/projects/preston-malang.jpg';
import nobar from '../assets/projects/nobar-plaza-begawan.jpg';
import makKun from '../assets/projects/mak-kun-malang.jpg';
import royalWedding from '../assets/projects/royal-wedding.jpg';
import karnaval from '../assets/projects/karnaval.jpg';
import guyonWaton from '../assets/projects/guyon-waton.jpg';
import budiDoremi from '../assets/projects/budi-doremi.jpg';
import eksternalVaganza from '../assets/projects/eksternal-vaganza.jpg';
import royalWedding2 from '../assets/projects/royal-wedding-2.jpg';
import dalboFest from '../assets/projects/dalbo-fest.jpg';
import videoHarum from '../assets/projects/video-harum-friends.webp';
import videoFisteria from '../assets/projects/video-fisteria-tulus.webp';
import videoNovie from '../assets/projects/video-after-novie.webp';
import p39Lite from '../assets/home/qiangli-p39-lite.png';
import p39Saga from '../assets/home/qiangli-p39-saga.png';
import p26Lrs from '../assets/home/unilumin-p26-lrs.png';
import step1 from '../assets/home/step-1-konsultasi.png';
import step2 from '../assets/home/step-2-layout-3d.png';
import step3 from '../assets/home/step-3-pelunasan.png';

// Kartu foto di hero, urut dari kiri.
// `desktop` dan `mobile` = [geser x, geser y, putaran derajat] dari titik tengah. Tanpa `mobile`, kartu tidak tampil di HP.
type Spot = [x: number, y: number, rotate: number];
interface Pin { text: string; tone: 'blue' | 'gray'; on: 'desktop' | 'mobile' }
export const heroCards: {
  image: ImageMetadata; alt: string; href: string; desktop: Spot; mobile?: Spot; pins?: Pin[];
}[] = [
  { image: preston, alt: 'Layar LED di Preston Malang', href: '/project/preston-malang', desktop: [-334, 16, -7] },
  { image: nobar, alt: 'Nobar di Plaza Begawan', href: '/project/nobar-at-plaza-begawan', desktop: [-217, -12, -8], pins: [{ text: 'Nobar at Plaza Begawan', tone: 'blue', on: 'desktop' }] },
  { image: makKun, alt: 'Layar LED di Mak Kun Malang', href: '/project/mak-kun-malang', desktop: [-108, 0, -5] },
  { image: royalWedding, alt: 'Royal Wedding', href: '/project/royal-wedding', desktop: [0, 0, 0], mobile: [0, 0, 0], pins: [{ text: 'Royal Wedding', tone: 'blue', on: 'mobile' }] },
  { image: karnaval, alt: 'Karnaval', href: '/project/karnaval', desktop: [100, 0, 6], mobile: [-95, 0, -5] },
  { image: guyonWaton, alt: 'Konser Guyon Waton', href: '/project/bnn-guyon-waton', desktop: [201, 7, 7] },
  { image: budiDoremi, alt: 'Konser Budi Doremi', href: '/project/budi-doremi', desktop: [306, 8, 14], mobile: [97, 16, 14], pins: [{ text: 'Konser Budi Doremi', tone: 'gray', on: 'desktop' }, { text: 'Konser', tone: 'gray', on: 'mobile' }] },
];

export const whyUs = {
  intro: [
    'Omah Visual LED adalah partner terpercaya untuk kebutuhan visual event dengan hasil yang profesional dan berkelas.',
    'Butuh LED screen yang tajam dan tim yang siap handle acara kamu? Kami melayani berbagai event—dari konser hingga corporate dan kampus—dengan LED indoor & outdoor berkualitas.',
  ],
  points: [
    'Berpengalaman di event skala kecil hingga besar',
    'Visual LED jernih, stabil, dan presisi warna',
    'Tim teknis sigap & profesional di lapangan',
    'Support full dari setup sampai breakdown',
    'Perawatan rutin untuk performa optimal',
    'Mampu menangani pemasangan skala besar hingga 300 Sqm',
  ],
  outro:
    'Dengan Omah Visual LED, kamu gak cuma sewa layar, tapi juga dapat partner yang siap support dari awal sampai akhir. Yuk, wujudkan event yang lebih standout bersama kami!',
};

const clientImages = import.meta.glob<{ default: ImageMetadata }>('../assets/clients/*.webp', { eager: true });
const clientNames = [
  'Singham Multimedia', 'Lunar', 'Backstage', 'Dinamika Multimedia Equipment', 'Garuda',
  'Max Production', "D'Production", 'Logo klien', 'Logo klien',
];
export const clients = clientNames.map((name, i) => ({
  name,
  image: clientImages[`../assets/clients/client-${i + 1}.webp`].default,
}));

/** ID feed Instagram di FeedSpring */
export const instagramFeedId = 'inst_M0zDXVOr0cz4Ciy7kcnhJ';

// Isi `youtube` untuk video, atau `href` untuk foto yang membuka halaman project.
export const featuredProjects: {
  title: string; image: ImageMetadata; youtube?: string; href?: string;
}[] = [
  { title: 'Harum & Friends', image: videoHarum, youtube: 'rO5DljSLFvg' },
  { title: 'Eksternal Vaganza', image: eksternalVaganza },
  { title: 'Fisteria - Tulus', image: videoFisteria, youtube: 'rdb-eEqLaJE' },
  { title: 'Royal Wedding', image: royalWedding2, href: '/project/royal-wedding' },
  { title: 'After Novie', image: videoNovie, youtube: 'E4rZAfrJjt0' },
  { title: 'Dalbo Fest', image: dalboFest, href: '/project/dalbofest-malang' },
];

const defaultSpecs = [
  'Module Size: 25 x 25 cm',
  'Cabinet Size: 100 x 100 cm',
  'Indoor Cabinet Size: 50 x 50 cm',
  'Brightness: ≥ 5000 Nits',
  'Refresh Rate: 4200 Hz',
  'Curve & Corner: -5° +5° & 45°',
];
export const products = [
  { name: 'Qiang Li P3.9 Lite - Outdoor/Indoor', image: p39Lite, specs: defaultSpecs, price: 'Mulai Dari Rp. 500.000' },
  { name: 'Qiang Li P3.9 Saga - Outdoor/Indoor', image: p39Saga, specs: defaultSpecs, price: 'Mulai Dari Rp. 500.000' },
  { name: 'Unilumin Lampro P2.6 LRS - Indoor', image: p26Lrs, specs: defaultSpecs, price: 'Mulai Dari Rp. 500.000' },
];

const reviewImages = import.meta.glob<{ default: ImageMetadata }>('../assets/reviews/*.{png,webp}', { eager: true });
const avatar = (n: number) => {
  const key = Object.keys(reviewImages).find((k) => k.includes(`review-${String(n).padStart(2, '0')}.`));
  if (!key) throw new Error(`Foto review ${n} tidak ada di src/assets/reviews`);
  return reviewImages[key].default;
};
export const reviews = [
  { name: 'Saturnue.4', role: 'Vendor', avatar: avatar(1), text: 'pelayanan bagus, responsif banget dan juga barangnya masih bagus semua. jadi aman dan ga usah ragu buat ke omahvisual' },
  { name: 'Audrey', role: 'Customer', avatar: avatar(2), text: 'Unitnya terawat, pilihan alatnya lengkap, dan adminnya fast response. Harga juga masih ramah di kantong. Cocok buat pelajar dan segala kalangan. Sangat recommended.' },
  { name: 'Kiara Gavrilla', role: 'Customer', avatar: avatar(3), text: 'Sewa di Omah Visual beneran worth it. Peralatannya lengkap, kondisi kamera masih sangat bagus, dan hasil foto/video memuaskan. Pelayanannya juga ramah, cepat respon, dan...' },
  { name: 'genesis beauty hananta', role: 'Customer', avatar: avatar(4), text: 'kemarin sewa kamera untuk event disinii, gacorr kameranyaaaa, harganya terjangkau bgt apalagi buat pelajarr, lovlov 😍😍' },
  { name: 'rioadi 0618', role: 'Customer', avatar: avatar(5), text: 'pelayanan bagus, responsif banget dan juga barangnya masih bagus semua. jadi aman dan ga usah ragu buat ke omahvisual' },
  { name: 'Charlin Puspa', role: 'Customer', avatar: avatar(6), text: 'Pelayanan dan fasilitas sangat bagus, cocok buat yang lagi nyari tempat sewa kamera, dll. pilihan kameranya juga lengkap banget dengan harga terjangkau, sangat recommended 🤩' },
  { name: 'Revin JR', role: 'Videographer', avatar: avatar(7), text: 'Tempat penyewaan terbaik sih, langganan untuk acara apapun, kualitas barang juga mantap, pelayanan terbaik, harga juga ramah dikantong, mantap sukses terus omah visual' },
  { name: 'Fahri Ahmad Abdul Wahab', role: 'Customer', avatar: avatar(8), text: 'Tempat sewa keren banget.. Semua tersedia.. Diskonnya juga ada.. Pokoknya rekomen banget buat sewa properti kamera...' },
  { name: 'Bernike yizliaaa Santoso', role: 'Customer', avatar: avatar(9), text: 'harga persewaan kamera dll terjangkau sekali,para karyawan nya juga sangat ramah terima kasih omah visual' },
  { name: 'Desinta_ Wulan', role: 'Customer', avatar: avatar(10), text: 'Bagus sekali dan tidak nyesel nyewa disiniiii' },
];

// Angka berjalan dari `from` ke `to` saat terlihat
export const stats = [
  { from: 0, to: 15, decimals: 0, suffix: 'k+', label: 'Customer Puas' },
  { from: 10, to: 100, decimals: 1, suffix: '%', label: 'Berikan Pelayanan Terbaik' },
  { from: 1, to: 35, decimals: 0, suffix: 'k+', label: 'Total Followers' },
];

export const steps = [
  { icon: 'whatsappSolid', title: 'Konsultasi via WA or Meeting!', titleMobile: undefined, text: 'Konsultasi tentang kebutuhan LED Anda dan jadwalkan tanggal acara yang akan dilaksanakan.', image: step1 },
  { icon: 'timerSolid', title: 'Layout 3D (apabila dibutuhkan)', titleMobile: undefined, text: 'Setelah memenuhi peralatan, konfirmasi, kami akan memberi info harga dan cara pembayaran.', image: step2 },
  { icon: 'checkSolid', title: 'Pemasangan, Eksekusi Acara & Pelunasan', titleMobile: 'Pelunasan & Ambil peralatan', text: 'Setelah pembayaran, segala proses siap dieksekusi oleh tim Omah Visual. Dari pemasangan, pelaksanaan hingga selesai acara.', image: step3 },
] as const;

export const projectTypes = ['Event Konser', 'Event Wedding', 'Event Gathering', 'Event Outdoor'];

const caraSewa = {
  before: 'Cara menyewa LED di Omah Visual sangat mudah:',
  ordered: true,
  list: [
    'Hubungi tim kami melalui WhatsApp / kontak yang tersedia',
    'Sampaikan kebutuhan Anda (tanggal acara, lokasi, ukuran LED, dan durasi penggunaan)',
    'Tim kami akan memberikan rekomendasi serta penawaran terbaik',
    'Setelah deal, lakukan pembayaran DP sebagai tanda jadi',
    'Tim kami akan melakukan instalasi sesuai jadwal acara Anda',
  ],
};
export const faqs: {
  question: string; before: string; list: string[]; after?: string; ordered?: boolean; lead?: string;
}[] = [
  { question: 'Bagaimana cara menyewa LED dari Omah Visual LED?', ...caraSewa },
  // TODO: jawaban ini masih sama dengan pertanyaan pertama, ganti dengan syarat sewa yang sebenarnya.
  { question: 'Apa syarat untuk sewa LED di Omah Visual LED?', ...caraSewa },
  {
    question: 'Apakah harga tersebut sudah include jasa pasang?',
    before: 'Ya, harga yang kami berikan umumnya sudah termasuk jasa instalasi (pasang) dan bongkar LED oleh tim profesional kami.',
    lead: 'Namun, untuk kondisi tertentu seperti:',
    list: ['Lokasi luar kota', 'Akses yang sulit', 'Kebutuhan teknis tambahan'],
    after: 'akan ada penyesuaian biaya yang akan diinformasikan di awal secara transparan.',
  },
  {
    question: 'Apakah ada ongkos kirim apabila kirim di luar Malang?',
    before: 'Ya, untuk pengiriman dan instalasi di luar Malang akan dikenakan biaya tambahan.',
    lead: 'Biaya tersebut menyesuaikan dengan:',
    list: ['Jarak lokasi acara', 'Akses pengiriman', 'Kebutuhan teknis di lapangan'],
    after: 'Namun, semua biaya akan kami informasikan di awal secara transparan, jadi tidak ada biaya tersembunyi.',
  },
  {
    question: 'Apakah ada jasa layout 3D untuk event yang diinginkan?',
    before: 'Ya, kami menyediakan layanan desain layout 3D untuk membantu Anda memvisualisasikan setup LED sesuai konsep acara.',
    lead: 'Dengan layout 3D ini, Anda bisa:',
    list: ['Melihat gambaran tampilan LED sebelum hari H', 'Menyesuaikan ukuran, posisi, dan desain panggung', 'Memastikan hasil sesuai ekspektasi'],
    after: 'Layanan ini dapat disesuaikan dengan kebutuhan event Anda.',
  },
  {
    question: 'Apakah bisa sewa di luar Jawa?',
    before: 'Bisa. Omah Visual melayani penyewaan LED untuk luar Jawa.',
    lead: 'Namun, akan ada beberapa penyesuaian seperti:',
    list: ['Biaya transportasi dan logistik', 'Akomodasi tim', 'Waktu persiapan yang lebih panjang'],
    after: 'Tim kami akan membantu mengatur semuanya agar tetap efisien dan sesuai dengan kebutuhan acara Anda.',
  },
];
