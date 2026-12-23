import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Canasa Technologies',
    short_name: 'Canasa',
    description: 'Website development, custom software and maintenance for businesses in the US and UK.',
    start_url: '/',
    display: 'browser',
    background_color: '#FFFFFF',
    theme_color: '#035063',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
