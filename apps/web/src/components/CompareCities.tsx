'use client';

import React, { useMemo, useState } from 'react';
import type { MetalQuoteBundle } from '@bharat-bullion/core';
import { formatInr } from './PreferencesProvider';

export function CompareCities({
  citySummaries,
}: {
  citySummaries: MetalQuoteBundle[];
}) {
  const [cityA, setCityA] = useState('chennai');
  const [cityB, setCityB] = useState('mumbai');
  const [cityC, setCityC] = useState('new-delhi');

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

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-obsidian-900">
        <h1 className="text-2xl font-extrabold">Compare Indian Cities Side-by-Side</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          See exact state & local bullion spread differences across any 3 cities in India.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { label: 'City 1', val: cityA, set: setCityA },
            { label: 'City 2', val: cityB, set: setCityB },
            { label: 'City 3', val: cityC, set: setCityC },
          ].map((slot) => (
            <label key={slot.label} className="block text-xs font-medium text-slate-500">
              {slot.label}
              <select
                value={slot.val}
                onChange={(e) => slot.set(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-900 dark:border-white/10 dark:bg-obsidian-800 dark:text-white"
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

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {selected.map((city, idx) => {
          const diff = city.gold['22K'].per10g - min22k;
          return (
            <div
              key={`${city.citySlug}-${idx}`}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-obsidian-900 space-y-4"
            >
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold">{city.locationName}</h2>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      diff === 0
                        ? 'bg-emerald-500/15 text-emerald-500'
                        : 'bg-amber-500/15 text-amber-500'
                    }`}
                  >
                    {diff === 0 ? 'Lowest 22K' : `+${formatInr(diff)} / 10g`}
                  </span>
                </div>
                <div className="text-xs text-slate-400">{city.stateName}</div>
              </div>

              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">24K Gold (10g)</span>
                  <span className="font-bold">{formatInr(city.gold['24K'].per10g)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">22K Gold (10g)</span>
                  <span className="font-bold text-amber-500">{formatInr(city.gold['22K'].per10g)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">22K Sovereign (8g)</span>
                  <span className="font-semibold">{formatInr(city.gold['22K'].per8g)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">18K Gold (10g)</span>
                  <span className="font-semibold">{formatInr(city.gold['18K'].per10g)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">999 Silver (1kg)</span>
                  <span className="font-semibold">{formatInr(city.silver['999'].per1kg)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">999 Platinum (10g)</span>
                  <span className="font-semibold">{formatInr(city.platinum['999'].per10g)}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
