'use client';

import React, { useEffect, useMemo, useState } from 'react';
import type { MetalQuoteBundle } from '@bharat-bullion/core';
import { Trash2 } from 'lucide-react';
import { formatInr } from './PreferencesProvider';

type AlertMetal = 'gold_24k' | 'gold_22k' | 'gold_18k' | 'silver_999' | 'platinum_999';

interface AlertItem {
  id: string;
  citySlug: string;
  cityName: string;
  metal: AlertMetal;
  weightGrams: number;
  targetInrPer10gOrKg: number;
  direction: 'below' | 'above';
  contact: string;
  createdAt: string;
}

const METAL_LABELS: Record<AlertMetal, string> = {
  gold_24k: '24K Gold',
  gold_22k: '22K Gold',
  gold_18k: '18K Gold',
  silver_999: '999 Silver',
  platinum_999: '999 Platinum',
};

export function AlertsPanel({
  citySummaries,
}: {
  citySummaries: MetalQuoteBundle[];
}) {
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [citySlug, setCitySlug] = useState('madurai');
  const [metal, setMetal] = useState<AlertMetal>('gold_22k');
  const [weightInput, setWeightInput] = useState('10');
  const [direction, setDirection] = useState<'below' | 'above'>('below');
  const [target, setTarget] = useState('115000');
  const [contact, setContact] = useState('');
  const [status, setStatus] = useState<string | null>(null);

  const selectedCity = useMemo(
    () => citySummaries.find((c) => c.citySlug === citySlug) ?? citySummaries[0],
    [citySummaries, citySlug]
  );

  const numericWeight = useMemo(() => {
    const n = Number(weightInput);
    return Number.isFinite(n) && n > 0 ? n : 0;
  }, [weightInput]);

  const liveRateForWeight = useMemo(() => {
    if (!selectedCity || numericWeight <= 0) return 0;
    let per1g = 0;
    switch (metal) {
      case 'gold_24k':
        per1g = selectedCity.gold['24K'].per1g;
        break;
      case 'gold_22k':
        per1g = selectedCity.gold['22K'].per1g;
        break;
      case 'gold_18k':
        per1g = selectedCity.gold['18K'].per1g;
        break;
      case 'silver_999':
        per1g = selectedCity.silver['999'].per1g;
        break;
      case 'platinum_999':
        per1g = selectedCity.platinum['999'].per1g;
        break;
    }
    return Math.round(per1g * numericWeight);
  }, [selectedCity, metal, numericWeight]);

  const loadAlerts = async () => {
    const res = await fetch('/api/alerts');
    if (res.ok) {
      const data = (await res.json()) as { alerts: AlertItem[] };
      setAlerts(data.alerts);
    }
  };

  useEffect(() => {
    loadAlerts();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/alerts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        citySlug,
        cityName: selectedCity?.locationName ?? citySlug,
        metal,
        weightGrams: numericWeight,
        direction,
        targetInrPer10gOrKg: Number(target),
        contact,
      }),
    });

    if (res.ok) {
      setStatus('Price alert saved.');
      setContact('');
      loadAlerts();
    } else {
      setStatus('Enter a valid gram weight, target price, and email or phone number.');
    }
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/alerts?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    loadAlerts();
  };

  const inputClass =
    'mt-1.5 w-full rounded-lg border border-hairline bg-alabaster px-3 py-2.5 text-sm font-medium dark:border-white/15 dark:bg-teak-950 dark:text-white';

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-hairline bg-white p-6 dark:border-white/10 dark:bg-teak-900">
        <h1 className="font-serif text-3xl font-semibold text-teak-900 dark:text-white">
          Price target alerts
        </h1>
        <p className="mt-1 text-sm text-ink-600 dark:text-slate-300">
          Pick a city, metal, and exact gram weight to track your target rate.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <label className="block text-xs font-medium text-ink-600 dark:text-slate-300">
              City
              <select
                value={citySlug}
                onChange={(e) => setCitySlug(e.target.value)}
                className={inputClass}
              >
                {citySummaries.map((c) => (
                  <option key={c.citySlug} value={c.citySlug}>
                    {c.locationName} ({c.stateName})
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-xs font-medium text-ink-600 dark:text-slate-300">
              Metal &amp; purity
              <select
                value={metal}
                onChange={(e) => setMetal(e.target.value as AlertMetal)}
                className={inputClass}
              >
                <option value="gold_22k">22K Gold</option>
                <option value="gold_24k">24K Gold</option>
                <option value="gold_18k">18K Gold</option>
                <option value="silver_999">999 Silver</option>
                <option value="platinum_999">999 Platinum</option>
              </select>
            </label>

            <label className="block text-xs font-medium text-ink-600 dark:text-slate-300">
              Weight in grams
              <input
                type="text"
                inputMode="decimal"
                placeholder="10"
                value={weightInput}
                onChange={(e) => {
                  if (e.target.value === '' || /^\d*\.?\d*$/.test(e.target.value)) {
                    setWeightInput(e.target.value);
                  }
                }}
                className={`${inputClass} tabular-nums`}
              />
            </label>

            <label className="block text-xs font-medium text-ink-600 dark:text-slate-300">
              Trigger condition
              <select
                value={direction}
                onChange={(e) => setDirection(e.target.value === 'above' ? 'above' : 'below')}
                className={inputClass}
              >
                <option value="below">Drops below</option>
                <option value="above">Rises above</option>
              </select>
            </label>

            <label className="block text-xs font-medium text-ink-600 dark:text-slate-300">
              Target price (₹)
              <input
                type="text"
                inputMode="decimal"
                value={target}
                onChange={(e) => {
                  if (e.target.value === '' || /^\d+$/.test(e.target.value)) {
                    setTarget(e.target.value);
                  }
                }}
                placeholder="e.g. 115000"
                className={`${inputClass} tabular-nums`}
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-600 dark:text-slate-300">
            <div className="flex flex-wrap items-center gap-1.5">
              {[1, 8, 10, 50, 100, 1000].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setWeightInput(String(g))}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium tabular-nums ${
                    numericWeight === g
                      ? 'border-teak-900 bg-teak-900 text-white dark:border-brass-300 dark:bg-brass-400 dark:text-teak-950'
                      : 'border-hairline text-ink-600 dark:border-white/15 dark:text-slate-300'
                  }`}
                >
                  {g === 1000 ? '1 kg (1000g)' : `${g}g`}
                </button>
              ))}
            </div>

            {liveRateForWeight > 0 && (
              <div className="tabular-nums">
                Current {selectedCity?.locationName} rate for {numericWeight}g:{' '}
                <button
                  type="button"
                  onClick={() => setTarget(String(liveRateForWeight))}
                  className="font-semibold text-teak-900 underline underline-offset-4 hover:text-brass-600 dark:text-brass-300"
                >
                  {formatInr(liveRateForWeight)} (use as target)
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <label className="block flex-1 text-xs font-medium text-ink-600 dark:text-slate-300">
              Email or mobile number
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Enter email address or 10-digit mobile number"
                className={inputClass}
              />
            </label>
            <button
              type="submit"
              className="rounded-lg bg-teak-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teak-800 dark:bg-brass-400 dark:text-teak-950 shrink-0"
            >
              Save alert
            </button>
          </div>
        </form>

        {status && <p className="mt-3 text-xs font-medium text-brass-600 dark:text-brass-300">{status}</p>}
      </div>

      <div className="rounded-xl border border-hairline bg-white p-6 dark:border-white/10 dark:bg-teak-900">
        <h2 className="font-serif text-xl font-semibold text-teak-900 dark:text-white mb-3">
          Saved watchlist ({alerts.length})
        </h2>
        {alerts.length === 0 ? (
          <p className="text-sm text-ink-400">No price alerts saved yet. Create one above to start tracking.</p>
        ) : (
          <div className="divide-y divide-hairline dark:divide-white/10">
            {alerts.map((a) => (
              <div key={a.id} className="flex items-center justify-between py-3 text-sm tabular-nums">
                <div>
                  <span className="font-semibold">{a.cityName}</span>{' '}
                  <span className="text-ink-400">
                    ({METAL_LABELS[a.metal] ?? a.metal} for {a.weightGrams ?? 10}g)
                  </span>{' '}
                  <span>{a.direction === 'below' ? '≤' : '≥'}</span>{' '}
                  <span className="font-bold text-teak-900 dark:text-brass-300">
                    {formatInr(a.targetInrPer10gOrKg)}
                  </span>
                  <div className="text-xs text-ink-400">Contact: {a.contact}</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(a.id)}
                  aria-label="Delete alert"
                  className="rounded-md p-2 text-ink-400 hover:text-[#B42318]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
