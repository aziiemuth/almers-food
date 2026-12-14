export const metadata = {
  title: 'Ulasan & Masukan Pelanggan',
  description:
    'Kirim ulasan pembelian Almers Food Banyuwangi melalui WhatsApp atau lihat ulasan resmi pelanggan di Google Maps.',
  keywords: [
    'review almers food',
    'ulasan almers food banyuwangi',
    'review frozen food banyuwangi',
    'google maps almers food',
  ],
  alternates: {
    canonical: 'https://almersfood.web.id/review',
  },
  openGraph: {
    title: 'Ulasan & Masukan Pelanggan | Almers Food Banyuwangi',
    description:
      'Kirim ulasan pembelian Almers Food Banyuwangi atau lihat ulasan resmi di Google Maps.',
    url: 'https://almersfood.web.id/review',
    siteName: 'Almers Food Banyuwangi',
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: 'https://almersfood.web.id/foto/og-image.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Ulasan Pelanggan Almers Food Banyuwangi',
      },
      {
        url: 'https://almersfood.web.id/foto/og-image-square.jpg',
        width: 600,
        height: 600,
        type: 'image/jpeg',
        alt: 'Ulasan Pelanggan Almers Food Banyuwangi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ulasan & Masukan Pelanggan | Almers Food Banyuwangi',
    description:
      'Kirim ulasan pembelian Almers Food Banyuwangi atau lihat ulasan resmi di Google Maps.',
    images: ['https://almersfood.web.id/foto/og-image.jpg'],
  },
};

export default function Layout({ children }) {
  return children;
}
