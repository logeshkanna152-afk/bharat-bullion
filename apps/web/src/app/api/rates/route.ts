import { NextResponse } from 'next/server';
import { getMarketQuotesPayload } from '@/lib/market-sync';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const stateSlug = searchParams.get('state') || undefined;
  const citySlug = searchParams.get('city') || undefined;
  const days = Math.min(365, Math.max(7, Number(searchParams.get('days') || 30)));

  const payload = await getMarketQuotesPayload({ stateSlug, citySlug, days });
  return NextResponse.json(payload);
}
