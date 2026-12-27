'use client';

import React, { useEffect, useState } from 'react';
import type { MetalQuoteBundle } from '@bharat-bullion/core';
import { Trash2 } from 'lucide-react';
import { formatInr } from './PreferencesProvider';

interface AlertItem {
  id: string;
  citySlug: string;
  cityName: string;
  metal: 'gold_24k' | 'gold_22k' | 'silver_999' | 'platinum_999';
  targetInrPer10gOrKg: number;
  direction: 'below' | 'above';
  contact: string;
  createdAt: string;
}

export function AlertsPanel({
  citySummaries,
}: {
  citySummaries: MetalQuoteBundle[];
}) {
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [citySlug, setCitySlug] = useState('madurai');
  const [metal, setMetal] = useState<AlertItem['metal']>('gold_22k');
  const [direction, setDirection] = useState<'below' | 'above'>('below');
  const [target, setTarget] = useState('115000');
  const [contact, setContact] = useState('');
  const [status, setStatus] = useState<string | null>(null);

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
    const city = citySummaries.find((c) => c.citySlug === citySlug);
    const res = await fetch('/api/alerts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        citySlug,
        cityName: city?.locationName ?? citySlug,
        metal,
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
      setStatus('Enter a valid target price and email or phone number.');
    }
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/alerts?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    loadAlerts();
  };

  const inputClass =
    'rounded-lg border border-hairline bg-alabaster px-3 py-2.5 text-sm font-medium dark:border-white/15 dark:bg-teak-950 dark:text-white';

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-hairline bg-white p-6 dark:border-white/10 dark:bg-teak-900">
        <h1 className="font-serif text-3xl font-semibold text-teak-900 dark:text-white">
          Price target alerts
        </h1>
        <p className="mt-1 text-sm text-ink-600 dark:text-slate-300">
          Track a city price threshold and keep a watchlist of target rates.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="block text-xs font-medium text-ink-600 dark:text-slate-300">
              City
              <select
                value={citySlug}
                onChange={(e) => setCitySlug(e.target.value)}
                className={`${inputClass} mt-1.5 w-full`}
              >
                {citySummaries.map((c) => (
                  <option key={c.citySlug} value={c.citySlug}>
                    {c.locationName} ({c.stateName})
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-xs font-medium text-ink-600 dark:text-slate-300">
              Metal
              <select
                value={metal}
                onChange={(e) => setMetal(e.target.value as AlertItem['metal'])}
                className={`${inputClass} mt-1.5 w-full`}
              >
                <option value="gold_22k">22K Gold (10g)</option>
                <option value="gold_24k">24K Gold (10g)</option>
                <option value="silver_999">999 Silver (1kg)</option>
                <option value="platinum_999">999 Platinum (10g)</option>
              </select>
            </label>

            <label className="block text-xs font-medium text-ink-600 dark:text-slate-300">
              Trigger condition
              <select
                value={direction}
                onChange={(e) => setDirection(e.target.value === 'above' ? 'above' : 'below')}
                className={`${inputClass} mt-1.5 w-full`}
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
                className={`${inputClass} mt-1.5 w-full tabular-nums`}
              />
            </label>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <label className="block flex-1 text-xs font-medium text-ink-600 dark:text-slate-300">
              Email or mobile number
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Enter email address or 10-digit mobile number"
                className={`${inputClass} mt-1.5 w-full`}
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
                  <span className="text-ink-400">({a.metal.replace('_', ' ')})</span>{' '}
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
