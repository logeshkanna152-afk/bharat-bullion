import type { Metadata, Viewport } from 'next';
import { Newsreader, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { PreferencesProvider } from '@/components/PreferencesProvider';
import { AppShell } from '@/components/AppShell';
import { SITE_URL } from '@/lib/seo';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'TodayGoldRate — Live Gold, Silver & Platinum Rates in India, States & Cities',
  description:
    'Check live 24K, 22K, 18K Gold, Silver, and Platinum rates across India, all 36 States/UTs, and 96 cities with an automatic GST, making-charge, and old-gold deduction calculator.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    siteName: 'TodayGoldRate',
    locale: 'en_IN',
    url: SITE_URL,
    title: 'TodayGoldRate — Live Gold, Silver & Platinum Rates in India, States & Cities',
    description:
      'Live 24K, 22K, 18K Gold, Silver, and Platinum rates across India, 36 States/UTs, and 96 cities.',
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
  manifest: '/manifest.webmanifest',
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
};

export const viewport: Viewport = {
  themeColor: '#112A26',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${newsreader.variable}`}
      suppressHydrationWarning
    >
      <body>
        <PreferencesProvider>
          <AppShell>{children}</AppShell>
        </PreferencesProvider>
      </body>
    </html>
  );
}
