'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  INDIAN_STATES,
  type MetalQuoteBundle,
} from '@bharat-bullion/core';
import { Search } from 'lucide-react';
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
    <div className="space-y-8">
      <div className="rounded-xl border border-hairline bg-white p-6 dark:border-white/10 dark:bg-teak-900">
        <h1 className="font-serif text-3xl font-semibold text-teak-900 dark:text-white">
          India, state and city bullion directory
        </h1>
        <p className="mt-1 text-sm text-ink-600 dark:text-slate-300">
          Live 24K, 22K, 18K Gold, Silver and Platinum rates across all {INDIAN_STATES.length} states and union territories and {citySummaries.length} cities.
        </p>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-ink-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by state or city (Madurai, Chennai, Mumbai, Bihar)"
              className="w-full rounded-lg border border-hairline bg-alabaster py-2.5 pl-10 pr-4 text-sm outline-none focus:border-teak-900 dark:border-white/15 dark:bg-teak-950 dark:text-white"
            />
          </div>

          <select
            value={activeState}
            onChange={(e) => setActiveState(e.target.value)}
            className="rounded-lg border border-hairline bg-alabaster px-3 py-2.5 text-sm font-medium dark:border-white/15 dark:bg-teak-950 dark:text-white"
          >
            <option value="all">All {INDIAN_STATES.length} states and UTs</option>
            {INDIAN_STATES.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {activeState === 'all' && (
        <section className="rounded-xl border border-hairline bg-white p-6 dark:border-white/10 dark:bg-teak-900">
          <h2 className="font-serif text-xl font-semibold text-teak-900 dark:text-white mb-4">
            States and union territories ({filteredStates.length})
          </h2>
          <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredStates.map((s) => (
              <Link
                key={s.stateSlug}
                href={`/india/${s.stateSlug}`}
                className="flex items-center justify-between border-b border-hairline py-3 text-sm hover:text-brass-600 dark:border-white/10 dark:hover:text-brass-300"
              >
                <span className="font-medium">{s.locationName}</span>
                <span className="text-xs font-semibold tabular-nums text-ink-600 dark:text-slate-300">
                  22K {formatInr(s.gold['22K'].per10g)}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="rounded-xl border border-hairline bg-white p-6 dark:border-white/10 dark:bg-teak-900">
        <h2 className="font-serif text-xl font-semibold text-teak-900 dark:text-white mb-4">
          Cities ({filteredCities.length})
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm tabular-nums">
            <thead>
              <tr className="border-b border-hairline text-xs text-ink-400 dark:border-white/10">
                <th className="py-2.5 pr-4 font-medium">City</th>
                <th className="py-2.5 px-3 font-medium">State</th>
                <th className="py-2.5 px-3 font-medium">24K (1g)</th>
                <th className="py-2.5 px-3 font-medium">22K (1g)</th>
                <th className="py-2.5 pl-3 text-right font-medium">Silver (1kg)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline dark:divide-white/10">
              {filteredCities.map((c) => (
                <tr key={c.citySlug} className="hover:bg-alabaster dark:hover:bg-white/5">
                  <td className="py-2.5 pr-4">
                    <Link
                      href={`/india/${c.stateSlug}/${c.citySlug}`}
                      className="font-semibold text-teak-900 hover:underline dark:text-brass-300"
                    >
                      {c.locationName}
                    </Link>
                  </td>
                  <td className="py-2.5 px-3 text-ink-600 dark:text-slate-300">{c.stateName}</td>
                  <td className="py-2.5 px-3 font-semibold">{formatInr(c.gold['24K'].per1g)}</td>
                  <td className="py-2.5 px-3 font-semibold text-brass-600 dark:text-brass-300">
                    {formatInr(c.gold['22K'].per1g)}
                  </td>
                  <td className="py-2.5 pl-3 text-right text-ink-600 dark:text-slate-300">
                    {formatInr(c.silver['999'].per1kg)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
