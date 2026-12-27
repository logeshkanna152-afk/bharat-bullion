import type { Metadata, Viewport } from 'next';
import './globals.css';
import { PreferencesProvider } from '@/components/PreferencesProvider';
import { AppShell } from '@/components/AppShell';

export const metadata: Metadata = {
  title: 'BharatBullion — Live Gold, Silver & Platinum Rates in India, States & Cities',
  description:
    'Check live 24K, 22K, 18K Gold, Silver, and Platinum rates across India, all 36 States/UTs, and 90+ cities with an automatic GST, making-charge, and old-gold deduction calculator.',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
};

export const viewport: Viewport = {
  themeColor: '#090b10',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body>
        <PreferencesProvider>
          <AppShell>{children}</AppShell>
        </PreferencesProvider>
      </body>
    </html>
  );
}
