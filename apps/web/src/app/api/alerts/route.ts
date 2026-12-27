import { NextResponse } from 'next/server';
import { createPriceAlert, deletePriceAlert, listPriceAlerts } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({ alerts: listPriceAlerts() });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const citySlug = String(body.citySlug || '').trim();
    const cityName = String(body.cityName || '').trim();
    const metal = String(body.metal || 'gold_22k');
    const weightGrams = Number(body.weightGrams ?? 10);
    const target = Number(body.targetInrPer10gOrKg ?? 0);
    const direction = body.direction === 'above' ? 'above' : 'below';
    const contact = String(body.contact || '').trim();

    if (
      !citySlug ||
      !cityName ||
      !Number.isFinite(weightGrams) ||
      weightGrams <= 0 ||
      !Number.isFinite(target) ||
      target <= 0 ||
      !contact
    ) {
      return NextResponse.json({ error: 'Invalid alert fields' }, { status: 400 });
    }

    const allowedMetals = new Set([
      'gold_24k',
      'gold_22k',
      'gold_18k',
      'silver_999',
      'platinum_999',
    ]);
    if (!allowedMetals.has(metal)) {
      return NextResponse.json({ error: 'Unsupported metal type' }, { status: 400 });
    }

    const alert = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      citySlug,
      cityName,
      metal: metal as 'gold_24k' | 'gold_22k' | 'gold_18k' | 'silver_999' | 'platinum_999',
      weightGrams: Math.round(weightGrams * 100) / 100,
      targetInrPer10gOrKg: Math.round(target),
      direction: direction as 'below' | 'above',
      contact,
      createdAt: new Date().toISOString(),
    };

    createPriceAlert(alert);
    return NextResponse.json({ ok: true, alert });
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'Missing alert id' }, { status: 400 });
  }
  deletePriceAlert(id);
  return NextResponse.json({ ok: true });
}
