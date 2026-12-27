import { NextResponse } from 'next/server';
import {
  findNearestCity,
  getAllStates,
  getCitiesByState,
  getStateBySlug,
  INDIAN_CITIES,
  searchLocations,
} from '@bharat-bullion/core';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q');
  const stateSlug = searchParams.get('state');
  const lat = searchParams.get('lat');
  const lng = searchParams.get('lng');

  if (lat !== null && lng !== null) {
    const parsedLat = Number(lat);
    const parsedLng = Number(lng);
    if (Number.isFinite(parsedLat) && Number.isFinite(parsedLng)) {
      const city = findNearestCity(parsedLat, parsedLng);
      const state = getStateBySlug(city.stateSlug);
      return NextResponse.json({ nearestCity: city, state });
    }
  }

  if (q !== null) {
    return NextResponse.json(searchLocations(q));
  }

  if (stateSlug) {
    return NextResponse.json({
      state: getStateBySlug(stateSlug) ?? null,
      cities: getCitiesByState(stateSlug),
    });
  }

  return NextResponse.json({
    states: getAllStates(),
    cities: INDIAN_CITIES,
  });
}
