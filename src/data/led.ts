// Isi halaman /catalog/led
import custom from '../assets/catalog/paket-custom.jpg';
import konser36 from '../assets/catalog/paket-konser-36.jpg';
import pilar from '../assets/catalog/paket-5x3-pilar.jpg';
import indoor from '../assets/catalog/paket-12x4-indoor.jpg';
import besar from '../assets/catalog/paket-120-sqm.jpg';
import vj from '../assets/catalog/jasa-vj.png';

export const packages: { name: string; detail?: string; text: string; image: ImageMetadata }[] = [
  { name: 'Paket LED Display', detail: '/ Videotron', text: 'Harga custom dapat berubah-ubah menyesuaikan ukuran dan kebutuhan.', image: custom },
  { name: 'Paket Konser 36 SQM', text: 'Solusi LED Videotron 36 SQM untuk konser, festival, dan live performance dengan tampilan visual yang jernih, terang, dan profesional.', image: konser36 },
  { name: 'Paket LED 5x3 M - Pilar 1x3 M', detail: 'Kanan Kiri + Panggung', text: 'LED utama 5×3 meter dilengkapi 2 pilar 1×3 meter, ideal untuk berbagai kebutuhan event.', image: pilar },
  { name: 'Paket LED 12x4 Indoor', detail: 'Rigging - Level 1 Meter', text: 'LED Indoor 12×4 meter, ideal untuk seminar, konferensi, konser, dan corporate event', image: indoor },
  { name: 'Paket 120 SQM', detail: '(Kirim Seluruh Indonesia)', text: 'Special Price paket besar silakan hubungi kami, dijamin unit terawat dan crew profesional.', image: besar },
  { name: 'Jasa Profesional', detail: 'Visual Jockey', text: 'Layanan VJ untuk mengontrol dan menampilkan konten visual selama acara', image: vj },
];

const layouts = import.meta.glob<{ default: ImageMetadata }>('../assets/catalog/layout-3d-*.jpg', { eager: true });
export const layout3d = Object.keys(layouts).sort().map((path) => layouts[path].default);
