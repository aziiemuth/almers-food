import { Cormorant, Poppins, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import StyledComponentsRegistry from '@/lib/registry';
import ClientLayout from '@/components/ClientLayout';
import JsonLd from '@/components/JsonLd';
import { SpeedInsights } from '@vercel/speed-insights/next';

const cormorant = Cormorant({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://almersfood.web.id'),
  title: {
    default: 'Almers Food Banyuwangi | Frozen Food Homemade & Halal',
    template: '%s | Almers Food',
  },
  description:
    'Toko dan produsen frozen food rumahan di Banyuwangi. Tersedia Roti Maryam, Pastel, Kroket, Samosa, Brota, dan Lumpur Kenari yang higienis dan halal.',
  keywords: [
    'almers food',
    'almers food banyuwangi',
    'frozen food banyuwangi',
    'toko frozen food banyuwangi',
    'jual frozen food banyuwangi',
    'frozen food murah banyuwangi',
    'frozen food rumahan banyuwangi',
    'makanan beku banyuwangi',
    'roti maryam banyuwangi',
    'pastel frozen banyuwangi',
    'kroket frozen banyuwangi',
    'samosa frozen banyuwangi',
    'snack beku banyuwangi',
    'kuliner banyuwangi',
    'oleh-oleh banyuwangi',
    'pesan frozen food banyuwangi',
  ],
  authors: [{ name: 'Almers Food' }],
  creator: 'Almers Food',
  publisher: 'Almers Food',
  alternates: {
    canonical: 'https://almersfood.web.id',
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: '/menu.svg',
    apple: '/menu.svg',
  },
  verification: {
    google: 'jz_P257ZLIAhDUsXhwB_6RkLAvpiDExfsxjpLKUyMHM',
  },
  openGraph: {
    title: 'Almers Food Banyuwangi | Frozen Food Homemade & Halal',
    description:
      'Toko dan produsen frozen food rumahan di Banyuwangi. Tersedia Roti Maryam, Pastel, Kroket, Samosa, Brota, dan Lumpur Kenari yang higienis dan halal.',
    url: 'https://almersfood.web.id',
    siteName: 'Almers Food Banyuwangi',
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: 'https://almersfood.web.id/foto/og-image.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Almers Food Banyuwangi - Toko Frozen Food Homemade di Banyuwangi',
      },
      {
        url: 'https://almersfood.web.id/foto/og-image-square.jpg',
        width: 600,
        height: 600,
        type: 'image/jpeg',
        alt: 'Almers Food Banyuwangi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Almers Food Banyuwangi | Frozen Food Homemade & Halal',
    description:
      'Frozen food rumahan dari Lateng, Banyuwangi. Siap masak kapan saja dan aman kirim ke luar kota.',
    images: ['https://almersfood.web.id/foto/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  other: {
    'geo.region': 'ID-JI',
    'geo.placename': 'Banyuwangi, Jawa Timur',
    'geo.position': '-8.201557;114.378705',
    ICBM: '-8.201557, 114.378705',
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${cormorant.variable} ${poppins.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <JsonLd />
        <StyledComponentsRegistry>
          <ClientLayout>{children}</ClientLayout>
        </StyledComponentsRegistry>
        <SpeedInsights />
      </body>
    </html>
  );
}
