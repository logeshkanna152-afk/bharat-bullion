import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  INDIAN_STATES,
  INDIAN_CITIES,
  findNearestCity,
  searchLocations,
  computeMetalQuotes,
  calculateBuyJewellery,
  calculateOldGoldDeduction,
} from '../src';

describe('India States & Cities dataset', () => {
  it('covers all 28 states and 8 union territories (36 total)', () => {
    assert.equal(INDIAN_STATES.length, 36);
    const statesCount = INDIAN_STATES.filter((s) => !s.isUnionTerritory).length;
    const utCount = INDIAN_STATES.filter((s) => s.isUnionTerritory).length;
    assert.equal(statesCount, 28);
    assert.equal(utCount, 8);
  });

  it('includes 90+ major cities and every state has a valid capitalCitySlug', () => {
    assert.ok(INDIAN_CITIES.length >= 90);
    for (const state of INDIAN_STATES) {
      const cap = INDIAN_CITIES.find(
        (c) => c.stateSlug === state.slug && c.slug === state.capitalCitySlug
      );
      assert.ok(cap, `Missing capital city ${state.capitalCitySlug} for ${state.slug}`);
    }
  });

  it('detects nearest city from GPS coordinates and searches accurately', () => {
    const nearChennai = findNearestCity(13.08, 80.27);
    assert.equal(nearChennai.slug, 'chennai');

    const res = searchLocations('Tamil');
    assert.equal(res.states[0]?.slug, 'tamil-nadu');
    assert.ok(res.cities.some((c) => c.slug === 'coimbatore'));
  });
});

describe('Pricing Engine (India / State / City)', () => {
  const sampleSpot = {
    xauUsd: 2650,
    xagUsd: 31.2,
    xptUsd: 960,
    usdInr: 84.8,
    prevXauUsd: 2630,
    prevXagUsd: 30.8,
    prevXptUsd: 955,
    prevUsdInr: 84.7,
    source: 'test-fixture',
    updatedAt: '2026-12-13T10:00:00.000Z',
  };

  it('computes 24K/22K/18K gold, silver, and platinum across weight units', () => {
    const india = computeMetalQuotes(sampleSpot);
    const chennai = computeMetalQuotes(sampleSpot, {
      stateSlug: 'tamil-nadu',
      citySlug: 'chennai',
    });
    const mumbai = computeMetalQuotes(sampleSpot, {
      stateSlug: 'maharashtra',
      citySlug: 'mumbai',
    });

    assert.equal(india.locationLevel, 'india');
    assert.equal(chennai.locationLevel, 'city');
    assert.ok(chennai.gold['24K'].per10g > mumbai.gold['24K'].per10g);
    assert.ok(india.gold['24K'].per10g > india.gold['22K'].per10g);
    assert.ok(india.gold['22K'].per10g > india.gold['18K'].per10g);
    assert.ok(india.gold['24K'].per1kg > india.gold['24K'].per100g);
    assert.ok(india.gold['24K'].per100g > india.gold['24K'].per10g);
    assert.ok(india.gold['24K'].per10g > india.gold['24K'].per8g);
    assert.ok(india.gold['24K'].per8g > india.gold['24K'].per1g);
    assert.ok(Math.abs(india.gold['24K'].per8g - india.gold['24K'].per1g * 8) <= 8);
  });

  it('applies admin city spread overrides cleanly', () => {
    const overridden = computeMetalQuotes(sampleSpot, {
      stateSlug: 'maharashtra',
      citySlug: 'mumbai',
      overrides: {
        mumbai: {
          citySlug: 'mumbai',
          goldSpreadPer10gInr: 1000,
          silverSpreadPerKgInr: 5000,
          platinumSpreadPer10gInr: 500,
          updatedAt: '2026-12-13T11:00:00.000Z',
        },
      },
    });
    const base = computeMetalQuotes(sampleSpot, {
      stateSlug: 'maharashtra',
      citySlug: 'mumbai',
    });
    assert.equal(overridden.gold['24K'].per10g - base.gold['24K'].per10g, 900);
  });
});

describe('Auto-Deduction & Jewellery Calculators', () => {
  it('computes buy jewellery cost with making charges, wastage, hallmarking, and 3% GST', () => {
    const res = calculateBuyJewellery({
      ratePerGramInr: 7200,
      weightGrams: 10,
      makingChargeType: 'percent',
      makingChargeValue: 10,
      wastagePercent: 2,
      hallmarkPieces: 1,
      hallmarkFeePerPiece: 45,
      gstPercent: 3,
      discountInr: 0,
    });

    assert.equal(res.metalValueInr, 72000);
    assert.equal(res.wastageValueInr, 1440);
    assert.equal(res.makingChargesInr, 7200);
    assert.equal(res.hallmarkFeeInr, 45);
    assert.equal(res.subTotalBeforeGstInr, 80685);
    assert.equal(res.gstInr, 2420.55);
    assert.equal(res.finalPayableInr, 83106);
  });

  it('auto-deducts stone weight, purity variance, melting loss, and jeweler spread for old gold', () => {
    const res = calculateOldGoldDeduction({
      rate24kPerGramInr: 8000,
      grossWeightGrams: 12,
      stoneWeightGrams: 2,
      testedPurityPercent: 91.6,
      meltingLossPercent: 2,
      jewelerSpreadPercent: 1,
      testingFeeInr: 100,
    });

    assert.equal(res.netWeightAfterStoneGrams, 10);
    assert.equal(res.pureMetalGrams, 9.16);
    assert.equal(res.gross24kValueInr, 80000);
    assert.equal(res.purityDeductionInr, 6720);
    assert.equal(res.meltingDeductionInr, 1465.6);
    assert.ok(res.netPayoutInr < 80000);
    assert.ok(res.totalDeductionsInr > 0);
  });
});
