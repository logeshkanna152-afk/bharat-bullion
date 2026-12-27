import type { Metadata } from 'next';
import { getMarketQuotesPayload } from '@/lib/market-sync';
import { CompareCities } from '@/components/CompareCities';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Compare Gold & Silver Prices Across Indian Cities | TodayGoldRate',
  description:
    'Compare live 24K, 22K, 18K gold, silver, and platinum prices side-by-side across Indian cities.',
  alternates: { canonical: '/compare' },
};

export default async function ComparePage() {
  const payload = await getMarketQuotesPayload();
  return <CompareCities citySummaries={payload.cities} />;
}
