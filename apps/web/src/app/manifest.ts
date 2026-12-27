import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'BharatBullion — India Gold & Silver Rates',
    short_name: 'BharatBullion',
    description:
      'Live Gold, Silver & Platinum prices across India, all states, and cities with auto-deduction calculator.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F8F9F7',
    theme_color: '#112A26',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
