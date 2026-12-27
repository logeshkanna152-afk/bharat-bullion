'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  INDIAN_CITIES,
  INDIAN_STATES,
  type HistoricalPoint,
  type MetalQuoteBundle,
  type PriceLine,
  type WeightUnit,
} from '@bharat-bullion/core';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  RefreshCw,
} from 'lucide-react';
import { formatInr, usePreferences } from './PreferencesProvider';
import { PriceChart } from './PriceChart';
import { DeductionCalculator } from './DeductionCalculator';

interface MetalDashboardProps {
  initialQuote: MetalQuoteBundle;
  initialHistory: HistoricalPoint[];
  stateSummaries: MetalQuoteBundle[];
  citySummaries: MetalQuoteBundle[];
  breadcrumb?: Array<{ label: string; href: string }>;
}

function getPriceByUnit(line: PriceLine, unit: WeightUnit): number {
  switch (unit) {
    case '1g':
      return line.per1g;
    case '8g':
      return line.per8g;
    case '10g':
      return line.per10g;
    case '100g':
      return line.per100g;
    case '1kg':
      return line.per1kg;
  }
}

function getDeltaByUnit(line: PriceLine, unit: WeightUnit): number {
  switch (unit) {
    case '1g':
      return line.delta1g;
    case '8g':
      return Math.round(line.delta1g * 8);
    case '10g':
      return line.delta10g;
    case '100g':
      return line.delta10g * 10;
    case '1kg':
      return line.delta10g * 100;
  }
}

export function MetalDashboard({
  initialQuote,
  initialHistory,
  stateSummaries,
  citySummaries,
  breadcrumb,
}: MetalDashboardProps) {
  const { t } = usePreferences();
  const [unit, setUnit] = useState<WeightUnit>('10g');
  const [quote, setQuote] = useState<MetalQuoteBundle>(initialQuote);
  const [history, setHistory] = useState<HistoricalPoint[]>(initialHistory);
  const [syncing, setSyncing] = useState(false);

  const refreshQuotes = useCallback(async () => {
    const params = new URLSearchParams();
    if (quote.stateSlug) params.set('state', quote.stateSlug);
    if (quote.citySlug) params.set('city', quote.citySlug);
    const res = await fetch(`/api/rates?${params.toString()}`, { cache: 'no-store' });
    if (res.ok) {
      const data = (await res.json()) as {
        selected: MetalQuoteBundle;
        history: HistoricalPoint[];
      };
      setQuote(data.selected);
      setHistory(data.history);
    }
  }, [quote.stateSlug, quote.citySlug]);

  useEffect(() => {
    const timer = setInterval(() => {
      refreshQuotes().catch(() => {});
    }, 60_000);
    return () => clearInterval(timer);
  }, [refreshQuotes]);

  const handleSyncNow = async () => {
    setSyncing(true);
    try {
      await fetch('/api/rates/sync', { method: 'POST' });
      await refreshQuotes();
    } finally {
      setSyncing(false);
    }
  };

  const cards = [
    {
      title: t.gold24k,
      sub: '999 Pure Bullion',
      line: quote.gold['24K'],
      accent: 'from-amber-400/20 to-yellow-600/5 border-amber-500/30',
      badge: 'bg-amber-500 text-slate-950',
    },
    {
      title: t.gold22k,
      sub: '916 Standard Jewellery',
      line: quote.gold['22K'],
      accent: 'from-yellow-500/15 to-amber-500/5 border-yellow-500/25',
      badge: 'bg-yellow-400 text-slate-950',
    },
    {
      title: t.gold18k,
      sub: '750 Diamond Jewellery',
      line: quote.gold['18K'],
      accent: 'from-orange-400/15 to-amber-500/5 border-orange-500/20',
      badge: 'bg-orange-400 text-slate-950',
    },
    {
      title: t.silver999,
      sub: 'Fine Silver Bullion',
      line: quote.silver['999'],
      accent: 'from-slate-400/20 to-slate-500/5 border-slate-400/30',
      badge: 'bg-slate-300 text-slate-950',
    },
    {
      title: t.platinum999,
      sub: '999 Fine Platinum',
      line: quote.platinum['999'],
      accent: 'from-sky-400/20 to-cyan-500/5 border-sky-400/30',
      badge: 'bg-sky-300 text-slate-950',
    },
  ];

  const featuredCities = useMemoCities(quote, citySummaries);

  return (
    <div className="space-y-8">
      {breadcrumb && breadcrumb.length > 0 && (
        <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          {breadcrumb.map((b, i) => (
            <React.Fragment key={b.href}>
              {i > 0 && <span>/</span>}
              <Link href={b.href} className="hover:text-amber-500 font-medium">
                {b.label}
              </Link>
            </React.Fragment>
          ))}
        </nav>
      )}

      {/* Hero Header */}
      <section className="rounded-3xl border border-amber-500/20 bg-gradient-to-br from-obsidian-900 via-obsidian-900 to-amber-950/30 p-6 text-white shadow-xl dark:border-amber-500/25">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
              <MapPin className="h-3.5 w-3.5" />
              <span>
                {quote.locationLevel === 'india'
                  ? 'All India National Benchmark'
                  : quote.locationLevel === 'state'
                    ? `State Level · ${quote.stateName}`
                    : `${quote.locationName}, ${quote.stateName}`}
              </span>
            </div>

            <h1 className="mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight">
              {quote.locationName} Gold, Silver & Metal Rates
            </h1>
            <p className="mt-1.5 text-sm text-slate-300 max-w-2xl">
              {t.tagline}. Live USD/INR: <span className="font-semibold text-white">₹{quote.usdInr}</span> · Feed:{' '}
              <span className="font-mono text-xs text-amber-300">{quote.source}</span>
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3">
            <div className="flex flex-wrap items-center gap-1 rounded-xl bg-white/10 p-1 backdrop-blur">
              {(['1g', '8g', '10g', '100g', '1kg'] as WeightUnit[]).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setUnit(u)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    unit === u
                      ? 'bg-amber-400 text-slate-950'
                      : 'text-slate-200 hover:bg-white/10'
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleSyncNow}
              disabled={syncing}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/15 disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${syncing ? 'animate-spin' : ''}`} />
              <span>
                {syncing
                  ? 'Auto-syncing live rates...'
                  : `Auto-Synced · ${new Date(quote.updatedAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 5 Metal Price Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map((card) => {
          const val = getPriceByUnit(card.line, unit);
          const unitDelta = getDeltaByUnit(card.line, unit);
          const positive = card.line.delta10g >= 0;
          return (
            <div
              key={card.title}
              className={`rounded-2xl border bg-gradient-to-br p-4 shadow-sm transition-transform hover:-translate-y-0.5 bg-white dark:bg-obsidian-900 ${card.accent}`}
            >
              <div className="flex items-center justify-between">
                <span className={`rounded-lg px-2 py-0.5 text-[11px] font-bold ${card.badge}`}>
                  {card.line.purity}
                </span>
                <span
                  className={`inline-flex items-center gap-0.5 text-xs font-semibold ${
                    positive ? 'text-emerald-500' : 'text-rose-500'
                  }`}
                >
                  {positive ? (
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  ) : (
                    <ArrowDownRight className="h-3.5 w-3.5" />
                  )}
                  {positive ? '+' : ''}
                  {card.line.deltaPercent}% ({positive ? '+' : ''}
                  {formatInr(unitDelta)})
                </span>
              </div>

              <div className="mt-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                {card.title} · {unit}
              </div>
              <div className="mt-1 text-2xl font-extrabold tracking-tight">
                {formatInr(val)}
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                <span>1g: {formatInr(card.line.per1g)}</span>
                <span>{card.sub}</span>
              </div>
            </div>
          );
        })}
      </section>

      {/* Interactive Chart */}
      <PriceChart history={history} />

      {/* Embedded Auto-Deduction Calculator */}
      <DeductionCalculator quote={quote} />

      {/* Featured Cities Comparison Grid */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-obsidian-900">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold">
              {quote.stateName ? `Cities in ${quote.stateName}` : 'Major Indian Metro Cities'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tap any city for local 24K/22K Gold, Silver & Platinum rates
            </p>
          </div>
          <Link
            href="/compare"
            className="inline-flex items-center gap-1 text-xs font-semibold text-amber-500 hover:underline"
          >
            <span>Compare 3 Cities</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase text-slate-400 dark:border-white/10">
                <th className="py-2.5 pr-4">City</th>
                <th className="py-2.5 px-3">24K (10g)</th>
                <th className="py-2.5 px-3">22K (10g)</th>
                <th className="py-2.5 px-3">18K (10g)</th>
                <th className="py-2.5 px-3">Silver (1kg)</th>
                <th className="py-2.5 pl-3 text-right">Platinum (10g)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {featuredCities.map((c) => (
                <tr key={c.citySlug} className="hover:bg-slate-50 dark:hover:bg-white/5">
                  <td className="py-3 pr-4">
                    <Link
                      href={`/india/${c.stateSlug}/${c.citySlug}`}
                      className="font-semibold text-amber-600 hover:underline dark:text-amber-400"
                    >
                      {c.locationName}
                    </Link>
                    <div className="text-[11px] text-slate-400">{c.stateName}</div>
                  </td>
                  <td className="py-3 px-3 font-semibold">{formatInr(c.gold['24K'].per10g)}</td>
                  <td className="py-3 px-3 font-semibold">{formatInr(c.gold['22K'].per10g)}</td>
                  <td className="py-3 px-3">{formatInr(c.gold['18K'].per10g)}</td>
                  <td className="py-3 px-3">{formatInr(c.silver['999'].per1kg)}</td>
                  <td className="py-3 pl-3 text-right">{formatInr(c.platinum['999'].per10g)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* All 36 States & UTs Quick Directory */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-obsidian-900">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold">All {INDIAN_STATES.length} Indian States & Union Territories</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Covering {INDIAN_CITIES.length}+ major Indian cities with state-level spreads
            </p>
          </div>
          <Link
            href="/india"
            className="inline-flex items-center gap-1 text-xs font-semibold text-amber-500 hover:underline"
          >
            <span>Full Explorer</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {stateSummaries.map((st) => (
            <Link
              key={st.stateSlug}
              href={`/india/${st.stateSlug}`}
              className="flex items-center justify-between rounded-xl border border-slate-200/80 p-3 text-sm transition hover:border-amber-500/50 hover:bg-amber-500/5 dark:border-white/10"
            >
              <div>
                <div className="font-semibold">{st.locationName}</div>
                <div className="text-[11px] text-slate-400">
                  22K: {formatInr(st.gold['22K'].per10g)} / 10g
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function useMemoCities(
  quote: MetalQuoteBundle,
  citySummaries: MetalQuoteBundle[]
): MetalQuoteBundle[] {
  if (quote.stateSlug) {
    const stateCities = citySummaries.filter((c) => c.stateSlug === quote.stateSlug);
    if (stateCities.length > 0) return stateCities;
  }
  const metroSlugs = new Set([
    'mumbai',
    'new-delhi',
    'chennai',
    'bengaluru',
    'hyderabad',
    'kolkata',
    'pune',
    'ahmedabad',
    'kochi',
    'jaipur',
    'lucknow',
  ]);
  return citySummaries.filter((c) => c.citySlug && metroSlugs.has(c.citySlug));
}
