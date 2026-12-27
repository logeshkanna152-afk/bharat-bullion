'use client';

import React, { useMemo, useState } from 'react';
import {
  calculateBuyJewellery,
  calculateOldGoldDeduction,
  type MetalQuoteBundle,
} from '@bharat-bullion/core';
import { Check, Copy, RefreshCw, ShieldAlert, ShoppingBag } from 'lucide-react';
import { formatInr, formatInrPrecise, usePreferences } from './PreferencesProvider';

type MetalOption = 'gold_24k' | 'gold_22k' | 'gold_18k' | 'silver_999' | 'platinum_999';

export function DeductionCalculator({ quote }: { quote: MetalQuoteBundle }) {
  const { t } = usePreferences();
  const [mode, setMode] = useState<'buy' | 'old_gold'>('buy');
  const [copied, setCopied] = useState(false);

  // Buy Jewellery State
  const [metal, setMetal] = useState<MetalOption>('gold_22k');
  const [weightGrams, setWeightGrams] = useState(10);
  const [makingType, setMakingType] = useState<'percent' | 'flat_per_gram'>('percent');
  const [makingValue, setMakingValue] = useState(10);
  const [wastagePct, setWastagePct] = useState(2);
  const [hallmarkPieces, setHallmarkPieces] = useState(1);
  const [gstPct, setGstPct] = useState(3);
  const [discountInr, setDiscountInr] = useState(0);

  // Old Gold Auto-Deduction State
  const [grossWeight, setGrossWeight] = useState(12);
  const [stoneWeight, setStoneWeight] = useState(1);
  const [testedPurity, setTestedPurity] = useState(91.6);
  const [meltingLoss, setMeltingLoss] = useState(2);
  const [jewelerSpread, setJewelerSpread] = useState(1);
  const [testingFee, setTestingFee] = useState(0);

  const selectedRatePer1g = useMemo(() => {
    switch (metal) {
      case 'gold_24k':
        return quote.gold['24K'].per1g;
      case 'gold_22k':
        return quote.gold['22K'].per1g;
      case 'gold_18k':
        return quote.gold['18K'].per1g;
      case 'silver_999':
        return quote.silver['999'].per1g;
      case 'platinum_999':
        return quote.platinum['999'].per1g;
    }
  }, [metal, quote]);

  const buyResult = useMemo(
    () =>
      calculateBuyJewellery({
        ratePerGramInr: selectedRatePer1g,
        weightGrams,
        makingChargeType: makingType,
        makingChargeValue: makingValue,
        wastagePercent: wastagePct,
        hallmarkPieces,
        gstPercent: gstPct,
        discountInr,
      }),
    [selectedRatePer1g, weightGrams, makingType, makingValue, wastagePct, hallmarkPieces, gstPct, discountInr]
  );

  const oldGoldResult = useMemo(
    () =>
      calculateOldGoldDeduction({
        rate24kPerGramInr: quote.gold['24K'].per1g,
        grossWeightGrams: grossWeight,
        stoneWeightGrams: stoneWeight,
        testedPurityPercent: testedPurity,
        meltingLossPercent: meltingLoss,
        jewelerSpreadPercent: jewelerSpread,
        testingFeeInr: testingFee,
      }),
    [quote.gold, grossWeight, stoneWeight, testedPurity, meltingLoss, jewelerSpread, testingFee]
  );

  const handleCopySummary = () => {
    const text =
      mode === 'buy'
        ? `BharatBullion (${quote.locationName}) Buy Estimate: ${weightGrams}g @ ${formatInr(selectedRatePer1g)}/g | Metal: ${formatInr(buyResult.metalValueInr)} | Making+Wastage: ${formatInr(buyResult.makingChargesInr + buyResult.wastageValueInr)} | GST (${gstPct}%): ${formatInrPrecise(buyResult.gstInr)} | Total: ${formatInr(buyResult.finalPayableInr)}`
        : `BharatBullion (${quote.locationName}) Old Gold Auto-Deduction: Gross ${grossWeight}g (Stone -${stoneWeight}g) | Purity ${testedPurity}% | Total Deductions: -${formatInr(oldGoldResult.totalDeductionsInr)} (${oldGoldResult.totalDeductionPercent}%) | Net Payout: ${formatInr(oldGoldResult.netPayoutInr)}`;

    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-obsidian-900">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 pb-4 dark:border-white/10">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2">
            <span>{t.calculator}</span>
            <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
              {quote.locationName}
            </span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Instantly compute making charges, 3% GST, or automatic old-gold melt & purity deductions.
          </p>
        </div>

        <div className="flex rounded-xl bg-slate-100 p-1 dark:bg-obsidian-800 self-start">
          <button
            type="button"
            onClick={() => setMode('buy')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              mode === 'buy'
                ? 'bg-amber-500 text-slate-950 shadow'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>{t.buyMode}</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('old_gold')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              mode === 'old_gold'
                ? 'bg-amber-500 text-slate-950 shadow'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>{t.oldGoldMode}</span>
          </button>
        </div>
      </div>

      {mode === 'buy' ? (
        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                Metal & Purity
                <select
                  value={metal}
                  onChange={(e) => setMetal(e.target.value as MetalOption)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 dark:border-white/10 dark:bg-obsidian-800 dark:text-white"
                >
                  <option value="gold_24k">24K Gold ({formatInr(quote.gold['24K'].per1g)}/g)</option>
                  <option value="gold_22k">22K Gold ({formatInr(quote.gold['22K'].per1g)}/g)</option>
                  <option value="gold_18k">18K Gold ({formatInr(quote.gold['18K'].per1g)}/g)</option>
                  <option value="silver_999">999 Silver ({formatInr(quote.silver['999'].per1g)}/g)</option>
                  <option value="platinum_999">999 Platinum ({formatInr(quote.platinum['999'].per1g)}/g)</option>
                </select>
              </label>

              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                Weight (grams)
                <input
                  type="number"
                  min={0.1}
                  step={0.1}
                  value={weightGrams}
                  onChange={(e) => setWeightGrams(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 dark:border-white/10 dark:bg-obsidian-800 dark:text-white"
                />
              </label>

              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                Making Charge Type
                <select
                  value={makingType}
                  onChange={(e) =>
                    setMakingType(e.target.value === 'flat_per_gram' ? 'flat_per_gram' : 'percent')
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 dark:border-white/10 dark:bg-obsidian-800 dark:text-white"
                >
                  <option value="percent">Percentage (%)</option>
                  <option value="flat_per_gram">Flat ₹ / gram</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                Making ({makingType === 'percent' ? '%' : '₹/g'})
                <input
                  type="number"
                  min={0}
                  step={0.5}
                  value={makingValue}
                  onChange={(e) => setMakingValue(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 dark:border-white/10 dark:bg-obsidian-800 dark:text-white"
                />
              </label>

              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                Wastage (%)
                <input
                  type="number"
                  min={0}
                  step={0.5}
                  value={wastagePct}
                  onChange={(e) => setWastagePct(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 dark:border-white/10 dark:bg-obsidian-800 dark:text-white"
                />
              </label>

              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                GST (%)
                <input
                  type="number"
                  min={0}
                  step={0.5}
                  value={gstPct}
                  onChange={(e) => setGstPct(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 dark:border-white/10 dark:bg-obsidian-800 dark:text-white"
                />
              </label>

              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                Discount (₹)
                <input
                  type="number"
                  min={0}
                  step={100}
                  value={discountInr}
                  onChange={(e) => setDiscountInr(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 dark:border-white/10 dark:bg-obsidian-800 dark:text-white"
                />
              </label>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {[1, 4, 8, 10, 20, 50].map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setWeightGrams(w)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                    weightGrams === w
                      ? 'border-amber-500 bg-amber-500/15 text-amber-500'
                      : 'border-slate-200 text-slate-500 dark:border-white/10 dark:text-slate-400'
                  }`}
                >
                  {w}g {w === 8 ? '(1 Sovereign)' : ''}
                </button>
              ))}
              <label className="ml-auto flex items-center gap-1.5 text-xs text-slate-500">
                <span>BIS Hallmark Pieces:</span>
                <input
                  type="number"
                  min={0}
                  max={20}
                  value={hallmarkPieces}
                  onChange={(e) => setHallmarkPieces(Math.max(0, Number(e.target.value)))}
                  className="w-14 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-semibold dark:border-white/10 dark:bg-obsidian-800"
                />
              </label>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-amber-500/25 bg-gradient-to-br from-amber-500/10 via-transparent to-transparent p-4 space-y-2.5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 dark:text-slate-400">Metal Base Value</span>
              <span className="font-semibold">{formatInrPrecise(buyResult.metalValueInr)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 dark:text-slate-400">Making Charges</span>
              <span className="font-semibold">+{formatInrPrecise(buyResult.makingChargesInr)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 dark:text-slate-400">Wastage ({wastagePct}%)</span>
              <span className="font-semibold">+{formatInrPrecise(buyResult.wastageValueInr)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 dark:text-slate-400">BIS Hallmarking</span>
              <span className="font-semibold">+{formatInrPrecise(buyResult.hallmarkFeeInr)}</span>
            </div>
            {buyResult.discountInr > 0 && (
              <div className="flex items-center justify-between text-sm text-emerald-500">
                <span>Discount Deducted</span>
                <span className="font-semibold">-{formatInrPrecise(buyResult.discountInr)}</span>
              </div>
            )}
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 dark:text-slate-400">GST ({gstPct}%)</span>
              <span className="font-semibold">+{formatInrPrecise(buyResult.gstInr)}</span>
            </div>

            <div className="border-t border-slate-200 pt-3 dark:border-white/10 flex items-end justify-between">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.finalPayable}</div>
                <div className="text-2xl font-extrabold text-amber-500">
                  {formatInr(buyResult.finalPayableInr)}
                </div>
                <div className="text-[11px] text-slate-400">
                  Effective: {formatInr(buyResult.effectiveRatePerGramInr)} / gram
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopySummary}
                className="flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Bill'}</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 px-3 py-2 text-xs text-amber-600 dark:text-amber-300 flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 shrink-0" />
              <span>
                Uses today&apos;s {quote.locationName} 24K rate ({formatInr(quote.gold['24K'].per1g)}/g) to automatically deduct stone weight, purity variance, melting loss & jeweler spread.
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                Gross Weight (g)
                <input
                  type="number"
                  min={0.1}
                  step={0.1}
                  value={grossWeight}
                  onChange={(e) => setGrossWeight(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold dark:border-white/10 dark:bg-obsidian-800"
                />
              </label>

              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                Stone / Wax Deduction (g)
                <input
                  type="number"
                  min={0}
                  step={0.1}
                  value={stoneWeight}
                  onChange={(e) => setStoneWeight(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold dark:border-white/10 dark:bg-obsidian-800"
                />
              </label>

              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                Tested Purity (%)
                <input
                  type="number"
                  min={10}
                  max={100}
                  step={0.1}
                  value={testedPurity}
                  onChange={(e) => setTestedPurity(Math.min(100, Math.max(0, Number(e.target.value))))}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold dark:border-white/10 dark:bg-obsidian-800"
                />
              </label>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                Melting Loss (%)
                <input
                  type="number"
                  min={0}
                  max={25}
                  step={0.5}
                  value={meltingLoss}
                  onChange={(e) => setMeltingLoss(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold dark:border-white/10 dark:bg-obsidian-800"
                />
              </label>

              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                Jeweler Spread (%)
                <input
                  type="number"
                  min={0}
                  max={20}
                  step={0.5}
                  value={jewelerSpread}
                  onChange={(e) => setJewelerSpread(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold dark:border-white/10 dark:bg-obsidian-800"
                />
              </label>

              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                Testing Fee (₹)
                <input
                  type="number"
                  min={0}
                  step={50}
                  value={testingFee}
                  onChange={(e) => setTestingFee(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold dark:border-white/10 dark:bg-obsidian-800"
                />
              </label>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { label: '22K (91.6%)', val: 91.6 },
                { label: '20K (83.3%)', val: 83.3 },
                { label: '18K (75.0%)', val: 75 },
                { label: '24K (99.5%)', val: 99.5 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setTestedPurity(preset.val)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                    testedPurity === preset.val
                      ? 'border-amber-500 bg-amber-500/15 text-amber-500'
                      : 'border-slate-200 text-slate-500 dark:border-white/10 dark:text-slate-400'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-rose-500/20 bg-gradient-to-br from-rose-500/5 via-transparent to-emerald-500/10 p-4 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 dark:text-slate-400">
                Net Weight (after {stoneWeight}g stone)
              </span>
              <span className="font-semibold">{oldGoldResult.netWeightAfterStoneGrams}g</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 dark:text-slate-400">Gross 24K Benchmark</span>
              <span className="font-semibold">{formatInrPrecise(oldGoldResult.gross24kValueInr)}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-rose-500">
              <span>Purity Variance Deduction</span>
              <span className="font-semibold">-{formatInrPrecise(oldGoldResult.purityDeductionInr)}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-rose-500">
              <span>Melting Loss ({meltingLoss}%)</span>
              <span className="font-semibold">-{formatInrPrecise(oldGoldResult.meltingDeductionInr)}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-rose-500">
              <span>Jeweler Spread ({jewelerSpread}%) + Fee</span>
              <span className="font-semibold">
                -{formatInrPrecise(oldGoldResult.jewelerSpreadDeductionInr + oldGoldResult.testingFeeInr)}
              </span>
            </div>

            <div className="pt-1">
              <div className="h-2 w-full overflow-hidden rounded-full bg-rose-500/30">
                <div
                  className="h-full bg-emerald-500 transition-all"
                  style={{
                    width: `${Math.max(0, Math.min(100, 100 - oldGoldResult.totalDeductionPercent))}%`,
                  }}
                />
              </div>
              <div className="mt-1 flex justify-between text-[11px] text-slate-400">
                <span>Payout: {(100 - oldGoldResult.totalDeductionPercent).toFixed(1)}%</span>
                <span>Total Deducted: {oldGoldResult.totalDeductionPercent}%</span>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-3 dark:border-white/10 flex items-end justify-between">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.netPayout}</div>
                <div className="text-2xl font-extrabold text-emerald-500">
                  {formatInr(oldGoldResult.netPayoutInr)}
                </div>
                <div className="text-[11px] text-slate-400">
                  Pure Gold Equivalent: {oldGoldResult.pureMetalGrams}g (24K)
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopySummary}
                className="flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Estimate'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
