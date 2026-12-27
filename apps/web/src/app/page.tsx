import { getMarketQuotesPayload } from '@/lib/market-sync';
import { MetalDashboard } from '@/components/MetalDashboard';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const payload = await getMarketQuotesPayload({ days: 365 });

  return (
    <MetalDashboard
      initialQuote={payload.india}
      initialHistory={payload.history}
      stateSummaries={payload.states}
      citySummaries={payload.cities}
    />
  );
}
