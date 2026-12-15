import { formatRupiah } from './formatRupiah';

const WA_NUMBER = '6287806554701';
const DIVIDER = '------------------';

function normalizeField(value) {
  if (!value) return '';
  return String(value)
    .replace(/\s*\r?\n+\s*/g, ', ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function buildOrderLines({ name, address, note, method, items }) {
  const cleanName = normalizeField(name);
  const cleanAddress = normalizeField(address);
  const cleanNote = normalizeField(note);
  const cleanMethod = normalizeField(method) || 'Ambil di tempat';

  const lines = [];
  lines.push('*PESANAN BARU - ALMERS FOOD*');
  lines.push('');
  lines.push('*Nama:* ' + cleanName);
  lines.push('*Alamat:* ' + cleanAddress);
  lines.push('*Pengiriman:* ' + cleanMethod);
  if (cleanNote) {
    lines.push('*Catatan:* ' + cleanNote);
  }
  lines.push('');
  lines.push(DIVIDER);
  lines.push('*Detail Pesanan*');
  lines.push('');

  let total = 0;
  let totalPacks = 0;

  items.forEach((item, index) => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    totalPacks += item.qty;

    const metaParts = [];
    if (item.contents) metaParts.push(item.contents);
    if (item.selectedVariant) metaParts.push(item.selectedVariant);
    const metaSuffix = metaParts.length > 0 ? ' (' + metaParts.join(', ') + ')' : '';

    lines.push(index + 1 + '. ' + item.name + metaSuffix);
    lines.push('   ' + item.qty + ' x ' + formatRupiah(item.price) + ' = ' + formatRupiah(subtotal));
  });

  lines.push('');
  lines.push(DIVIDER);
  lines.push('*Jumlah Kemasan:* ' + totalPacks + ' pack');
  lines.push('*Total Pesanan:* ' + formatRupiah(total));
  if (cleanMethod.toLowerCase().includes('luar kota')) {
    lines.push('_(Ongkos kirim luar kota dikonfirmasi via WhatsApp)_');
  }
  lines.push('');
  lines.push('Mohon konfirmasi ketersediaan stok. Terima kasih.');

  return lines.join('\n');
}

export function generateOrderMessage({ name, address, note, method, items }) {
  return buildOrderLines({ name, address, note, method, items });
}

export function generateSingleOrderMessage({
  name,
  address,
  note,
  method = 'Ambil di tempat',
  productName,
  contents = '',
  variant,
  qty,
  price,
}) {
  return buildOrderLines({
    name,
    address,
    note,
    method,
    items: [
      {
        name: productName,
        contents,
        selectedVariant: variant || null,
        qty,
        price,
      },
    ],
  });
}

export function generateReviewMessage({ name, product, rating, reviewText }) {
  const lines = [];
  lines.push('*ULASAN PELANGGAN - ALMERS FOOD*');
  lines.push('');
  lines.push('*Nama:* ' + normalizeField(name));
  lines.push('*Produk:* ' + normalizeField(product));
  lines.push('*Penilaian:* ' + rating + ' / 5');
  lines.push('');
  lines.push(DIVIDER);
  lines.push('*Ulasan:*');
  lines.push(String(reviewText || '').trim());

  return lines.join('\n');
}

export function openWhatsApp(message) {
  const encoded = encodeURIComponent(message);
  const url = 'https://wa.me/' + WA_NUMBER + '?text=' + encoded;
  const opened = window.open(url, '_blank', 'noopener,noreferrer');
  if (!opened) {
    window.location.href = url;
  }
}
