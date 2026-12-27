import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  computeMetalQuotes,
  getAllCitySummaries,
  getAllStateSummaries,
  type MarketSpotInput,
  type MetalQuoteBundle,
} from '@bharat-bullion/core';

const CACHE_KEY = 'bb_mobile_spot_cache_v1';

const BASELINE_SPOT: MarketSpotInput = {
  xauUsd: 2662.4,
  xagUsd: 31.18,
  xptUsd: 958.5,
  usdInr: 84.85,
  prevXauUsd: 2648.1,
  prevXagUsd: 30.85,
  prevXptUsd: 952.0,
  prevUsdInr: 84.78,
  source: 'mobile-offline-engine',
  updatedAt: new Date().toISOString(),
};

export interface MobileRatesPayload {
  spot: MarketSpotInput;
  selected: MetalQuoteBundle;
  states: MetalQuoteBundle[];
  cities: MetalQuoteBundle[];
}

export function formatInr(val: number): string {
  return `₹${Math.round(val).toLocaleString('en-IN')}`;
}

export async function fetchMobileRates(options?: {
  stateSlug?: string;
  citySlug?: string;
}): Promise<MobileRatesPayload> {
  const apiBase = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';
  const params = new URLSearchParams();
  if (options?.stateSlug) params.set('state', options.stateSlug);
  if (options?.citySlug) params.set('city', options.citySlug);

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(`${apiBase}/api/rates?${params.toString()}`, {
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (res.ok) {
      const data = (await res.json()) as MobileRatesPayload;
      await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(data.spot));
      return data;
    }
  } catch {
    // Fall back to AsyncStorage cached spot or baseline engine
  }

  let spot = BASELINE_SPOT;
  try {
    const cached = await AsyncStorage.getItem(CACHE_KEY);
    if (cached) {
      spot = JSON.parse(cached) as MarketSpotInput;
    }
  } catch {
    // ignore cache parse errors
  }

  const selected = computeMetalQuotes(spot, {
    stateSlug: options?.stateSlug,
    citySlug: options?.citySlug,
  });

  return {
    spot,
    selected,
    states: getAllStateSummaries(spot),
    cities: getAllCitySummaries(spot),
  };
}
