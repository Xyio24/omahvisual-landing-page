// Menyalin katalog rental kamera (produk, harga, foto) ke website ini.
// Jalankan `npm run sync:rental`, lalu commit hasilnya. Foto yang sudah ada tidak diunduh lagi.
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { RENTAL_API, readCatalog } from '../src/lib/rental.js';

const dataFile = new URL('../src/data/rental.json', import.meta.url);
const imageDir = new URL('../src/assets/rental/', import.meta.url);
const force = process.argv.includes('--force');
const agent = { 'User-Agent': 'Mozilla/5.0 (compatible; katalog-sync)' };

const response = await fetch(RENTAL_API, { headers: agent, signal: AbortSignal.timeout(30_000) });
if (!response.ok) throw new Error(`API rental menjawab ${response.status}`);
const answer = await response.json();
const incoming = readCatalog(answer, (p) => p.imageUrl);

const old = await readFile(dataFile, 'utf8').then(JSON.parse, () => []);
if (!force && incoming.length < old.length / 2) {
  throw new Error(`Produk turun dari ${old.length} ke ${incoming.length}. Kalau memang benar, ulangi dengan --force`);
}

await mkdir(imageDir, { recursive: true });
const saved = new Set(await readdir(imageDir));
const failed = [];
let downloaded = 0;

/** Unduh satu foto, kecilkan, dan kembalikan nama filenya. Nama dibuat dari URL, jadi URL baru = foto baru. */
async function mirror(url) {
  const file = `${createHash('sha256').update(url).digest('hex').slice(0, 16)}.webp`;
  if (saved.has(file)) return file;
  const res = await fetch(url, { headers: agent, signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const image = await sharp(Buffer.from(await res.arrayBuffer()))
    .rotate().resize(800, 800, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
  await writeFile(new URL(`${file}.tmp`, imageDir), image);
  await rename(new URL(`${file}.tmp`, imageDir), new URL(file, imageDir));
  downloaded++;
  return file;
}

const urls = [...new Set(incoming.map((p) => p.image).filter((url) => /^https?:\/\//.test(url)))];
const files = new Map();
const queue = [...urls];
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let url; (url = queue.shift());) {
    try { files.set(url, await mirror(url)); } catch (error) { failed.push(`${url} (${error.message})`); }
  }
}));

const products = incoming.map((p) => ({
  ...p,
  // Kalau foto baru gagal diunduh, pakai foto lama
  image: files.get(p.image) ?? old.find((o) => o.id === p.id)?.image ?? null,
}));

await writeFile(dataFile, `[\n${products.map((p) => `  ${JSON.stringify(p)}`).join(',\n')}\n]\n`);

const used = new Set(products.map((p) => p.image));
const unused = [...saved].filter((file) => /^[0-9a-f]{16}\.webp$/.test(file) && !used.has(file));
await Promise.all(unused.map((file) => rm(new URL(file, imageDir))));

console.log(`${products.length} produk, ${downloaded} foto baru, ${unused.length} foto lama dihapus.`);
const empty = products.filter((p) => !p.image).map((p) => p.name);
if (empty.length) console.log(`Tanpa foto: ${empty.join(', ')}`);
if (failed.length) console.log(`Gagal diunduh:\n  ${failed.join('\n  ')}`);
