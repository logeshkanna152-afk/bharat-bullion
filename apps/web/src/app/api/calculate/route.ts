import { NextResponse } from 'next/server';
import {
  calculateBuyJewellery,
  calculateOldGoldDeduction,
} from '@bharat-bullion/core';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const mode = body.mode;

    if (mode === 'buy') {
      const result = calculateBuyJewellery({
        ratePerGramInr: Number(body.ratePerGramInr ?? 0),
        weightGrams: Number(body.weightGrams ?? 0),
        makingChargeType:
          body.makingChargeType === 'flat_per_gram' ? 'flat_per_gram' : 'percent',
        makingChargeValue: Number(body.makingChargeValue ?? 0),
        wastagePercent: Number(body.wastagePercent ?? 0),
        hallmarkPieces: Number(body.hallmarkPieces ?? 1),
        hallmarkFeePerPiece: Number(body.hallmarkFeePerPiece ?? 45),
        gstPercent: Number(body.gstPercent ?? 3),
        discountInr: Number(body.discountInr ?? 0),
      });
      return NextResponse.json({ mode: 'buy', result });
    }

    if (mode === 'old_gold') {
      const result = calculateOldGoldDeduction({
        rate24kPerGramInr: Number(body.rate24kPerGramInr ?? 0),
        grossWeightGrams: Number(body.grossWeightGrams ?? 0),
        stoneWeightGrams: Number(body.stoneWeightGrams ?? 0),
        testedPurityPercent: Number(body.testedPurityPercent ?? 91.6),
        meltingLossPercent: Number(body.meltingLossPercent ?? 2),
        jewelerSpreadPercent: Number(body.jewelerSpreadPercent ?? 1),
        testingFeeInr: Number(body.testingFeeInr ?? 0),
      });
      return NextResponse.json({ mode: 'old_gold', result });
    }

    return NextResponse.json(
      { error: 'Invalid mode. Expected "buy" or "old_gold".' },
      { status: 400 }
    );
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }
}
