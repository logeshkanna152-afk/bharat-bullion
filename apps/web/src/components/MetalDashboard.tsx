'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  INDIAN_CITIES,
  INDIAN_STATES,
  type HistoricalPoint,
  type MetalQuoteBundle,
  type PriceLine,
} from '@bharat-bullion/core';
import {
  ArrowDownRight,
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

function getPriceForGrams(line: PriceLine, grams: number): number {
  if (grams === 1) return line.per1g;
  if (grams === 8) return line.per8g;
  if (grams === 10) return line.per10g;
  if (grams === 100) return line.per100g;
  if (grams === 1000) return line.per1kg;
  return Math.round((line.per10g / 10) * grams);
}

function getDeltaForGrams(line: PriceLine, grams: number): number {
  if (grams === 1) return line.delta1g;
  if (grams === 8) return Math.round(line.delta1g * 8);
  if (grams === 10) return line.delta10g;
  if (grams === 100) return line.delta10g * 10;
  if (grams === 1000) return line.delta10g * 100;
  return Math.round((line.delta10g / 10) * grams);
}

function formatGramsLabel(grams: number): string {
  return grams === 1000 ? '1kg' : `${grams}g`;
}

function DeltaReadout({
  line,
  grams,
  onDark = false,
}: {
  line: PriceLine;
  grams: number;
  onDark?: boolean;
}) {
  const positive = line.delta10g >= 0;
  const deltaInr = getDeltaForGrams(line, grams);
  const colorClass = onDark
    ? positive
      ? 'text-emerald-300'
      : 'text-rose-300'
    : positive
      ? 'text-[#136F43] dark:text-emerald-400'
      : 'text-[#B42318] dark:text-rose-400';

  return (
    <span className={`inline-flex items-center gap-1 text-xs font-semibold tabular-nums ${colorClass}`}>
      {positive ? (
        <ArrowUpRight className="h-3.5 w-3.5" />
      ) : (
        <ArrowDownRight className="h-3.5 w-3.5" />
      )}
      <span>
        {positive ? '+' : ''}
        {formatInr(deltaInr)} ({positive ? '+' : ''}
        {line.deltaPercent}%)
      </span>
    </span>
  );
}

export function MetalDashboard({
  initialQuote,
  initialHistory,
  stateSummaries,
  citySummaries,
  breadcrumb,
}: MetalDashboardProps) {
  const { t } = usePreferences();
  const [gramsInput, setGramsInput] = useState('10');
  const [quote, setQuote] = useState<MetalQuoteBundle>(initialQuote);
  const [history, setHistory] = useState<HistoricalPoint[]>(initialHistory);
  const [syncing, setSyncing] = useState(false);

  const activeGrams = (() => {
    if (gramsInput.trim() === '') return 0;
    const n = Number(gramsInput);
    return Number.isFinite(n) && n > 0 ? n : 0;
  })();
  const unitLabel = formatGramsLabel(activeGrams);

  const refreshQuotes = useCallback(async () => {
    const params = new URLSearchParams();
    if (quote.stateSlug) params.set('state', quote.stateSlug);
    if (quote.citySlug) params.set('city', quote.citySlug);
    params.set('days', '365');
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

  const featuredCities = useMemoCities(quote, citySummaries);
  const gold24 = quote.gold['24K'];
  const gold22 = quote.gold['22K'];
  const gold18 = quote.gold['18K'];
  const silver999 = quote.silver['999'];
  const platinum999 = quote.platinum['999'];

  return (
    <div className="space-y-8">
      {breadcrumb && breadcrumb.length > 0 && (
        <nav className="flex flex-wrap items-center gap-2 text-xs text-ink-600 dark:text-slate-400">
          {breadcrumb.map((b, i) => (
            <React.Fragment key={b.href}>
              {i > 0 && <span>/</span>}
              <Link href={b.href} className="hover:text-teak-900 dark:hover:text-white font-medium">
                {b.label}
              </Link>
            </React.Fragment>
          ))}
        </nav>
      )}

      {/* Signature Showroom Rate Board */}
      <section className="rounded-xl bg-teak-900 text-white border border-teak-800 overflow-hidden">
        <div className="p-6 sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between border-b border-white/10 pb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-brass-300">
                <MapPin className="h-3.5 w-3.5" />
                <span>
                  {quote.locationLevel === 'india'
                    ? 'India national bullion benchmark'
                    : quote.locationLevel === 'state'
                      ? `${quote.stateName} state benchmark`
                      : `${quote.locationName}, ${quote.stateName}`}
                </span>
              </div>

              <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                {quote.locationName} gold &amp; silver board
              </h1>
              <p className="mt-1.5 text-sm text-slate-300 max-w-xl">
                {t.tagline}. Rupee rate ₹{quote.usdInr} per USD.
              </p>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-2.5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <div className="flex items-center gap-1 rounded-lg bg-teak-950/70 p-1 border border-white/10">
                  {[1, 8, 10, 100, 1000].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGramsInput(String(g))}
                      className={`rounded-md px-2.5 py-1.5 text-xs font-semibold tabular-nums transition-colors ${
                        gramsInput !== '' && activeGrams === g
                          ? 'bg-brass-400 text-teak-950'
                          : 'text-slate-200 hover:bg-white/10'
                      }`}
                    >
                      {g === 1000 ? '1kg' : `${g}g`}
                    </button>
                  ))}
                </div>

                <label className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-teak-950/70 px-3 py-1.5 text-xs text-slate-300">
                  <span className="text-slate-400">Custom</span>
                  <input
                    type="text"
                    inputMode="decimal"
                    aria-label="Custom grams for showroom board"
                    placeholder="gram"
                    value={gramsInput}
                    onChange={(e) => {
                      if (e.target.value === '' || /^\d*\.?\d*$/.test(e.target.value)) {
                        setGramsInput(e.target.value);
                      }
                    }}
                    className="w-14 bg-transparent text-xs font-semibold text-white tabular-nums outline-none placeholder:text-slate-500"
                  />
                  <span className="text-slate-400">gram</span>
                </label>
              </div>

              <button
                type="button"
                onClick={handleSyncNow}
                disabled={syncing}
                className="inline-flex items-center gap-2 text-xs text-slate-300 hover:text-white disabled:opacity-60"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${syncing ? 'animate-spin' : ''}`} />
                <span>
                  {syncing
                    ? 'Refreshing market rate...'
                    : `Updated ${new Date(quote.updatedAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })} IST`}
                </span>
              </button>
            </div>
          </div>

          {/* Primary 24K & 22K Showroom Display */}
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 md:divide-x md:divide-white/10">
            <div className="md:pr-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-300">
                  {t.gold24k} (999) for {unitLabel}
                </span>
                <DeltaReadout line={gold24} grams={activeGrams} onDark />
              </div>
              <div className="mt-2 text-4xl sm:text-5xl font-bold tracking-tight text-brass-300 tabular-nums">
                {formatInr(getPriceForGrams(gold24, activeGrams))}
              </div>
              <div className="mt-2 text-xs text-slate-300 tabular-nums">
                1 gram: {formatInr(gold24.per1g)} · 1 sovereign (8g): {formatInr(gold24.per8g)}
              </div>
            </div>

            <div className="md:pl-6 border-t border-white/10 pt-5 md:border-t-0 md:pt-0">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-300">
                  {t.gold22k} (916) for {unitLabel}
                </span>
                <DeltaReadout line={gold22} grams={activeGrams} onDark />
              </div>
              <div className="mt-2 text-4xl sm:text-5xl font-bold tracking-tight text-white tabular-nums">
                {formatInr(getPriceForGrams(gold22, activeGrams))}
              </div>
              <div className="mt-2 text-xs text-slate-300 tabular-nums">
                1 gram: {formatInr(gold22.per1g)} · 1 sovereign (8g): {formatInr(gold22.per8g)}
              </div>
            </div>
          </div>
        </div>

        {/* Supporting Metals Strip */}
        <div className="grid grid-cols-1 divide-y divide-white/10 border-t border-white/10 bg-teak-950/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="px-6 py-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-300">{t.gold18k} ({unitLabel})</div>
              <div className="mt-0.5 text-lg font-bold tabular-nums">
                {formatInr(getPriceForGrams(gold18, activeGrams))}
              </div>
            </div>
            <DeltaReadout line={gold18} grams={activeGrams} onDark />
          </div>

          <div className="px-6 py-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-300">{t.silver999} ({unitLabel})</div>
              <div className="mt-0.5 text-lg font-bold tabular-nums">
                {formatInr(getPriceForGrams(silver999, activeGrams))}
              </div>
            </div>
            <DeltaReadout line={silver999} grams={activeGrams} onDark />
          </div>

          <div className="px-6 py-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-300">{t.platinum999} ({unitLabel})</div>
              <div className="mt-0.5 text-lg font-bold tabular-nums">
                {formatInr(getPriceForGrams(platinum999, activeGrams))}
              </div>
            </div>
            <DeltaReadout line={platinum999} grams={activeGrams} onDark />
          </div>
        </div>
      </section>

      {/* Chart + Quick Weight Reference */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <PriceChart history={history} />
        </div>

        <aside className="lg:col-span-4 rounded-xl border border-hairline bg-white p-5 dark:border-white/10 dark:bg-teak-900 flex flex-col justify-between">
          <div>
            <h2 className="font-serif text-xl font-semibold text-teak-900 dark:text-white">
              Quick weight sheet
            </h2>
            <p className="mt-0.5 text-xs text-ink-600 dark:text-slate-300">
              {quote.locationName} base bullion rates before GST and making charges.
            </p>

            <table className="mt-4 w-full text-sm tabular-nums">
              <thead>
                <tr className="border-b border-hairline text-left text-xs text-ink-400 dark:border-white/10">
                  <th className="py-2 font-medium">Weight</th>
                  <th className="py-2 text-right font-medium">24K Gold</th>
                  <th className="py-2 text-right font-medium">22K Gold</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline dark:divide-white/10">
                {[
                  { label: '1 gram', g24: gold24.per1g, g22: gold22.per1g },
                  { label: '8 grams (1 Sovereign)', g24: gold24.per8g, g22: gold22.per8g },
                  { label: '10 grams', g24: gold24.per10g, g22: gold22.per10g },
                  { label: '100 grams', g24: gold24.per100g, g22: gold22.per100g },
                ].map((row) => (
                  <tr key={row.label}>
                    <td className="py-2.5 text-ink-600 dark:text-slate-300">{row.label}</td>
                    <td className="py-2.5 text-right font-semibold">{formatInr(row.g24)}</td>
                    <td className="py-2.5 text-right font-semibold text-brass-600 dark:text-brass-300">
                      {formatInr(row.g22)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 border-t border-hairline pt-4 dark:border-white/10 flex items-center justify-between text-xs">
            <span className="text-ink-600 dark:text-slate-300">
              Silver 1 kg: <strong className="text-ink-900 dark:text-white tabular-nums">{formatInr(silver999.per1kg)}</strong>
            </span>
            <Link
              href="/compare"
              className="font-semibold text-teak-900 underline underline-offset-4 hover:text-brass-600 dark:text-brass-300"
            >
              Compare cities
            </Link>
          </div>
        </aside>
      </div>

      {/* Jewellery & Old-Gold Auto-Deduction Calculator */}
      <DeductionCalculator quote={quote} />

      {/* City Comparison Ledger */}
      <section className="rounded-xl border border-hairline bg-white p-5 sm:p-6 dark:border-white/10 dark:bg-teak-900">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-4">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-teak-900 dark:text-white">
              {quote.stateName ? `Cities across ${quote.stateName}` : 'Major Indian city rates'}
            </h2>
            <p className="text-xs text-ink-600 dark:text-slate-300">
              Select any city to view its local spread, trend chart, and deduction calculator.
            </p>
          </div>
          <Link
            href="/compare"
            className="text-xs font-semibold text-teak-900 underline underline-offset-4 hover:text-brass-600 dark:text-brass-300"
          >
            Compare up to 3 cities
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm tabular-nums">
            <thead>
              <tr className="border-b border-hairline text-xs text-ink-400 dark:border-white/10">
                <th className="py-2.5 pr-4 font-medium">City</th>
                <th className="py-2.5 px-3 font-medium">24K (10g)</th>
                <th className="py-2.5 px-3 font-medium">22K (10g)</th>
                <th className="py-2.5 px-3 font-medium">18K (10g)</th>
                <th className="py-2.5 px-3 font-medium">Silver (1kg)</th>
                <th className="py-2.5 pl-3 text-right font-medium">Platinum (10g)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline dark:divide-white/10">
              {featuredCities.map((c) => (
                <tr key={c.citySlug} className="hover:bg-alabaster dark:hover:bg-white/5">
                  <td className="py-3 pr-4">
                    <Link
                      href={`/india/${c.stateSlug}/${c.citySlug}`}
                      className="font-semibold text-teak-900 hover:underline dark:text-brass-300"
                    >
                      {c.locationName}
                    </Link>
                    <div className="text-xs text-ink-400">{c.stateName}</div>
                  </td>
                  <td className="py-3 px-3 font-semibold">{formatInr(c.gold['24K'].per10g)}</td>
                  <td className="py-3 px-3 font-semibold">{formatInr(c.gold['22K'].per10g)}</td>
                  <td className="py-3 px-3 text-ink-600 dark:text-slate-300">{formatInr(c.gold['18K'].per10g)}</td>
                  <td className="py-3 px-3 text-ink-600 dark:text-slate-300">{formatInr(c.silver['999'].per1kg)}</td>
                  <td className="py-3 pl-3 text-right text-ink-600 dark:text-slate-300">{formatInr(c.platinum['999'].per10g)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* States & Union Territories Index */}
      <section className="rounded-xl border border-hairline bg-white p-5 sm:p-6 dark:border-white/10 dark:bg-teak-900">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-4">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-teak-900 dark:text-white">
              All {INDIAN_STATES.length} states and union territories
            </h2>
            <p className="text-xs text-ink-600 dark:text-slate-300">
              Live 22K per-10g benchmark across {INDIAN_CITIES.length} cities.
            </p>
          </div>
          <Link
            href="/india"
            className="text-xs font-semibold text-teak-900 underline underline-offset-4 hover:text-brass-600 dark:text-brass-300"
          >
            Browse full directory
          </Link>
        </div>

        <div className="grid grid-cols-1 divide-y divide-hairline sm:grid-cols-2 sm:divide-y-0 sm:gap-x-8 lg:grid-cols-3 dark:divide-white/10">
          {stateSummaries.map((st) => (
            <Link
              key={st.stateSlug}
              href={`/india/${st.stateSlug}`}
              className="flex items-center justify-between border-b border-hairline py-2.5 text-sm hover:text-brass-600 dark:border-white/10 dark:hover:text-brass-300"
            >
              <span className="font-medium">{st.locationName}</span>
              <span className="text-xs font-semibold text-ink-600 dark:text-slate-300 tabular-nums">
                {formatInr(st.gold['22K'].per10g)}
              </span>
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
    'madurai',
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
