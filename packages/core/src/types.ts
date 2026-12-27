export type WeightUnit = '1g' | '8g' | '10g' | '100g' | '1kg';

export type GoldPurity = '24K' | '22K' | '18K' | '14K';
export type SilverPurity = '999' | '925';
export type PlatinumPurity = '999';
export type LanguageCode = 'en' | 'hi' | 'ta';

export interface StateInfo {
  slug: string;
  name: string;
  code: string;
  isUnionTerritory: boolean;
  capitalCitySlug: string;
  /** Default state-level gold spread over India benchmark in INR per 10g */
  goldSpreadPer10gInr: number;
  /** Default state-level silver spread over India benchmark in INR per 1kg */
  silverSpreadPerKgInr: number;
  /** Default state-level platinum spread over India benchmark in INR per 10g */
  platinumSpreadPer10gInr: number;
}

export interface CityInfo {
  slug: string;
  name: string;
  stateSlug: string;
  lat: number;
  lng: number;
  /** Additional or overriding city spread in INR per 10g (24K) */
  goldSpreadPer10gInr: number;
  /** Additional or overriding city spread in INR per 1kg (999) */
  silverSpreadPerKgInr: number;
  platinumSpreadPer10gInr: number;
  isMetro?: boolean;
}

export interface MarketSpotInput {
  /** Gold spot USD per troy ounce */
  xauUsd: number;
  /** Silver spot USD per troy ounce */
  xagUsd: number;
  /** Platinum spot USD per troy ounce */
  xptUsd: number;
  /** USD to INR exchange rate */
  usdInr: number;
  /** Previous day India 24K per 10g for delta calculation */
  prevXauUsd?: number;
  prevXagUsd?: number;
  prevXptUsd?: number;
  prevUsdInr?: number;
  /** Customs duty + AIDC + standard import premium multiplier (e.g. 0.095 = 9.5%) */
  indiaDutyMultiplier?: number;
  source: string;
  updatedAt: string;
}

export interface PriceLine {
  purity: string;
  per1g: number;
  per8g: number;
  per10g: number;
  per100g: number;
  per1kg: number;
  delta10g: number;
  delta1g: number;
  deltaPercent: number;
}

export interface MetalQuoteBundle {
  locationLevel: 'india' | 'state' | 'city';
  locationName: string;
  stateName?: string;
  stateSlug?: string;
  citySlug?: string;
  updatedAt: string;
  source: string;
  usdInr: number;
  gold: Record<GoldPurity, PriceLine>;
  silver: Record<SilverPurity, PriceLine>;
  platinum: Record<PlatinumPurity, PriceLine>;
}

export interface HistoricalPoint {
  date: string;
  gold24k10g: number;
  gold22k10g: number;
  silver1kg: number;
  platinum10g: number;
}

export interface BuyCalculationInput {
  /** Base purity rate in INR per 1 gram for selected city & purity */
  ratePerGramInr: number;
  weightGrams: number;
  makingChargeType: 'percent' | 'flat_per_gram';
  makingChargeValue: number;
  wastagePercent: number;
  hallmarkPieces: number;
  hallmarkFeePerPiece?: number;
  gstPercent?: number;
  discountInr?: number;
}

export interface BuyCalculationResult {
  metalValueInr: number;
  wastageValueInr: number;
  makingChargesInr: number;
  hallmarkFeeInr: number;
  subTotalBeforeGstInr: number;
  gstInr: number;
  discountInr: number;
  finalPayableInr: number;
  effectiveRatePerGramInr: number;
}

export interface OldGoldDeductionInput {
  /** Live 24K (999) rate per gram in selected city */
  rate24kPerGramInr: number;
  grossWeightGrams: number;
  stoneWeightGrams: number;
  /** Tested purity in percent (e.g. 91.6 for 22K, 75 for 18K) */
  testedPurityPercent: number;
  /** Melting / refining loss % deducted by jeweler (typically 1-3%) */
  meltingLossPercent: number;
  /** Exchange / cash spread % deducted by jeweler (typically 0-3%) */
  jewelerSpreadPercent: number;
  /** Optional flat testing/refining fee */
  testingFeeInr?: number;
}

export interface OldGoldDeductionResult {
  grossWeightGrams: number;
  netWeightAfterStoneGrams: number;
  pureMetalGrams: number;
  gross24kValueInr: number;
  purityDeductionInr: number;
  meltingDeductionInr: number;
  jewelerSpreadDeductionInr: number;
  testingFeeInr: number;
  totalDeductionsInr: number;
  totalDeductionPercent: number;
  netPayoutInr: number;
}

export interface CitySpreadOverride {
  citySlug: string;
  goldSpreadPer10gInr: number;
  silverSpreadPerKgInr: number;
  platinumSpreadPer10gInr: number;
  updatedAt: string;
}
