import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'BharatBullion — India Gold & Silver Rates',
    short_name: 'BharatBullion',
    description:
      'Live Gold, Silver & Platinum prices across India, all states, and cities with auto-deduction calculator.',
    start_url: '/',
    display: 'standalone',
    background_color: '#090b10',
    theme_color: '#f59e0b',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
