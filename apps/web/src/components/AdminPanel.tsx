'use client';

import React, { useState } from 'react';
import {
  INDIAN_CITIES,
  type CitySpreadOverride,
} from '@bharat-bullion/core';
import { RefreshCw, Save, Shield, Trash2 } from 'lucide-react';

export function AdminPanel({
  initialOverrides,
}: {
  initialOverrides: Record<string, CitySpreadOverride>;
}) {
  const [secret, setSecret] = useState('bharat-admin-dev');
  const [citySlug, setCitySlug] = useState('chennai');
  const [goldSpread, setGoldSpread] = useState('580');
  const [silverSpread, setSilverSpread] = useState('3800');
  const [platinumSpread, setPlatinumSpread] = useState('290');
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
      setMessage(`Updated live spread override for ${citySlug}.`);
    } else {
      setMessage('Unauthorized or invalid input. Check ADMIN_SECRET.');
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
    }
  };

  const handleForceSync = async () => {
    const res = await fetch('/api/rates/sync', { method: 'POST' });
    if (res.ok) {
      setMessage('Triggered immediate market spot + USD/INR cache refresh.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-obsidian-900">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold flex items-center gap-2">
              <Shield className="h-6 w-6 text-amber-500" />
              <span>Admin Spread Override & Sync Console</span>
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Fine-tune any city&apos;s local jeweler association spread over the India benchmark without changing code.
            </p>
          </div>
          <button
            type="button"
            onClick={handleForceSync}
            className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Force Market Sync</span>
          </button>
        </div>

        <form onSubmit={handleSave} className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <label className="text-xs font-medium text-slate-500">
            Admin Secret
            <input
              type="password"
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-white/10 dark:bg-obsidian-800"
            />
          </label>

          <label className="text-xs font-medium text-slate-500">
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
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold dark:border-white/10 dark:bg-obsidian-800"
            >
              {INDIAN_CITIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>

          <label className="text-xs font-medium text-slate-500">
            Gold Spread (₹/10g)
            <input
              type="number"
              value={goldSpread}
              onChange={(e) => setGoldSpread(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold dark:border-white/10 dark:bg-obsidian-800"
            />
          </label>

          <label className="text-xs font-medium text-slate-500">
            Silver Spread (₹/1kg)
            <input
              type="number"
              value={silverSpread}
              onChange={(e) => setSilverSpread(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold dark:border-white/10 dark:bg-obsidian-800"
            />
          </label>

          <div className="flex items-end gap-2">
            <label className="w-full text-xs font-medium text-slate-500">
              Platinum (₹/10g)
              <input
                type="number"
                value={platinumSpread}
                onChange={(e) => setPlatinumSpread(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold dark:border-white/10 dark:bg-obsidian-800"
              />
            </label>
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white dark:bg-white dark:text-slate-950 shrink-0"
            >
              <Save className="h-3.5 w-3.5" />
              <span>Save</span>
            </button>
          </div>
        </form>

        {message && <p className="mt-3 text-xs font-semibold text-amber-500">{message}</p>}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-obsidian-900">
        <h2 className="text-base font-bold mb-3">
          Active City Overrides ({Object.keys(overrides).length})
        </h2>
        {Object.keys(overrides).length === 0 ? (
          <p className="text-sm text-slate-400">Using default regional spreads for all cities.</p>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-white/5 text-sm">
            {Object.values(overrides).map((ov) => (
              <div key={ov.citySlug} className="flex items-center justify-between py-2.5">
                <div>
                  <span className="font-bold capitalize">{ov.citySlug}</span> · Gold +{ov.goldSpreadPer10gInr}/10g · Silver +{ov.silverSpreadPerKgInr}/1kg · Platinum +{ov.platinumSpreadPer10gInr}/10g
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(ov.citySlug)}
                  className="p-1.5 text-slate-400 hover:text-rose-500"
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
