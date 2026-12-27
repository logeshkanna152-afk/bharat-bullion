import type { Metadata } from 'next';
import { getMarketQuotesPayload } from '@/lib/market-sync';
import { AlertsPanel } from '@/components/AlertsPanel';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Gold & Silver Price Alerts | TodayGoldRate',
};

export default async function AlertsPage() {
  const payload = await getMarketQuotesPayload();
  return <AlertsPanel citySummaries={payload.cities} />;
}
