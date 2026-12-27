import {
  buildHistoricalSeries,
  computeMetalQuotes,
  getAllCitySummaries,
  getAllStateSummaries,
  type MarketSpotInput,
} from '@bharat-bullion/core';
import { getLatestSnapshot, getSpreadOverrides, saveSnapshot } from './db';

const DEFAULT_FALLBACK_SPOT: MarketSpotInput = {
  xauUsd: 2662.4,
  xagUsd: 31.18,
  xptUsd: 958.5,
  usdInr: 84.85,
  prevXauUsd: 2648.1,
  prevXagUsd: 30.85,
  prevXptUsd: 952.0,
  prevUsdInr: 84.78,
  source: 'cached-baseline-model',
  updatedAt: new Date().toISOString(),
};

async function fetchJsonWithTimeout<T>(
  url: string,
  headers?: Record<string, string>,
  timeoutMs = 3500
): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers,
      signal: controller.signal,
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchUsdInr(): Promise<number | null> {
  // 1. Frankfurter ECB free FX API (no API key needed)
  const frankfurter = await fetchJsonWithTimeout<{ rates?: { INR?: number } }>(
    'https://api.frankfurter.app/latest?from=USD&to=INR'
  );
  if (frankfurter?.rates?.INR && Number.isFinite(frankfurter.rates.INR)) {
    return frankfurter.rates.INR;
  }

  // 2. Open ER-API fallback (no API key needed)
  const openEr = await fetchJsonWithTimeout<{ rates?: { INR?: number } }>(
    'https://open.er-api.com/v6/latest/USD'
  );
  if (openEr?.rates?.INR && Number.isFinite(openEr.rates.INR)) {
    return openEr.rates.INR;
  }

  return null;
}

async function fetchSpotMetal(symbol: 'XAU' | 'XAG' | 'XPT'): Promise<number | null> {
  const goldApiKey = process.env.GOLD_API_KEY?.trim();

  // Optional user-provided GoldAPI.io key
  if (goldApiKey) {
    const paid = await fetchJsonWithTimeout<{ price?: number }>(
      `https://www.goldapi.io/api/${symbol}/USD`,
      { 'x-access-token': goldApiKey }
    );
    if (paid?.price && Number.isFinite(paid.price)) {
      return paid.price;
    }
  }

  // Free public Gold-API endpoint (zero key required, cached by our server TTL)
  const openSpot = await fetchJsonWithTimeout<{ price?: number }>(
    `https://api.gold-api.com/price/${symbol}`
  );
  if (openSpot?.price && Number.isFinite(openSpot.price)) {
    return openSpot.price;
  }

  return null;
}

function anchorPrevRate(
  current: number,
  candidate: number | undefined,
  defaultRatio: number
): number {
  if (candidate && Number.isFinite(candidate) && candidate > 0) {
    const relDiff = Math.abs(current - candidate) / current;
    if (relDiff <= 0.12) {
      return candidate;
    }
  }
  return Number((current * defaultRatio).toFixed(4));
}

export async function syncMarketSpot(force = false): Promise<MarketSpotInput> {
  const latest = getLatestSnapshot();
  const ttlMinutes = Math.max(1, Number(process.env.CACHE_TTL_MINUTES || 15));

  if (!force && latest) {
    const ageMs = Date.now() - new Date(latest.updatedAt).getTime();
    const isPrevAnchored =
      latest.prevXauUsd !== undefined &&
      Math.abs(latest.xauUsd - latest.prevXauUsd) / latest.xauUsd <= 0.12;
    if (ageMs >= 0 && ageMs < ttlMinutes * 60 * 1000 && isPrevAnchored) {
      return latest;
    }
  }

  const [usdInr, xauUsd, xagUsd, xptUsd] = await Promise.all([
    fetchUsdInr(),
    fetchSpotMetal('XAU'),
    fetchSpotMetal('XAG'),
    fetchSpotMetal('XPT'),
  ]);

  const base = latest ?? DEFAULT_FALLBACK_SPOT;
  const usedLiveFeed = Boolean(usdInr || xauUsd || xagUsd || xptUsd);

  const nextXau = xauUsd ?? base.xauUsd;
  const nextXag = xagUsd ?? base.xagUsd;
  const nextXpt = xptUsd ?? base.xptUsd;
  const nextFx = usdInr ?? base.usdInr;

  const snapshot: MarketSpotInput = {
    xauUsd: nextXau,
    xagUsd: nextXag,
    xptUsd: nextXpt,
    usdInr: nextFx,
    prevXauUsd: anchorPrevRate(nextXau, latest?.xauUsd, 0.9965),
    prevXagUsd: anchorPrevRate(nextXag, latest?.xagUsd, 0.9945),
    prevXptUsd: anchorPrevRate(nextXpt, latest?.xptUsd, 0.9975),
    prevUsdInr: anchorPrevRate(nextFx, latest?.usdInr, 0.9992),
    source: usedLiveFeed ? 'live-spot-fx-cached' : 'offline-baseline-cached',
    updatedAt: new Date().toISOString(),
  };

  saveSnapshot(snapshot);
  return snapshot;
}

export async function getMarketQuotesPayload(options?: {
  stateSlug?: string;
  citySlug?: string;
  days?: number;
}) {
  const spot = await syncMarketSpot(false);
  const overrides = getSpreadOverrides();

  const india = computeMetalQuotes(spot, { overrides });
  const selected =
    options?.stateSlug || options?.citySlug
      ? computeMetalQuotes(spot, {
          stateSlug: options.stateSlug,
          citySlug: options.citySlug,
          overrides,
        })
      : india;

  const history = buildHistoricalSeries(selected, options?.days ?? 30);
  const states = getAllStateSummaries(spot, overrides);
  const cities = getAllCitySummaries(spot, overrides);

  return {
    spot,
    india,
    selected,
    history,
    states,
    cities,
    overrides,
  };
}
