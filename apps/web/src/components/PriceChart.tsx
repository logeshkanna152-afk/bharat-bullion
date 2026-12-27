'use client';

import React, { useMemo, useState } from 'react';
import type { HistoricalPoint } from '@bharat-bullion/core';
import { formatInr } from './PreferencesProvider';

type SeriesKey = 'gold24k10g' | 'gold22k10g' | 'silver1kg' | 'platinum10g';

const SERIES_META: Record<
  SeriesKey,
  { label: string; baseGrams: number; color: string }
> = {
  gold24k10g: {
    label: '24K Gold',
    baseGrams: 10,
    color: '#A67C00',
  },
  gold22k10g: {
    label: '22K Gold',
    baseGrams: 10,
    color: '#C59B27',
  },
  silver1kg: {
    label: '999 Silver',
    baseGrams: 1000,
    color: '#4B5754',
  },
  platinum10g: {
    label: '999 Platinum',
    baseGrams: 10,
    color: '#193B35',
  },
};

export function PriceChart({ history }: { history: HistoricalPoint[] }) {
  const [seriesKey, setSeriesKey] = useState<SeriesKey>('gold22k10g');
  const [daysInput, setDaysInput] = useState('30');
  const [gramsInput, setGramsInput] = useState('10');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const meta = SERIES_META[seriesKey];
  const maxAvailableDays = Math.max(2, history.length);

  const activeDays = useMemo(() => {
    const parsed = Math.floor(Number(daysInput));
    if (!Number.isFinite(parsed) || parsed < 2) return 2;
    return Math.min(maxAvailableDays, parsed);
  }, [daysInput, maxAvailableDays]);

  const activeGrams = useMemo(() => {
    const parsed = Number(gramsInput);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
  }, [gramsInput]);

  const visible = useMemo(() => {
    return history.slice(-activeDays).map((p) => {
      const scaledVal = Math.round((p[seriesKey] / meta.baseGrams) * activeGrams);
      return { date: p.date, val: scaledVal };
    });
  }, [history, activeDays, seriesKey, meta.baseGrams, activeGrams]);

  const values = visible.map((p) => p.val);
  const minVal = values.length > 0 ? Math.min(...values) : 0;
  const maxVal = values.length > 0 ? Math.max(...values) : 0;
  const span = Math.max(1, maxVal - minVal);

  const width = 720;
  const height = 220;
  const padX = 12;
  const padY = 20;

  const points = visible.map((p, idx) => {
    const x =
      visible.length <= 1
        ? width / 2
        : padX + (idx / (visible.length - 1)) * (width - padX * 2);
    const y =
      height - padY - ((p.val - minVal) / span) * (height - padY * 2);
    return { x, y, point: p, val: p.val };
  });

  const linePath = points
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');
  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${height - padY} L ${points[0].x.toFixed(1)} ${height - padY} Z`
      : '';

  const activePoint =
    hoverIdx !== null && points[hoverIdx]
      ? points[hoverIdx]
      : points[points.length - 1];

  const firstVal = values[0] ?? 0;
  const lastVal = values[values.length - 1] ?? 0;
  const periodChange = lastVal - firstVal;
  const periodPct = firstVal > 0 ? ((periodChange / firstVal) * 100).toFixed(2) : '0.00';

  const handleSelectSeries = (nextKey: SeriesKey) => {
    setSeriesKey(nextKey);
    if (nextKey === 'silver1kg' && gramsInput === '10') {
      setGramsInput('1000');
    } else if (nextKey !== 'silver1kg' && gramsInput === '1000') {
      setGramsInput('10');
    }
  };

  return (
    <div className="rounded-xl border border-hairline bg-white p-5 dark:border-white/10 dark:bg-teak-900">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex flex-wrap items-baseline gap-2.5">
              <h3 className="font-serif text-xl font-semibold text-teak-900 dark:text-white">
                {meta.label} trend
              </h3>
              <span
                className={`text-xs font-semibold tabular-nums ${
                  periodChange >= 0
                    ? 'text-[#136F43] dark:text-emerald-400'
                    : 'text-[#B42318] dark:text-rose-400'
                }`}
              >
                {periodChange >= 0 ? '+' : ''}
                {periodPct}% over {activeDays} days
              </span>
            </div>
            {activePoint && (
              <div className="mt-1 text-sm text-ink-600 dark:text-slate-300 tabular-nums">
                <span className="font-bold text-ink-900 dark:text-white">
                  {formatInr(activePoint.val)}
                </span>{' '}
                <span>for {activeGrams} gram</span> on <span>{activePoint.point.date}</span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap rounded-lg border border-hairline bg-alabaster p-0.5 dark:border-white/10 dark:bg-teak-950 self-start">
            {(Object.keys(SERIES_META) as SeriesKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => handleSelectSeries(key)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  seriesKey === key
                    ? 'bg-teak-900 text-white dark:bg-brass-400 dark:text-teak-950'
                    : 'text-ink-600 dark:text-slate-300'
                }`}
              >
                {SERIES_META[key].label}
              </button>
            ))}
          </div>
        </div>

        {/* Gram & Days Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-y border-hairline py-2.5 dark:border-white/10">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-medium text-ink-600 dark:text-slate-300 mr-1">
              Grams
            </span>
            {[1, 8, 10, 100, 1000].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGramsInput(String(g))}
                className={`rounded-md border px-2 py-1 text-xs font-medium tabular-nums ${
                  gramsInput !== '' && activeGrams === g
                    ? 'border-teak-900 bg-teak-900 text-white dark:border-brass-300 dark:bg-brass-400 dark:text-teak-950'
                    : 'border-hairline text-ink-600 dark:border-white/15 dark:text-slate-300'
                }`}
              >
                {g === 1000 ? '1kg' : `${g}g`}
              </button>
            ))}
            <input
              type="text"
              inputMode="decimal"
              aria-label="Custom grams for chart"
              placeholder="gram"
              value={gramsInput}
              onChange={(e) => {
                if (e.target.value === '' || /^\d*\.?\d*$/.test(e.target.value)) {
                  setGramsInput(e.target.value);
                }
              }}
              className="w-20 rounded-md border border-hairline bg-alabaster px-2.5 py-1 text-xs font-semibold tabular-nums outline-none focus:border-teak-900 dark:border-white/15 dark:bg-teak-950 dark:text-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-medium text-ink-600 dark:text-slate-300 mr-1">
              Days
            </span>
            {[7, 30, 90, 365].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDaysInput(String(d))}
                className={`rounded-md border px-2 py-1 text-xs font-medium tabular-nums ${
                  daysInput !== '' && activeDays === d
                    ? 'border-teak-900 bg-teak-900 text-white dark:border-brass-300 dark:bg-brass-400 dark:text-teak-950'
                    : 'border-hairline text-ink-600 dark:border-white/15 dark:text-slate-300'
                }`}
              >
                {d === 365 ? '1Y' : `${d}D`}
              </button>
            ))}
            <input
              type="text"
              inputMode="numeric"
              aria-label="Custom days for chart"
              placeholder="Days"
              value={daysInput}
              onChange={(e) => {
                if (e.target.value === '' || /^\d+$/.test(e.target.value)) {
                  setDaysInput(e.target.value);
                }
              }}
              className="w-16 rounded-md border border-hairline bg-alabaster px-2 py-1 text-xs font-semibold tabular-nums outline-none focus:border-teak-900 dark:border-white/15 dark:bg-teak-950 dark:text-white"
            />
          </div>
        </div>
      </div>

      <div className="mt-4 w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-52 w-full select-none"
          onMouseLeave={() => setHoverIdx(null)}
        >
          <defs>
            <linearGradient id={`grad-${seriesKey}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={meta.color} stopOpacity="0.18" />
              <stop offset="100%" stopColor={meta.color} stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {[0.25, 0.5, 0.75].map((ratio) => (
            <line
              key={ratio}
              x1={padX}
              x2={width - padX}
              y1={padY + ratio * (height - padY * 2)}
              y2={padY + ratio * (height - padY * 2)}
              stroke="currentColor"
              strokeOpacity="0.08"
              strokeWidth="1"
            />
          ))}

          {areaPath && <path d={areaPath} fill={`url(#grad-${seriesKey})`} />}
          {linePath && (
            <path
              d={linePath}
              fill="none"
              stroke={meta.color}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {activePoint && (
            <>
              <line
                x1={activePoint.x}
                y1={padY}
                x2={activePoint.x}
                y2={height - padY}
                stroke={meta.color}
                strokeDasharray="3 3"
                strokeOpacity="0.55"
              />
              <circle
                cx={activePoint.x}
                cy={activePoint.y}
                r="4.5"
                fill={meta.color}
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            </>
          )}

          {points.map((pt, idx) => (
            <rect
              key={pt.point.date}
              x={pt.x - width / Math.max(1, points.length) / 2}
              y={0}
              width={width / Math.max(1, points.length)}
              height={height}
              fill="transparent"
              onMouseEnter={() => setHoverIdx(idx)}
            />
          ))}
        </svg>

        <div className="flex justify-between border-t border-hairline pt-2 text-xs text-ink-600 dark:border-white/10 dark:text-slate-400 tabular-nums">
          <span>Period low ({activeGrams} gram): {formatInr(minVal)}</span>
          <span>Period high ({activeGrams} gram): {formatInr(maxVal)}</span>
        </div>
      </div>
    </div>
  );
}
