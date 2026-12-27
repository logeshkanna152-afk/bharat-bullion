'use client';

import React, { useMemo, useState } from 'react';
import {
  calculateBuyJewellery,
  calculateOldGoldDeduction,
  type MetalQuoteBundle,
} from '@bharat-bullion/core';
import { Check, Copy } from 'lucide-react';
import { formatInr, formatInrPrecise, usePreferences } from './PreferencesProvider';

type MetalOption = 'gold_24k' | 'gold_22k' | 'gold_18k' | 'silver_999' | 'platinum_999';

function parseDecimal(raw: string, max?: number): number {
  if (!raw.trim()) return 0;
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0) return 0;
  return max !== undefined ? Math.min(max, n) : n;
}

function handleDecimalChange(
  raw: string,
  setter: React.Dispatch<React.SetStateAction<string>>
) {
  if (raw === '' || /^\d*\.?\d*$/.test(raw)) {
    setter(raw);
  }
}

export function DeductionCalculator({ quote }: { quote: MetalQuoteBundle }) {
  const { t } = usePreferences();
  const [mode, setMode] = useState<'buy' | 'old_gold'>('buy');
  const [copied, setCopied] = useState(false);

  // Buy Jewellery Input Strings (allows clearing 0 freely)
  const [metal, setMetal] = useState<MetalOption>('gold_22k');
  const [weightInput, setWeightInput] = useState('10');
  const [makingType, setMakingType] = useState<'percent' | 'flat_per_gram'>('percent');
  const [makingInput, setMakingInput] = useState('10');
  const [wastageInput, setWastageInput] = useState('2');
  const [hallmarkInput, setHallmarkInput] = useState('1');
  const [gstInput, setGstInput] = useState('3');
  const [discountInput, setDiscountInput] = useState('0');

  // Old Gold Auto-Deduction Input Strings
  const [grossWeightInput, setGrossWeightInput] = useState('12');
  const [stoneWeightInput, setStoneWeightInput] = useState('1');
  const [testedPurityInput, setTestedPurityInput] = useState('91.6');
  const [meltingLossInput, setMeltingLossInput] = useState('2');
  const [jewelerSpreadInput, setJewelerSpreadInput] = useState('1');
  const [testingFeeInput, setTestingFeeInput] = useState('0');

  const weightGrams = parseDecimal(weightInput);
  const makingValue = parseDecimal(makingInput);
  const wastagePct = parseDecimal(wastageInput);
  const hallmarkPieces = Math.floor(parseDecimal(hallmarkInput, 50));
  const gstPct = parseDecimal(gstInput);
  const discountInr = parseDecimal(discountInput);

  const grossWeight = parseDecimal(grossWeightInput);
  const stoneWeight = parseDecimal(stoneWeightInput);
  const testedPurity = parseDecimal(testedPurityInput, 100);
  const meltingLoss = parseDecimal(meltingLossInput, 100);
  const jewelerSpread = parseDecimal(jewelerSpreadInput, 100);
  const testingFee = parseDecimal(testingFeeInput);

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
        ? `BharatBullion (${quote.locationName}) Bill Estimate: ${weightGrams}g at ${formatInr(selectedRatePer1g)}/g | Metal: ${formatInr(buyResult.metalValueInr)} | Making+Wastage: ${formatInr(buyResult.makingChargesInr + buyResult.wastageValueInr)} | GST (${gstPct}%): ${formatInrPrecise(buyResult.gstInr)} | Payable: ${formatInr(buyResult.finalPayableInr)}`
        : `BharatBullion (${quote.locationName}) Old Gold Estimate: Gross ${grossWeight}g (Stone -${stoneWeight}g) | Purity ${testedPurity}% | Deducted: -${formatInr(oldGoldResult.totalDeductionsInr)} (${oldGoldResult.totalDeductionPercent}%) | Net Payout: ${formatInr(oldGoldResult.netPayoutInr)}`;

    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  const inputClass =
    'mt-1.5 w-full rounded-lg border border-hairline bg-alabaster px-3 py-2 text-sm font-semibold text-ink-900 tabular-nums outline-none focus:border-teak-900 dark:border-white/15 dark:bg-teak-950 dark:text-white dark:focus:border-brass-300';

  return (
    <section className="rounded-xl border border-hairline bg-white p-5 sm:p-6 dark:border-white/10 dark:bg-teak-900">
      <div className="flex flex-col gap-4 border-b border-hairline pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-white/10">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-teak-900 dark:text-white">
            {t.calculator}
          </h2>
          <p className="mt-0.5 text-sm text-ink-600 dark:text-slate-300">
            Estimates update automatically whenever {quote.locationName} metal rates move.
          </p>
        </div>

        <div className="flex rounded-lg border border-hairline bg-alabaster p-0.5 dark:border-white/15 dark:bg-teak-950 self-start">
          <button
            type="button"
            onClick={() => setMode('buy')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              mode === 'buy'
                ? 'bg-teak-900 text-white dark:bg-brass-400 dark:text-teak-950'
                : 'text-ink-600 dark:text-slate-300'
            }`}
          >
            {t.buyMode}
          </button>
          <button
            type="button"
            onClick={() => setMode('old_gold')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              mode === 'old_gold'
                ? 'bg-teak-900 text-white dark:bg-brass-400 dark:text-teak-950'
                : 'text-ink-600 dark:text-slate-300'
            }`}
          >
            {t.oldGoldMode}
          </button>
        </div>
      </div>

      {mode === 'buy' ? (
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <label className="block text-xs font-medium text-ink-600 dark:text-slate-300">
                Metal and purity
                <select
                  value={metal}
                  onChange={(e) => setMetal(e.target.value as MetalOption)}
                  className={inputClass}
                >
                  <option value="gold_24k">24K Gold ({formatInr(quote.gold['24K'].per1g)}/g)</option>
                  <option value="gold_22k">22K Gold ({formatInr(quote.gold['22K'].per1g)}/g)</option>
                  <option value="gold_18k">18K Gold ({formatInr(quote.gold['18K'].per1g)}/g)</option>
                  <option value="silver_999">999 Silver ({formatInr(quote.silver['999'].per1g)}/g)</option>
                  <option value="platinum_999">999 Platinum ({formatInr(quote.platinum['999'].per1g)}/g)</option>
                </select>
              </label>

              <label className="block text-xs font-medium text-ink-600 dark:text-slate-300">
                Weight in grams
                <input
                  type="text"
                  inputMode="decimal"
                  placeholder="0"
                  value={weightInput}
                  onChange={(e) => handleDecimalChange(e.target.value, setWeightInput)}
                  className={inputClass}
                />
              </label>

              <label className="block text-xs font-medium text-ink-600 dark:text-slate-300">
                Making charge method
                <select
                  value={makingType}
                  onChange={(e) =>
                    setMakingType(e.target.value === 'flat_per_gram' ? 'flat_per_gram' : 'percent')
                  }
                  className={inputClass}
                >
                  <option value="percent">Percentage (%)</option>
                  <option value="flat_per_gram">Flat ₹ per gram</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <label className="block text-xs font-medium text-ink-600 dark:text-slate-300">
                Making ({makingType === 'percent' ? '%' : '₹/g'})
                <input
                  type="text"
                  inputMode="decimal"
                  placeholder="0"
                  value={makingInput}
                  onChange={(e) => handleDecimalChange(e.target.value, setMakingInput)}
                  className={inputClass}
                />
              </label>

              <label className="block text-xs font-medium text-ink-600 dark:text-slate-300">
                Wastage (%)
                <input
                  type="text"
                  inputMode="decimal"
                  placeholder="0"
                  value={wastageInput}
                  onChange={(e) => handleDecimalChange(e.target.value, setWastageInput)}
                  className={inputClass}
                />
              </label>

              <label className="block text-xs font-medium text-ink-600 dark:text-slate-300">
                GST (%)
                <input
                  type="text"
                  inputMode="decimal"
                  placeholder="0"
                  value={gstInput}
                  onChange={(e) => handleDecimalChange(e.target.value, setGstInput)}
                  className={inputClass}
                />
              </label>

              <label className="block text-xs font-medium text-ink-600 dark:text-slate-300">
                Discount (₹)
                <input
                  type="text"
                  inputMode="decimal"
                  placeholder="0"
                  value={discountInput}
                  onChange={(e) => handleDecimalChange(e.target.value, setDiscountInput)}
                  className={inputClass}
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {[1, 4, 8, 10, 20, 50].map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setWeightInput(String(w))}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium tabular-nums ${
                    weightGrams === w
                      ? 'border-teak-900 bg-teak-900 text-white dark:border-brass-300 dark:bg-brass-400 dark:text-teak-950'
                      : 'border-hairline text-ink-600 hover:border-ink-400 dark:border-white/15 dark:text-slate-300'
                  }`}
                >
                  {w}g {w === 8 ? '(1 Sovereign)' : ''}
                </button>
              ))}
              <label className="ml-auto flex items-center gap-2 text-xs text-ink-600 dark:text-slate-300">
                <span>BIS hallmark pieces</span>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="0"
                  value={hallmarkInput}
                  onChange={(e) => {
                    if (e.target.value === '' || /^\d+$/.test(e.target.value)) {
                      setHallmarkInput(e.target.value);
                    }
                  }}
                  className="w-16 rounded-md border border-hairline bg-alabaster px-2 py-1 text-xs font-semibold tabular-nums dark:border-white/15 dark:bg-teak-950"
                />
              </label>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-hairline bg-alabaster p-5 dark:border-white/15 dark:bg-teak-950 flex flex-col justify-between space-y-4">
            <div className="space-y-2.5 text-sm tabular-nums">
              <div className="text-xs font-semibold text-ink-400 pb-1 border-b border-hairline dark:border-white/10">
                Estimate breakdown ({quote.locationName})
              </div>
              <div className="flex items-center justify-between">
                <span className="text-ink-600 dark:text-slate-300">Metal base value</span>
                <span className="font-semibold">{formatInrPrecise(buyResult.metalValueInr)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-ink-600 dark:text-slate-300">Making charges</span>
                <span className="font-semibold">+{formatInrPrecise(buyResult.makingChargesInr)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-ink-600 dark:text-slate-300">Wastage ({wastagePct}%)</span>
                <span className="font-semibold">+{formatInrPrecise(buyResult.wastageValueInr)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-ink-600 dark:text-slate-300">BIS hallmarking</span>
                <span className="font-semibold">+{formatInrPrecise(buyResult.hallmarkFeeInr)}</span>
              </div>
              {buyResult.discountInr > 0 && (
                <div className="flex items-center justify-between text-[#136F43] dark:text-emerald-400">
                  <span>Discount deducted</span>
                  <span className="font-semibold">-{formatInrPrecise(buyResult.discountInr)}</span>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span className="text-ink-600 dark:text-slate-300">GST ({gstPct}%)</span>
                <span className="font-semibold">+{formatInrPrecise(buyResult.gstInr)}</span>
              </div>
            </div>

            <div className="border-t border-hairline pt-4 dark:border-white/10 flex items-end justify-between gap-3">
              <div>
                <div className="text-xs text-ink-600 dark:text-slate-400">{t.finalPayable}</div>
                <div className="text-3xl font-bold tracking-tight text-teak-900 dark:text-brass-300 tabular-nums">
                  {formatInr(buyResult.finalPayableInr)}
                </div>
                <div className="text-xs text-ink-400 tabular-nums">
                  Effective {formatInr(buyResult.effectiveRatePerGramInr)} per gram
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 rounded-lg bg-teak-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teak-800 dark:bg-brass-400 dark:text-teak-950"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy bill'}</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <p className="rounded-lg border border-hairline bg-alabaster px-3.5 py-2.5 text-xs text-ink-600 dark:border-white/10 dark:bg-teak-950 dark:text-slate-300">
              Calculated from today&apos;s {quote.locationName} 24K rate ({formatInr(quote.gold['24K'].per1g)}/g) after stone weight, purity variance, melting loss, and jeweller spread.
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <label className="block text-xs font-medium text-ink-600 dark:text-slate-300">
                Gross weight (g)
                <input
                  type="text"
                  inputMode="decimal"
                  placeholder="0"
                  value={grossWeightInput}
                  onChange={(e) => handleDecimalChange(e.target.value, setGrossWeightInput)}
                  className={inputClass}
                />
              </label>

              <label className="block text-xs font-medium text-ink-600 dark:text-slate-300">
                Stone or wax weight (g)
                <input
                  type="text"
                  inputMode="decimal"
                  placeholder="0"
                  value={stoneWeightInput}
                  onChange={(e) => handleDecimalChange(e.target.value, setStoneWeightInput)}
                  className={inputClass}
                />
              </label>

              <label className="block text-xs font-medium text-ink-600 dark:text-slate-300">
                Tested purity (%)
                <input
                  type="text"
                  inputMode="decimal"
                  placeholder="91.6"
                  value={testedPurityInput}
                  onChange={(e) => handleDecimalChange(e.target.value, setTestedPurityInput)}
                  className={inputClass}
                />
              </label>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <label className="block text-xs font-medium text-ink-600 dark:text-slate-300">
                Melting loss (%)
                <input
                  type="text"
                  inputMode="decimal"
                  placeholder="0"
                  value={meltingLossInput}
                  onChange={(e) => handleDecimalChange(e.target.value, setMeltingLossInput)}
                  className={inputClass}
                />
              </label>

              <label className="block text-xs font-medium text-ink-600 dark:text-slate-300">
                Jeweller spread (%)
                <input
                  type="text"
                  inputMode="decimal"
                  placeholder="0"
                  value={jewelerSpreadInput}
                  onChange={(e) => handleDecimalChange(e.target.value, setJewelerSpreadInput)}
                  className={inputClass}
                />
              </label>

              <label className="block text-xs font-medium text-ink-600 dark:text-slate-300">
                Testing fee (₹)
                <input
                  type="text"
                  inputMode="decimal"
                  placeholder="0"
                  value={testingFeeInput}
                  onChange={(e) => handleDecimalChange(e.target.value, setTestingFeeInput)}
                  className={inputClass}
                />
              </label>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {[
                { label: '22K (91.6%)', val: 91.6 },
                { label: '20K (83.3%)', val: 83.3 },
                { label: '18K (75.0%)', val: 75 },
                { label: '24K (99.5%)', val: 99.5 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setTestedPurityInput(String(preset.val))}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium tabular-nums ${
                    testedPurity === preset.val
                      ? 'border-teak-900 bg-teak-900 text-white dark:border-brass-300 dark:bg-brass-400 dark:text-teak-950'
                      : 'border-hairline text-ink-600 dark:border-white/15 dark:text-slate-300'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-hairline bg-alabaster p-5 dark:border-white/15 dark:bg-teak-950 flex flex-col justify-between space-y-4">
            <div className="space-y-2.5 text-sm tabular-nums">
              <div className="text-xs font-semibold text-ink-400 pb-1 border-b border-hairline dark:border-white/10">
                Deduction ledger
              </div>
              <div className="flex items-center justify-between">
                <span className="text-ink-600 dark:text-slate-300">
                  Net weight after {stoneWeight}g stone
                </span>
                <span className="font-semibold">{oldGoldResult.netWeightAfterStoneGrams}g</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-ink-600 dark:text-slate-300">24K benchmark value</span>
                <span className="font-semibold">{formatInrPrecise(oldGoldResult.gross24kValueInr)}</span>
              </div>
              <div className="flex items-center justify-between text-[#B42318] dark:text-rose-400">
                <span>Purity difference</span>
                <span className="font-semibold">-{formatInrPrecise(oldGoldResult.purityDeductionInr)}</span>
              </div>
              <div className="flex items-center justify-between text-[#B42318] dark:text-rose-400">
                <span>Melting loss ({meltingLoss}%)</span>
                <span className="font-semibold">-{formatInrPrecise(oldGoldResult.meltingDeductionInr)}</span>
              </div>
              <div className="flex items-center justify-between text-[#B42318] dark:text-rose-400">
                <span>Jeweller spread ({jewelerSpread}%) + fee</span>
                <span className="font-semibold">
                  -{formatInrPrecise(oldGoldResult.jewelerSpreadDeductionInr + oldGoldResult.testingFeeInr)}
                </span>
              </div>

              <div className="pt-2">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#B42318]/25">
                  <div
                    className="h-full bg-[#136F43] transition-all"
                    style={{
                      width: `${Math.max(0, Math.min(100, 100 - oldGoldResult.totalDeductionPercent))}%`,
                    }}
                  />
                </div>
                <div className="mt-1.5 flex justify-between text-xs text-ink-400">
                  <span>Retained {(100 - oldGoldResult.totalDeductionPercent).toFixed(1)}%</span>
                  <span>Deducted {oldGoldResult.totalDeductionPercent}%</span>
                </div>
              </div>
            </div>

            <div className="border-t border-hairline pt-4 dark:border-white/10 flex items-end justify-between gap-3">
              <div>
                <div className="text-xs text-ink-600 dark:text-slate-400">{t.netPayout}</div>
                <div className="text-3xl font-bold tracking-tight text-[#136F43] dark:text-emerald-400 tabular-nums">
                  {formatInr(oldGoldResult.netPayoutInr)}
                </div>
                <div className="text-xs text-ink-400 tabular-nums">
                  Pure 24K equivalent: {oldGoldResult.pureMetalGrams}g
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 rounded-lg bg-teak-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teak-800 dark:bg-brass-400 dark:text-teak-950"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy estimate'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
