'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  INDIAN_STATES,
  type MetalQuoteBundle,
} from '@bharat-bullion/core';
import { MapPin, Search } from 'lucide-react';
import { formatInr } from './PreferencesProvider';

export function LocationExplorer({
  stateSummaries,
  citySummaries,
}: {
  stateSummaries: MetalQuoteBundle[];
  citySummaries: MetalQuoteBundle[];
}) {
  const [query, setQuery] = useState('');
  const [activeState, setActiveState] = useState<string>('all');

  const filteredStates = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stateSummaries.filter((s) =>
      !q ? true : s.locationName.toLowerCase().includes(q)
    );
  }, [query, stateSummaries]);

  const filteredCities = useMemo(() => {
    const q = query.trim().toLowerCase();
    return citySummaries.filter((c) => {
      if (activeState !== 'all' && c.stateSlug !== activeState) return false;
      if (!q) return true;
      return (
        c.locationName.toLowerCase().includes(q) ||
        (c.stateName ?? '').toLowerCase().includes(q)
      );
    });
  }, [query, activeState, citySummaries]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-obsidian-900">
        <h1 className="text-2xl font-extrabold">India, State & City Bullion Explorer</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Browse live Gold (24K/22K/18K), Silver & Platinum rates across all {INDIAN_STATES.length} States/UTs and {citySummaries.length} cities.
        </p>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search any state or city (e.g., Chennai, Kerala, Patna, Surat)..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-amber-500 dark:border-white/10 dark:bg-obsidian-800"
            />
          </div>

          <select
            value={activeState}
            onChange={(e) => setActiveState(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium dark:border-white/10 dark:bg-obsidian-800"
          >
            <option value="all">All 36 States & UTs</option>
            {INDIAN_STATES.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {activeState === 'all' && (
        <section>
          <h2 className="mb-3 text-base font-bold">States & Union Territories ({filteredStates.length})</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {filteredStates.map((s) => (
              <Link
                key={s.stateSlug}
                href={`/india/${s.stateSlug}`}
                className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-amber-500/60 dark:border-white/10 dark:bg-obsidian-900"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold">{s.locationName}</span>
                  <MapPin className="h-4 w-4 text-amber-500" />
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <div className="text-slate-400">24K (10g)</div>
                    <div className="font-semibold">{formatInr(s.gold['24K'].per10g)}</div>
                  </div>
                  <div>
                    <div className="text-slate-400">22K (10g)</div>
                    <div className="font-semibold text-amber-500">{formatInr(s.gold['22K'].per10g)}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="mb-3 text-base font-bold">Cities ({filteredCities.length})</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCities.map((c) => (
            <Link
              key={c.citySlug}
              href={`/india/${c.stateSlug}/${c.citySlug}`}
              className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-amber-500/60 dark:border-white/10 dark:bg-obsidian-900"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold">{c.locationName}</div>
                  <div className="text-xs text-slate-400">{c.stateName}</div>
                </div>
                <span className="rounded-lg bg-amber-500/15 px-2 py-0.5 text-xs font-semibold text-amber-500">
                  {formatInr(c.gold['22K'].per1g)}/g (22K)
                </span>
              </div>
              <div className="mt-3 flex justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>24K: {formatInr(c.gold['24K'].per10g)}/10g</span>
                <span>Silver: {formatInr(c.silver['999'].per1kg)}/kg</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
