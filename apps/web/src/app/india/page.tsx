import type { Metadata } from 'next';
import { getMarketQuotesPayload } from '@/lib/market-sync';
import { LocationExplorer } from '@/components/LocationExplorer';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Gold & Silver Rates in All 36 Indian States & 96 Cities | TodayGoldRate',
  description:
    'Explore live 24K, 22K, 18K Gold, Silver, and Platinum prices across every Indian State, Union Territory, and major city.',
  alternates: { canonical: '/india' },
};

export default async function IndiaLocationsPage() {
  const payload = await getMarketQuotesPayload();

  return (
    <LocationExplorer
      stateSummaries={payload.states}
      citySummaries={payload.cities}
    />
  );
}
