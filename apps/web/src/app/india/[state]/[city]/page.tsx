import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCityBySlug, getStateBySlug } from '@bharat-bullion/core';
import { getMarketQuotesPayload } from '@/lib/market-sync';
import { MetalDashboard } from '@/components/MetalDashboard';
import { SeoFaqSection } from '@/components/SeoFaqSection';
import { formatInrShort, formatIstDate } from '@/lib/seo';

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

  const payload = await getMarketQuotesPayload({ stateSlug, citySlug, days: 7 });
  const dateStr = formatIstDate(payload.selected.updatedAt);
  const g24 = formatInrShort(payload.selected.gold['24K'].per1g);
  const g22 = formatInrShort(payload.selected.gold['22K'].per1g);
  const s1g = formatInrShort(payload.selected.silver['999'].per1g);

  return {
    title: `Gold Rate Today in ${city.name} (${dateStr}): 24K ${g24}/g, 22K ${g22}/g | TodayGoldRate`,
    description: `Live ${city.name} (${state.name}) gold rate today on ${dateStr}: 24K gold ${g24}/g, 22K gold ${g22}/g, silver ${s1g}/g with 1g, 8g sovereign, 10g & old-gold deduction calculator.`,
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

  const breadcrumb = [
    { label: 'India', href: '/' },
    { label: state.name, href: `/india/${state.slug}` },
    { label: city.name, href: `/india/${state.slug}/${city.slug}` },
  ];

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
        breadcrumb={breadcrumb}
      />
      <div className="mt-8">
        <SeoFaqSection quote={payload.selected} breadcrumb={breadcrumb} />
      </div>
    </>
  );
}
