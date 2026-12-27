import { NextResponse } from 'next/server';
import { syncMarketSpot } from '@/lib/market-sync';

export const dynamic = 'force-dynamic';

async function handleSync(request: Request) {
  const cronSecret = process.env.CRON_SECRET?.trim();
  const authHeader = request.headers.get('authorization');

  if (cronSecret && process.env.NODE_ENV === 'production') {
    if (authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  }

  const snapshot = await syncMarketSpot(true);
  return NextResponse.json({ ok: true, snapshot });
}

export async function GET(request: Request) {
  return handleSync(request);
}

export async function POST(request: Request) {
  return handleSync(request);
}
