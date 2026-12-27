'use client';

import React, { useState } from 'react';
import {
  INDIAN_CITIES,
  type CitySpreadOverride,
} from '@bharat-bullion/core';
import { RefreshCw, Save, Trash2 } from 'lucide-react';

export function AdminPanel({
  initialOverrides,
}: {
  initialOverrides: Record<string, CitySpreadOverride>;
}) {
  const [secret, setSecret] = useState('');
  const [citySlug, setCitySlug] = useState('madurai');
  const [goldSpread, setGoldSpread] = useState('1915');
  const [silverSpread, setSilverSpread] = useState('16330');
  const [platinumSpread, setPlatinumSpread] = useState('295');
  const [overrides, setOverrides] = useState(initialOverrides);
  const [message, setMessage] = useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/spreads', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-secret': secret,
      },
      body: JSON.stringify({
        citySlug,
        goldSpreadPer10gInr: Number(goldSpread),
        silverSpreadPerKgInr: Number(silverSpread),
        platinumSpreadPer10gInr: Number(platinumSpread),
      }),
    });

    if (res.ok) {
      const data = (await res.json()) as { override: CitySpreadOverride };
      setOverrides((prev) => ({ ...prev, [citySlug]: data.override }));
      setMessage(`Saved spread override for ${citySlug}.`);
    } else {
      setMessage('Secret did not match. Enter your ADMIN_SECRET to save spread changes.');
    }
  };

  const handleDelete = async (slug: string) => {
    const res = await fetch(
      `/api/admin/spreads?citySlug=${encodeURIComponent(slug)}`,
      {
        method: 'DELETE',
        headers: { 'x-admin-secret': secret },
      }
    );
    if (res.ok) {
      setOverrides((prev) => {
        const copy = { ...prev };
        delete copy[slug];
        return copy;
      });
    } else {
      setMessage('Enter your ADMIN_SECRET above before removing an override.');
    }
  };

  const handleForceSync = async () => {
    const res = await fetch('/api/rates/sync', { method: 'POST' });
    if (res.ok) {
      setMessage('Refreshed live spot and currency rates.');
    } else {
      setMessage('Scheduled market sync is protected by CRON_SECRET.');
    }
  };

  const inputClass =
    'mt-1.5 w-full rounded-lg border border-hairline bg-alabaster px-3 py-2 text-sm font-semibold tabular-nums dark:border-white/15 dark:bg-teak-950 dark:text-white';

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-hairline bg-white p-6 dark:border-white/10 dark:bg-teak-900">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-serif text-3xl font-semibold text-teak-900 dark:text-white">
              City spread adjustments
            </h1>
            <p className="mt-1 text-sm text-ink-600 dark:text-slate-300">
              Adjust any city&apos;s local bullion association spread over the India landed rate.
            </p>
          </div>
          <button
            type="button"
            onClick={handleForceSync}
            className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-alabaster px-3.5 py-2 text-xs font-semibold text-ink-900 hover:border-teak-900 dark:border-white/15 dark:bg-teak-950 dark:text-white"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Refresh market feed</span>
          </button>
        </div>

        <form onSubmit={handleSave} className="mt-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <label className="text-xs font-medium text-ink-600 dark:text-slate-300">
              Admin passphrase
              <input
                type="password"
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
                placeholder="Enter ADMIN_SECRET"
                className={inputClass}
              />
            </label>

            <label className="text-xs font-medium text-ink-600 dark:text-slate-300">
              City
              <select
                value={citySlug}
                onChange={(e) => {
                  const slug = e.target.value;
                  setCitySlug(slug);
                  const c = INDIAN_CITIES.find((x) => x.slug === slug);
                  if (c) {
                    setGoldSpread(String(c.goldSpreadPer10gInr));
                    setSilverSpread(String(c.silverSpreadPerKgInr));
                    setPlatinumSpread(String(c.platinumSpreadPer10gInr));
                  }
                }}
                className={inputClass}
              >
                {INDIAN_CITIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-xs font-medium text-ink-600 dark:text-slate-300">
              Gold spread (₹ per 10g)
              <input
                type="text"
                inputMode="decimal"
                value={goldSpread}
                onChange={(e) => setGoldSpread(e.target.value)}
                className={inputClass}
              />
            </label>

            <label className="text-xs font-medium text-ink-600 dark:text-slate-300">
              Silver spread (₹ per 1kg)
              <input
                type="text"
                inputMode="decimal"
                value={silverSpread}
                onChange={(e) => setSilverSpread(e.target.value)}
                className={inputClass}
              />
            </label>

            <label className="text-xs font-medium text-ink-600 dark:text-slate-300">
              Platinum spread (₹ per 10g)
              <input
                type="text"
                inputMode="decimal"
                value={platinumSpread}
                onChange={(e) => setPlatinumSpread(e.target.value)}
                className={inputClass}
              />
            </label>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-teak-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teak-800 dark:bg-brass-400 dark:text-teak-950"
            >
              <Save className="h-4 w-4" />
              <span>Save spread override</span>
            </button>
          </div>
        </form>

        {message && <p className="mt-3 text-xs font-medium text-brass-600 dark:text-brass-300">{message}</p>}
      </div>

      <div className="rounded-xl border border-hairline bg-white p-6 dark:border-white/10 dark:bg-teak-900">
        <h2 className="font-serif text-xl font-semibold text-teak-900 dark:text-white mb-3">
          Active overrides ({Object.keys(overrides).length})
        </h2>
        {Object.keys(overrides).length === 0 ? (
          <p className="text-sm text-ink-400">All cities are currently using their default regional spreads.</p>
        ) : (
          <div className="divide-y divide-hairline dark:divide-white/10 text-sm tabular-nums">
            {Object.values(overrides).map((ov) => (
              <div key={ov.citySlug} className="flex items-center justify-between py-2.5">
                <div>
                  <span className="font-semibold capitalize">{ov.citySlug}</span> — Gold +{ov.goldSpreadPer10gInr}/10g, Silver +{ov.silverSpreadPerKgInr}/1kg, Platinum +{ov.platinumSpreadPer10gInr}/10g
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(ov.citySlug)}
                  aria-label="Remove override"
                  className="p-1.5 text-ink-400 hover:text-[#B42318]"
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
