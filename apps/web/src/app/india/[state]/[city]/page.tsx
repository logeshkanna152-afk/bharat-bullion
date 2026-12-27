import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCityBySlug, getStateBySlug } from '@bharat-bullion/core';
import { getMarketQuotesPayload } from '@/lib/market-sync';
import { MetalDashboard } from '@/components/MetalDashboard';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string; city: string }>;
}): Promise<Metadata> {
  const { state: stateSlug, city: citySlug } = await params;
  const state = getStateBySlug(stateSlug);
  const city = getCityBySlug(stateSlug, citySlug);
  if (!state || !city) return { title: 'City Not Found | TodayGoldRate' };

  return {
    title: `Gold Rate Today in ${city.name}, ${state.name} (24K, 22K) & Silver Price | TodayGoldRate`,
    description: `Live ${city.name} (${state.name}) gold price today for 24K, 22K, 18K per 1g/8g/10g, 999 silver rate per 1kg, and instant old-gold deduction calculator.`,
    alternates: { canonical: `/india/${state.slug}/${city.slug}` },
  };
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ state: string; city: string }>;
}) {
  const { state: stateSlug, city: citySlug } = await params;
  const state = getStateBySlug(stateSlug);
  const city = getCityBySlug(stateSlug, citySlug);
  if (!state || !city) notFound();

  const payload = await getMarketQuotesPayload({
    stateSlug,
    citySlug,
    days: 365,
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `Gold & Silver Rate Today in ${city.name}, ${state.name}`,
    description: `24K Gold: ₹${payload.selected.gold['24K'].per10g}/10g, 22K Gold: ₹${payload.selected.gold['22K'].per10g}/10g, Silver: ₹${payload.selected.silver['999'].per1kg}/kg.`,
    dateModified: payload.selected.updatedAt,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MetalDashboard
        initialQuote={payload.selected}
        initialHistory={payload.history}
        stateSummaries={payload.states}
        citySummaries={payload.cities}
        breadcrumb={[
          { label: 'India', href: '/' },
          { label: state.name, href: `/india/${state.slug}` },
          { label: city.name, href: `/india/${state.slug}/${city.slug}` },
        ]}
      />
    </>
  );
}
