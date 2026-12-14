export const metadata = {
  title: 'Tentang Kami | Dapur Frozen Food Homemade Banyuwangi',
  description:
    'Kenali dapur Almers Food di Lateng, Banyuwangi. Proses pembuatan homemade, standar higienis dan halal, serta pengemasan aman untuk pengiriman antarkota.',
  keywords: [
    'tentang almers food',
    'almers food banyuwangi',
    'frozen food rumahan banyuwangi',
    'produsen frozen food banyuwangi',
    'usaha frozen food banyuwangi',
    'frozen food homemade banyuwangi',
  ],
  alternates: {
    canonical: 'https://almersfood.web.id/tentang',
  },
  openGraph: {
    title: 'Tentang Kami | Almers Food Banyuwangi',
    description:
      'Kenali dapur Almers Food di Lateng, Banyuwangi. Proses pembuatan homemade, standar higienis dan halal, serta pengemasan antarkota.',
    url: 'https://almersfood.web.id/tentang',
    siteName: 'Almers Food Banyuwangi',
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: 'https://almersfood.web.id/foto/og-image.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Tentang Almers Food Banyuwangi',
      },
      {
        url: 'https://almersfood.web.id/foto/og-image-square.jpg',
        width: 600,
        height: 600,
        type: 'image/jpeg',
        alt: 'Tentang Almers Food Banyuwangi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tentang Kami | Almers Food Banyuwangi',
    description:
      'Kenali dapur Almers Food di Lateng, Banyuwangi. Homemade, higienis, halal, dan siap kirim ke luar kota.',
    images: ['https://almersfood.web.id/foto/og-image.jpg'],
  },
};

export default function Layout({ children }) {
  return children;
}
