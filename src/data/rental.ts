// Katalog kamera. Isinya disalin dari web rental oleh `npm run sync:rental`, jangan diubah manual.
import type { Product } from '../lib/rental.js';
import data from './rental.json';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/rental/*.webp', { eager: true });
export const rentalImage = (file: string | null) => (file ? files[`../assets/rental/${file}`]?.default : undefined);

// Urutan kategori. Kategori baru dari web rental otomatis muncul di belakang.
const order = [
  'iPhone', 'Camera Mirrorless', 'Camera DSLR', 'Action Camera', 'Camera Lens', 'Lighting', 'Audio',
  'Equipment Foto/Video', 'Camera Accessories', 'Multicam Equipment', 'Proyektor',
];
const rank = (category: string) => (order.indexOf(category) + 1 || order.length + 1);

export const rentals = (data as unknown as Product[]).toSorted((a, b) => rank(a.category) - rank(b.category));
export const categories = [...new Set(rentals.map((p) => p.category))];
