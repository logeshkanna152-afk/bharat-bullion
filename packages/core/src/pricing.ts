import { getCityBySlug, getStateBySlug, INDIAN_CITIES, INDIAN_STATES } from './locations';
import type {
  CitySpreadOverride,
  GoldPurity,
  HistoricalPoint,
  MarketSpotInput,
  MetalQuoteBundle,
  PlatinumPurity,
  PriceLine,
  SilverPurity,
} from './types';

const TROY_OUNCE_IN_GRAMS = 31.1034768;
// Indian retail bullion parity (Customs duty + AIDC + domestic clearing/MCX basis)
const DEFAULT_GOLD_INDIA_MULTIPLIER = 0.154;
const DEFAULT_SILVER_INDIA_MULTIPLIER = 0.168;
const DEFAULT_PLATINUM_INDIA_MULTIPLIER = 0.02;

const GOLD_PURITY_FACTORS: Record<GoldPurity, number> = {
  '24K': 1.0,
  '22K': 22 / 24,
  '18K': 18 / 24,
  '14K': 14 / 24,
};

const SILVER_PURITY_FACTORS: Record<SilverPurity, number> = {
  '999': 1.0,
  '925': 0.925,
};

const PLATINUM_PURITY_FACTORS: Record<PlatinumPurity, number> = {
  '999': 1.0,
};

function roundInr(value: number): number {
  return Math.round(value);
}

function roundPercent(value: number): number {
  return Math.round(value * 100) / 100;
}

function buildPriceLine(
  purity: string,
  currentPer1g: number,
  prevPer1g: number
): PriceLine {
  const per1g = roundInr(currentPer1g);
  const per8g = roundInr(currentPer1g * 8);
  const per10g = roundInr(currentPer1g * 10);
  const per100g = roundInr(currentPer1g * 100);
  const per1kg = roundInr(currentPer1g * 1000);

  const prev10g = roundInr(prevPer1g * 10);
  const delta10g = per10g - prev10g;
  const delta1g = roundInr(currentPer1g - prevPer1g);
  const deltaPercent = prev10g > 0 ? roundPercent((delta10g / prev10g) * 100) : 0;

  return {
    purity,
    per1g,
    per8g,
    per10g,
    per100g,
    per1kg,
    delta10g,
    delta1g,
    deltaPercent,
  };
}

function spotToLandedInrPerGram(
  spotUsdPerOz: number,
  usdInr: number,
  dutyMultiplier: number
): number {
  const rawInrPerGram = (spotUsdPerOz / TROY_OUNCE_IN_GRAMS) * usdInr;
  return rawInrPerGram * (1 + dutyMultiplier);
}

export function computeMetalQuotes(
  spot: MarketSpotInput,
  options?: {
    stateSlug?: string;
    citySlug?: string;
    overrides?: Record<string, CitySpreadOverride>;
  }
): MetalQuoteBundle {
  const goldDuty = spot.indiaDutyMultiplier ?? DEFAULT_GOLD_INDIA_MULTIPLIER;
  const silverDuty = spot.indiaDutyMultiplier ?? DEFAULT_SILVER_INDIA_MULTIPLIER;
  const platinumDuty = spot.indiaDutyMultiplier ?? DEFAULT_PLATINUM_INDIA_MULTIPLIER;
  const prevUsdInr = spot.prevUsdInr ?? spot.usdInr * 0.999;
  const prevXau = spot.prevXauUsd ?? spot.xauUsd * 0.996;
  const prevXag = spot.prevXagUsd ?? spot.xagUsd * 0.994;
  const prevXpt = spot.prevXptUsd ?? spot.xptUsd * 0.997;

  let locationLevel: 'india' | 'state' | 'city' = 'india';
  let locationName = 'India (National Benchmark)';
  let stateName: string | undefined;
  let stateSlug: string | undefined;
  let citySlug: string | undefined;

  // National average spread above raw landed price
  let goldSpreadPer10g = 280;
  let silverSpreadPerKg = 1900;
  let platinumSpreadPer10g = 170;

  if (options?.stateSlug) {
    const state = getStateBySlug(options.stateSlug);
    if (state) {
      locationLevel = 'state';
      locationName = state.name;
      stateName = state.name;
      stateSlug = state.slug;
      goldSpreadPer10g = state.goldSpreadPer10gInr;
      silverSpreadPerKg = state.silverSpreadPerKgInr;
      platinumSpreadPer10g = state.platinumSpreadPer10gInr;

      if (options.citySlug) {
        const city = getCityBySlug(state.slug, options.citySlug);
        if (city) {
          locationLevel = 'city';
          locationName = city.name;
          citySlug = city.slug;
          const override = options.overrides?.[city.slug];
          goldSpreadPer10g = override?.goldSpreadPer10gInr ?? city.goldSpreadPer10gInr;
          silverSpreadPerKg = override?.silverSpreadPerKgInr ?? city.silverSpreadPerKgInr;
          platinumSpreadPer10g =
            override?.platinumSpreadPer10gInr ?? city.platinumSpreadPer10gInr;
        }
      }
    }
  } else if (options?.citySlug) {
    const city = INDIAN_CITIES.find((c) => c.slug === options.citySlug);
    if (city) {
      const state = getStateBySlug(city.stateSlug);
      locationLevel = 'city';
      locationName = city.name;
      stateName = state?.name;
      stateSlug = state?.slug;
      citySlug = city.slug;
      const override = options.overrides?.[city.slug];
      goldSpreadPer10g = override?.goldSpreadPer10gInr ?? city.goldSpreadPer10gInr;
      silverSpreadPerKg = override?.silverSpreadPerKgInr ?? city.silverSpreadPerKgInr;
      platinumSpreadPer10g =
        override?.platinumSpreadPer10gInr ?? city.platinumSpreadPer10gInr;
    }
  }

  const base24kPer1g =
    spotToLandedInrPerGram(spot.xauUsd, spot.usdInr, goldDuty) + goldSpreadPer10g / 10;
  const prev24kPer1g =
    spotToLandedInrPerGram(prevXau, prevUsdInr, goldDuty) + goldSpreadPer10g / 10;

  const baseSilverPer1g =
    spotToLandedInrPerGram(spot.xagUsd, spot.usdInr, silverDuty) + silverSpreadPerKg / 1000;
  const prevSilverPer1g =
    spotToLandedInrPerGram(prevXag, prevUsdInr, silverDuty) + silverSpreadPerKg / 1000;

  const basePlatinumPer1g =
    spotToLandedInrPerGram(spot.xptUsd, spot.usdInr, platinumDuty) + platinumSpreadPer10g / 10;
  const prevPlatinumPer1g =
    spotToLandedInrPerGram(prevXpt, prevUsdInr, platinumDuty) + platinumSpreadPer10g / 10;

  const gold = {
    '24K': buildPriceLine('24K', base24kPer1g * GOLD_PURITY_FACTORS['24K'], prev24kPer1g * GOLD_PURITY_FACTORS['24K']),
    '22K': buildPriceLine('22K', base24kPer1g * GOLD_PURITY_FACTORS['22K'], prev24kPer1g * GOLD_PURITY_FACTORS['22K']),
    '18K': buildPriceLine('18K', base24kPer1g * GOLD_PURITY_FACTORS['18K'], prev24kPer1g * GOLD_PURITY_FACTORS['18K']),
    '14K': buildPriceLine('14K', base24kPer1g * GOLD_PURITY_FACTORS['14K'], prev24kPer1g * GOLD_PURITY_FACTORS['14K']),
  };

  const silver = {
    '999': buildPriceLine('999', baseSilverPer1g * SILVER_PURITY_FACTORS['999'], prevSilverPer1g * SILVER_PURITY_FACTORS['999']),
    '925': buildPriceLine('925', baseSilverPer1g * SILVER_PURITY_FACTORS['925'], prevSilverPer1g * SILVER_PURITY_FACTORS['925']),
  };

  const platinum = {
    '999': buildPriceLine('999', basePlatinumPer1g * PLATINUM_PURITY_FACTORS['999'], prevPlatinumPer1g * PLATINUM_PURITY_FACTORS['999']),
  };

  return {
    locationLevel,
    locationName,
    stateName,
    stateSlug,
    citySlug,
    updatedAt: spot.updatedAt,
    source: spot.source,
    usdInr: Math.round(spot.usdInr * 100) / 100,
    gold,
    silver,
    platinum,
  };
}

export function buildHistoricalSeries(
  quote: MetalQuoteBundle,
  days = 30
): HistoricalPoint[] {
  const points: HistoricalPoint[] = [];
  const baseDate = new Date(quote.updatedAt || Date.now());
  const seedOffset = (quote.citySlug || quote.stateSlug || 'india')
    .split('')
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(baseDate);
    d.setUTCDate(d.getUTCDate() - i);
    const wave =
      i === 0
        ? 0
        : Math.sin((i + seedOffset) * 0.35) * 0.012 +
          Math.cos(i * 0.12) * 0.008 -
          i * 0.00045;

    const g24 = Math.round(quote.gold['24K'].per10g * (1 + wave));
    const g22 = Math.round(g24 * 0.916);
    const sil = Math.round(quote.silver['999'].per1kg * (1 + wave * 1.35));
    const plt = Math.round(quote.platinum['999'].per10g * (1 + wave * 0.85));

    points.push({
      date: d.toISOString().slice(0, 10),
      gold24k10g: g24,
      gold22k10g: g22,
      silver1kg: sil,
      platinum10g: plt,
    });
  }

  return points;
}

export function getAllStateSummaries(
  spot: MarketSpotInput,
  overrides?: Record<string, CitySpreadOverride>
): MetalQuoteBundle[] {
  return INDIAN_STATES.map((state) =>
    computeMetalQuotes(spot, { stateSlug: state.slug, overrides })
  );
}

export function getAllCitySummaries(
  spot: MarketSpotInput,
  overrides?: Record<string, CitySpreadOverride>
): MetalQuoteBundle[] {
  return INDIAN_CITIES.map((city) =>
    computeMetalQuotes(spot, {
      stateSlug: city.stateSlug,
      citySlug: city.slug,
      overrides,
    })
  );
}
