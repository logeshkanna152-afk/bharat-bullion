import { NextResponse } from 'next/server';
import { findCityBySlug } from '@bharat-bullion/core';
import {
  deleteSpreadOverride,
  getSpreadOverrides,
  upsertSpreadOverride,
} from '@/lib/db';

export const dynamic = 'force-dynamic';

function isAuthorized(request: Request): boolean {
  const expected = process.env.ADMIN_SECRET?.trim() || 'bharat-admin-dev';
  const provided = request.headers.get('x-admin-secret');
  return provided === expected;
}

export async function GET() {
  return NextResponse.json({ overrides: getSpreadOverrides() });
}

export async function POST(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Invalid admin secret' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const citySlug = String(body.citySlug || '');
    if (!findCityBySlug(citySlug)) {
      return NextResponse.json({ error: 'Unknown citySlug' }, { status: 400 });
    }

    const override = {
      citySlug,
      goldSpreadPer10gInr: Number(body.goldSpreadPer10gInr ?? 0),
      silverSpreadPerKgInr: Number(body.silverSpreadPerKgInr ?? 0),
      platinumSpreadPer10gInr: Number(body.platinumSpreadPer10gInr ?? 0),
      updatedAt: new Date().toISOString(),
    };

    upsertSpreadOverride(override);
    return NextResponse.json({ ok: true, override });
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Invalid admin secret' }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const citySlug = searchParams.get('citySlug');
  if (!citySlug) {
    return NextResponse.json({ error: 'Missing citySlug' }, { status: 400 });
  }
  deleteSpreadOverride(citySlug);
  return NextResponse.json({ ok: true });
}
