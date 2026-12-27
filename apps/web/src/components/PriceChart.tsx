'use client';

import React, { useMemo, useState } from 'react';
import type { HistoricalPoint } from '@bharat-bullion/core';
import { formatInr } from './PreferencesProvider';

type SeriesKey = 'gold24k10g' | 'gold22k10g' | 'silver1kg' | 'platinum10g';

const SERIES_META: Record<
  SeriesKey,
  { label: string; unit: string; color: string; bg: string }
> = {
  gold24k10g: {
    label: '24K Gold',
    unit: 'per 10g',
    color: '#f59e0b',
    bg: 'rgba(245, 158, 11, 0.16)',
  },
  gold22k10g: {
    label: '22K Gold',
    unit: 'per 10g',
    color: '#fbbf24',
    bg: 'rgba(251, 191, 36, 0.16)',
  },
  silver1kg: {
    label: '999 Silver',
    unit: 'per 1kg',
    color: '#94a3b8',
    bg: 'rgba(148, 163, 184, 0.18)',
  },
  platinum10g: {
    label: '999 Platinum',
    unit: 'per 10g',
    color: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.16)',
  },
};

export function PriceChart({ history }: { history: HistoricalPoint[] }) {
  const [seriesKey, setSeriesKey] = useState<SeriesKey>('gold22k10g');
  const [range, setRange] = useState<7 | 30 | 90 | 365>(30);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const visible = useMemo(() => {
    return history.slice(-Math.min(range, history.length));
  }, [history, range]);

  const values = visible.map((p) => p[seriesKey]);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const span = Math.max(1, maxVal - minVal);

  const width = 720;
  const height = 220;
  const padX = 16;
  const padY = 20;

  const points = visible.map((p, idx) => {
    const x =
      visible.length <= 1
        ? width / 2
        : padX + (idx / (visible.length - 1)) * (width - padX * 2);
    const y =
      height - padY - ((p[seriesKey] - minVal) / span) * (height - padY * 2);
    return { x, y, point: p, val: p[seriesKey] };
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
  const meta = SERIES_META[seriesKey];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-obsidian-900">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold">{meta.label} Price Trend</h3>
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                periodChange >= 0
                  ? 'bg-emerald-500/15 text-emerald-500'
                  : 'bg-rose-500/15 text-rose-500'
              }`}
            >
              {periodChange >= 0 ? '+' : ''}
              {periodPct}% ({range}D)
            </span>
          </div>
          {activePoint && (
            <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              <span className="font-bold text-slate-900 dark:text-white">
                {formatInr(activePoint.val)}
              </span>{' '}
              <span>({meta.unit})</span> · <span>{activePoint.point.date}</span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-xl bg-slate-100 p-1 dark:bg-obsidian-800">
            {(Object.keys(SERIES_META) as SeriesKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setSeriesKey(key)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  seriesKey === key
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {SERIES_META[key].label}
              </button>
            ))}
          </div>

          <div className="flex rounded-xl bg-slate-100 p-1 dark:bg-obsidian-800">
            {([7, 30, 90, 365] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRange(r)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  range === r
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {r === 365 ? '1Y' : `${r}D`}
              </button>
            ))}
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
              <stop offset="0%" stopColor={meta.color} stopOpacity="0.32" />
              <stop offset="100%" stopColor={meta.color} stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {areaPath && (
            <path d={areaPath} fill={`url(#grad-${seriesKey})`} />
          )}
          {linePath && (
            <path
              d={linePath}
              fill="none"
              stroke={meta.color}
              strokeWidth="2.5"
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
                strokeDasharray="4 4"
                strokeOpacity="0.5"
              />
              <circle
                cx={activePoint.x}
                cy={activePoint.y}
                r="5"
                fill={meta.color}
                stroke="#090b10"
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

        <div className="flex justify-between text-[11px] text-slate-400 px-2">
          <span>Low: {formatInr(minVal)}</span>
          <span>High: {formatInr(maxVal)}</span>
        </div>
      </div>
    </div>
  );
}
