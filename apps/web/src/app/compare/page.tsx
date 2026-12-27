import type { Metadata } from 'next';
import { getMarketQuotesPayload } from '@/lib/market-sync';
import { CompareCities } from '@/components/CompareCities';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Compare Gold & Silver Prices Across Indian Cities | BharatBullion',
};

export default async function ComparePage() {
  const payload = await getMarketQuotesPayload();
  return <CompareCities citySummaries={payload.cities} />;
}
