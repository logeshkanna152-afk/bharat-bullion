import type { Metadata } from 'next';
import { getMarketQuotesPayload } from '@/lib/market-sync';
import { AdminPanel } from '@/components/AdminPanel';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Spread Override & Market Sync | TodayGoldRate',
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const payload = await getMarketQuotesPayload();
  return <AdminPanel initialOverrides={payload.overrides} />;
}
