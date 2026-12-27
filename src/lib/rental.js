// Dipakai oleh scripts/sync-rental.mjs dan halaman katalog kamera, supaya bentuk datanya sama.

export const RENTAL_SITE = 'https://rental.omahvisual.com/katalog/';
export const RENTAL_API = 'https://rental.omahvisual.com/omah-api/api.php?action=catalog.list&limit=all';

/**
 * @typedef {{ id: string, name: string, category: string, description: string[], included: string[], image: string | null, prices: [jam: number, harga: number][] }} Product
 */

/** Ubah jawaban API menjadi daftar produk. `imageOf` menentukan foto yang dipakai. */
export function readCatalog({ ok, data }, imageOf) {
  if (!ok || !data?.products?.length || data.hasMore) throw new Error('Data katalog dari API tidak lengkap');
  const text = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();
  return data.products
    .filter((p) => p.productId && p.name && p.prices?.length)
    .map((p) => /** @type {Product} */ ({
      id: p.productId,
      name: text(p.name),
      category: text(p.category),
      description: text(p.description).split('|').map(text).filter(Boolean),
      // Tanda * di awal adalah catatan, misalnya "*Already Cleaned"
      included: (p.includedItems ?? []).map(text).filter((item) => item && !item.startsWith('*')),
      image: imageOf(p),
      prices: p.prices.map((x) => [x.durationHours, x.price]).sort((a, b) => a[0] - b[0]),
    }))
    .sort((a, b) => a.name.localeCompare(b.name, 'id', { numeric: true }));
}

/** Link yang langsung membuka produk dan durasinya di web rental */
export const rentUrl = (id, hours) => `${RENTAL_SITE}?${new URLSearchParams({ produk: id, durasi: String(hours) })}`;

export const rupiah = (price) => `Rp ${price.toLocaleString('id-ID')}`;
