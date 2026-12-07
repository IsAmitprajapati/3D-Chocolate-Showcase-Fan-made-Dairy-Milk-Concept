export default function manifest() {
  return {
    name: 'Dairy Milk — A 3D Chocolate Experience',
    short_name: 'Dairy Milk',
    start_url: '/',
    display: 'standalone',
    background_color: '#1a0533',
    theme_color: '#2a0757',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
