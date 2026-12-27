'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import type { MetalQuoteBundle } from '@bharat-bullion/core';
import { formatInr } from './PreferencesProvider';

export function CompareCities({
  citySummaries,
}: {
  citySummaries: MetalQuoteBundle[];
}) {
  const [cityA, setCityA] = useState('madurai');
  const [cityB, setCityB] = useState('chennai');
  const [cityC, setCityC] = useState('mumbai');

  const selected = useMemo(() => {
    return [cityA, cityB, cityC].map(
      (slug) => citySummaries.find((c) => c.citySlug === slug) ?? citySummaries[0]
    );
  }, [cityA, cityB, cityC, citySummaries]);

  const sortedOptions = useMemo(
    () =>
      [...citySummaries].sort((a, b) =>
        a.locationName.localeCompare(b.locationName)
      ),
    [citySummaries]
  );

  const min22k = Math.min(...selected.map((s) => s.gold['22K'].per10g));

  const rows = [
    { label: '24K Gold (1g)', get: (c: MetalQuoteBundle) => c.gold['24K'].per1g },
    { label: '24K Gold (10g)', get: (c: MetalQuoteBundle) => c.gold['24K'].per10g },
    { label: '22K Gold (1g)', get: (c: MetalQuoteBundle) => c.gold['22K'].per1g },
    { label: '22K Sovereign (8g)', get: (c: MetalQuoteBundle) => c.gold['22K'].per8g },
    { label: '22K Gold (10g)', get: (c: MetalQuoteBundle) => c.gold['22K'].per10g },
    { label: '18K Gold (10g)', get: (c: MetalQuoteBundle) => c.gold['18K'].per10g },
    { label: '999 Silver (1kg)', get: (c: MetalQuoteBundle) => c.silver['999'].per1kg },
    { label: '999 Platinum (10g)', get: (c: MetalQuoteBundle) => c.platinum['999'].per10g },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-hairline bg-white p-6 dark:border-white/10 dark:bg-teak-900">
        <h1 className="font-serif text-3xl font-semibold text-teak-900 dark:text-white">
          Compare city bullion spreads
        </h1>
        <p className="mt-1 text-sm text-ink-600 dark:text-slate-300">
          Line up any three Indian cities side by side to see regional jeweller association differences.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: 'First city', val: cityA, set: setCityA },
            { label: 'Second city', val: cityB, set: setCityB },
            { label: 'Third city', val: cityC, set: setCityC },
          ].map((slot) => (
            <label key={slot.label} className="block text-xs font-medium text-ink-600 dark:text-slate-300">
              {slot.label}
              <select
                value={slot.val}
                onChange={(e) => slot.set(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-hairline bg-alabaster px-3 py-2.5 text-sm font-semibold text-ink-900 dark:border-white/15 dark:bg-teak-950 dark:text-white"
              >
                {sortedOptions.map((c) => (
                  <option key={c.citySlug} value={c.citySlug}>
                    {c.locationName} ({c.stateName})
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-hairline bg-white p-6 dark:border-white/10 dark:bg-teak-900 overflow-x-auto">
        <table className="w-full text-left text-sm tabular-nums">
          <thead>
            <tr className="border-b border-hairline dark:border-white/10">
              <th className="py-3 pr-4 text-xs font-medium text-ink-400">Benchmark</th>
              {selected.map((city, idx) => {
                const diff = city.gold['22K'].per10g - min22k;
                return (
                  <th key={`${city.citySlug}-${idx}`} className="py-3 px-4">
                    <Link
                      href={`/india/${city.stateSlug}/${city.citySlug}`}
                      className="font-serif text-lg font-semibold text-teak-900 hover:underline dark:text-white"
                    >
                      {city.locationName}
                    </Link>
                    <div className="text-xs font-normal text-ink-400">{city.stateName}</div>
                    <div
                      className={`mt-1 text-xs font-semibold ${
                        diff === 0
                          ? 'text-[#136F43] dark:text-emerald-400'
                          : 'text-brass-600 dark:text-brass-300'
                      }`}
                    >
                      {diff === 0 ? 'Lowest 22K rate' : `+${formatInr(diff)} per 10g`}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline dark:divide-white/10">
            {rows.map((r) => (
              <tr key={r.label}>
                <td className="py-3 pr-4 text-ink-600 dark:text-slate-300">{r.label}</td>
                {selected.map((city, idx) => (
                  <td key={`${r.label}-${idx}`} className="py-3 px-4 font-semibold">
                    {formatInr(r.get(city))}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
