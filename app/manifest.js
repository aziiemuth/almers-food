export default function manifest() {
  return {
    name: 'Almers Food Banyuwangi',
    short_name: 'Almers Food',
    description:
      'Toko frozen food rumahan di Banyuwangi. Roti Maryam, Pastel, Kroket, Samosa, Brota, dan Lumpur Kenari yang higienis dan halal.',
    start_url: '/',
    display: 'standalone',
    background_color: '#050505',
    theme_color: '#050505',
    lang: 'id',
    orientation: 'portrait',
    icons: [
      {
        src: '/menu.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any maskable',
      },
    ],
    categories: ['food', 'shopping'],
    dir: 'ltr',
  };
}
