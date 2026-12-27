import type {
  BuyCalculationInput,
  BuyCalculationResult,
  OldGoldDeductionInput,
  OldGoldDeductionResult,
} from './types';

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function clampNonNegative(n: number): number {
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/**
 * Calculates total payable price for purchasing Gold/Silver/Platinum jewellery in India,
 * including wastage, making charges (% or flat per gram), BIS hallmarking fee, and 3% GST.
 */
export function calculateBuyJewellery(input: BuyCalculationInput): BuyCalculationResult {
  const rate = clampNonNegative(input.ratePerGramInr);
  const weight = clampNonNegative(input.weightGrams);
  const wastagePct = clampNonNegative(input.wastagePercent);
  const makingVal = clampNonNegative(input.makingChargeValue);
  const hallmarkCount = clampNonNegative(input.hallmarkPieces);
  const hallmarkFeePerPiece = clampNonNegative(input.hallmarkFeePerPiece ?? 45);
  const gstPct = clampNonNegative(input.gstPercent ?? 3);
  const discount = clampNonNegative(input.discountInr ?? 0);

  const metalValueInr = round2(rate * weight);
  const wastageValueInr = round2(metalValueInr * (wastagePct / 100));

  const makingChargesInr =
    input.makingChargeType === 'percent'
      ? round2(metalValueInr * (makingVal / 100))
      : round2(makingVal * weight);

  const hallmarkFeeInr = round2(hallmarkCount * hallmarkFeePerPiece);
  const subTotalBeforeGstInr = round2(
    Math.max(0, metalValueInr + wastageValueInr + makingChargesInr + hallmarkFeeInr - discount)
  );
  const gstInr = round2(subTotalBeforeGstInr * (gstPct / 100));
  const finalPayableInr = Math.round(subTotalBeforeGstInr + gstInr);
  const effectiveRatePerGramInr = weight > 0 ? round2(finalPayableInr / weight) : 0;

  return {
    metalValueInr,
    wastageValueInr,
    makingChargesInr,
    hallmarkFeeInr,
    subTotalBeforeGstInr,
    gstInr,
    discountInr: discount,
    finalPayableInr,
    effectiveRatePerGramInr,
  };
}

/**
 * Automatically deducts stone/impurity weight, purity variance, melting loss,
 * jeweler exchange spread, and testing fees when selling or exchanging old gold/silver.
 */
export function calculateOldGoldDeduction(
  input: OldGoldDeductionInput
): OldGoldDeductionResult {
  const rate24k = clampNonNegative(input.rate24kPerGramInr);
  const grossWeight = clampNonNegative(input.grossWeightGrams);
  const stoneWeight = Math.min(grossWeight, clampNonNegative(input.stoneWeightGrams));
  const purityPct = Math.min(100, clampNonNegative(input.testedPurityPercent));
  const meltLossPct = Math.min(100, clampNonNegative(input.meltingLossPercent));
  const spreadPct = Math.min(100, clampNonNegative(input.jewelerSpreadPercent));
  const testingFeeInr = clampNonNegative(input.testingFeeInr ?? 0);

  const netWeightAfterStoneGrams = round2(Math.max(0, grossWeight - stoneWeight));
  const pureMetalGrams = round2(netWeightAfterStoneGrams * (purityPct / 100));

  // Value if the entire post-stone weight were 24K pure gold
  const gross24kValueInr = round2(netWeightAfterStoneGrams * rate24k);
  const testedValueInr = round2(pureMetalGrams * rate24k);
  const purityDeductionInr = round2(Math.max(0, gross24kValueInr - testedValueInr));

  const meltingDeductionInr = round2(testedValueInr * (meltLossPct / 100));
  const valueAfterMelt = Math.max(0, testedValueInr - meltingDeductionInr);
  const jewelerSpreadDeductionInr = round2(valueAfterMelt * (spreadPct / 100));

  const rawNetPayout = Math.max(0, valueAfterMelt - jewelerSpreadDeductionInr - testingFeeInr);
  const netPayoutInr = Math.round(rawNetPayout);

  const totalDeductionsInr = round2(
    purityDeductionInr + meltingDeductionInr + jewelerSpreadDeductionInr + testingFeeInr
  );
  const totalDeductionPercent =
    gross24kValueInr > 0 ? round2((totalDeductionsInr / gross24kValueInr) * 100) : 0;

  return {
    grossWeightGrams: round2(grossWeight),
    netWeightAfterStoneGrams,
    pureMetalGrams,
    gross24kValueInr,
    purityDeductionInr,
    meltingDeductionInr,
    jewelerSpreadDeductionInr,
    testingFeeInr,
    totalDeductionsInr,
    totalDeductionPercent,
    netPayoutInr,
  };
}
