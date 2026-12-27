import type { Metadata } from 'next';
import { getMarketQuotesPayload } from '@/lib/market-sync';
import { MetalDashboard } from '@/components/MetalDashboard';
import { SeoFaqSection } from '@/components/SeoFaqSection';
import { formatInrShort, formatIstDate } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const payload = await getMarketQuotesPayload({ days: 7 });
  const dateStr = formatIstDate(payload.india.updatedAt);
  const g24 = formatInrShort(payload.india.gold['24K'].per1g);
  const g22 = formatInrShort(payload.india.gold['22K'].per1g);
  const s1kg = formatInrShort(payload.india.silver['999'].per1kg);

  return {
    title: `Gold Rate Today in India (${dateStr}): 24K ${g24}/g, 22K ${g22}/g | TodayGoldRate`,
    description: `Live gold & silver rate today in India (${dateStr}): 24K gold ${g24}/g, 22K gold ${g22}/g, silver ${s1kg}/kg across 36 states & 96 cities with GST and old-gold deduction calculator.`,
    alternates: { canonical: '/' },
  };
}

export default async function HomePage() {
  const payload = await getMarketQuotesPayload({ days: 365 });

  return (
    <>
      <MetalDashboard
        initialQuote={payload.india}
        initialHistory={payload.history}
        stateSummaries={payload.states}
        citySummaries={payload.cities}
      />
      <div className="mt-8">
        <SeoFaqSection quote={payload.india} />
      </div>
    </>
  );
}
