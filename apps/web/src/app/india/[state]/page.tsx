import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getStateBySlug } from '@bharat-bullion/core';
import { getMarketQuotesPayload } from '@/lib/market-sync';
import { MetalDashboard } from '@/components/MetalDashboard';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>;
}): Promise<Metadata> {
  const { state: stateSlug } = await params;
  const state = getStateBySlug(stateSlug);
  if (!state) return { title: 'State Not Found | TodayGoldRate' };

  return {
    title: `Gold & Silver Rate Today in ${state.name} | TodayGoldRate`,
    description: `Check today's 24K, 22K, 18K gold rate, silver price, and platinum rate across cities in ${state.name} with GST & old-gold deduction calculator.`,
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

  return (
    <MetalDashboard
      initialQuote={payload.selected}
      initialHistory={payload.history}
      stateSummaries={payload.states}
      citySummaries={payload.cities}
      breadcrumb={[
        { label: 'India', href: '/' },
        { label: 'States', href: '/india' },
        { label: state.name, href: `/india/${state.slug}` },
      ]}
    />
  );
}
