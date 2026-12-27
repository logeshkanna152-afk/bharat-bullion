import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getStateBySlug } from '@bharat-bullion/core';
import { getMarketQuotesPayload } from '@/lib/market-sync';
import { MetalDashboard } from '@/components/MetalDashboard';
import { SeoFaqSection } from '@/components/SeoFaqSection';
import { formatInrShort, formatIstDate } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>;
}): Promise<Metadata> {
  const { state: stateSlug } = await params;
  const state = getStateBySlug(stateSlug);
  if (!state) return { title: 'State Not Found | TodayGoldRate' };

  const payload = await getMarketQuotesPayload({ stateSlug, days: 7 });
  const dateStr = formatIstDate(payload.selected.updatedAt);
  const g24 = formatInrShort(payload.selected.gold['24K'].per1g);
  const g22 = formatInrShort(payload.selected.gold['22K'].per1g);

  return {
    title: `Gold Rate Today in ${state.name} (${dateStr}): 24K ${g24}/g, 22K ${g22}/g | TodayGoldRate`,
    description: `Check today's 24K (${g24}/g), 22K (${g22}/g), 18K gold rate, silver price, and platinum rate across cities in ${state.name} with GST & old-gold deduction calculator.`,
    alternates: { canonical: `/india/${state.slug}` },
  };
}

export default async function StatePage({
  params,
}: {
  params: Promise<{ state: string }>;
}) {
  const { state: stateSlug } = await params;
  const state = getStateBySlug(stateSlug);
  if (!state) notFound();

  const payload = await getMarketQuotesPayload({ stateSlug, days: 365 });
  const breadcrumb = [
    { label: 'India', href: '/' },
    { label: 'States', href: '/india' },
    { label: state.name, href: `/india/${state.slug}` },
  ];

  return (
    <>
      <MetalDashboard
        initialQuote={payload.selected}
        initialHistory={payload.history}
        stateSummaries={payload.states}
        citySummaries={payload.cities}
        breadcrumb={breadcrumb}
      />
      <div className="mt-8">
        <SeoFaqSection quote={payload.selected} breadcrumb={breadcrumb} />
      </div>
    </>
  );
}
