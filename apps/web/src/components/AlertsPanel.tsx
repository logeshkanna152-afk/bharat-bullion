'use client';

import React, { useEffect, useState } from 'react';
import type { MetalQuoteBundle } from '@bharat-bullion/core';
import { Bell, Trash2 } from 'lucide-react';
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
  const [citySlug, setCitySlug] = useState('chennai');
  const [metal, setMetal] = useState<AlertItem['metal']>('gold_22k');
  const [direction, setDirection] = useState<'below' | 'above'>('below');
  const [target, setTarget] = useState('72000');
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
      setStatus('Price alert saved to SQLite watchlist.');
      setContact('');
      loadAlerts();
    } else {
      setStatus('Please enter a valid target price and email/phone.');
    }
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/alerts?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    loadAlerts();
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-obsidian-900">
        <h1 className="text-2xl font-extrabold flex items-center gap-2">
          <Bell className="h-6 w-6 text-amber-500" />
          <span>Price Drop & Target Alerts</span>
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Set target thresholds for any Indian city. Alerts are stored in your local SQLite / cloud database ready for cron/FCM dispatch.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <select
            value={citySlug}
            onChange={(e) => setCitySlug(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold dark:border-white/10 dark:bg-obsidian-800"
          >
            {citySummaries.map((c) => (
              <option key={c.citySlug} value={c.citySlug}>
                {c.locationName} ({c.stateName})
              </option>
            ))}
          </select>

          <select
            value={metal}
            onChange={(e) => setMetal(e.target.value as AlertItem['metal'])}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold dark:border-white/10 dark:bg-obsidian-800"
          >
            <option value="gold_22k">22K Gold (10g)</option>
            <option value="gold_24k">24K Gold (10g)</option>
            <option value="silver_999">999 Silver (1kg)</option>
            <option value="platinum_999">999 Platinum (10g)</option>
          </select>

          <select
            value={direction}
            onChange={(e) => setDirection(e.target.value === 'above' ? 'above' : 'below')}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold dark:border-white/10 dark:bg-obsidian-800"
          >
            <option value="below">Drops Below (≤)</option>
            <option value="above">Rises Above (≥)</option>
          </select>

          <input
            type="number"
            min={100}
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="Target ₹"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold dark:border-white/10 dark:bg-obsidian-800"
          />

          <div className="flex gap-2">
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="Email or Mobile"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm dark:border-white/10 dark:bg-obsidian-800"
            />
            <button
              type="submit"
              className="rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-400 shrink-0"
            >
              Save
            </button>
          </div>
        </form>

        {status && <p className="mt-3 text-xs font-medium text-amber-500">{status}</p>}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-obsidian-900">
        <h2 className="text-base font-bold mb-3">Active Watchlist ({alerts.length})</h2>
        {alerts.length === 0 ? (
          <p className="text-sm text-slate-400">No alerts created yet. Add one above!</p>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-white/5">
            {alerts.map((a) => (
              <div key={a.id} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <span className="font-bold">{a.cityName}</span> ·{' '}
                  <span className="uppercase text-xs font-semibold text-amber-500">{a.metal}</span>{' '}
                  <span>{a.direction === 'below' ? '≤' : '≥'}</span>{' '}
                  <span className="font-bold">{formatInr(a.targetInrPer10gOrKg)}</span>
                  <div className="text-xs text-slate-400">Notify: {a.contact}</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(a.id)}
                  className="rounded-lg p-2 text-slate-400 hover:bg-rose-500/10 hover:text-rose-500"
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
