import fs from 'node:fs';
import path from 'node:path';
import type { CitySpreadOverride, MarketSpotInput } from '@bharat-bullion/core';

export interface PriceAlertRecord {
  id: string;
  citySlug: string;
  cityName: string;
  metal: 'gold_24k' | 'gold_22k' | 'gold_18k' | 'silver_999' | 'platinum_999';
  weightGrams: number;
  targetInrPer10gOrKg: number;
  direction: 'below' | 'above';
  contact: string;
  createdAt: string;
}

interface SqliteStatement {
  run: (...params: Array<string | number | null>) => void;
  get: (...params: Array<string | number | null>) => Record<string, unknown> | undefined;
  all: (...params: Array<string | number | null>) => Array<Record<string, unknown>>;
}

interface SqliteDb {
  exec: (sql: string) => void;
  prepare: (sql: string) => SqliteStatement;
}

interface MemoryFallbackStore {
  snapshots: MarketSpotInput[];
  overrides: Record<string, CitySpreadOverride>;
  alerts: PriceAlertRecord[];
}

const memoryFallback: MemoryFallbackStore = {
  snapshots: [],
  overrides: {},
  alerts: [],
};

let dbInstance: SqliteDb | null | undefined;

function getDb(): SqliteDb | null {
  if (dbInstance !== undefined) {
    return dbInstance;
  }

  try {
    // Load built-in node:sqlite dynamically so Next.js bundler stays clean across runtimes
    const dynamicRequire = eval('require') as (id: string) => {
      DatabaseSync: new (filePath: string) => SqliteDb;
    };
    const { DatabaseSync } = dynamicRequire('node:sqlite');
    const dataDir = path.join(process.cwd(), '.data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    const dbFile = path.join(dataDir, 'bharat-bullion.sqlite');
    const db = new DatabaseSync(dbFile);

    db.exec(`
      CREATE TABLE IF NOT EXISTS rate_snapshots (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        xau_usd REAL NOT NULL,
        xag_usd REAL NOT NULL,
        xpt_usd REAL NOT NULL,
        usd_inr REAL NOT NULL,
        prev_xau_usd REAL,
        prev_xag_usd REAL,
        prev_xpt_usd REAL,
        prev_usd_inr REAL,
        source TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS city_spread_overrides (
        city_slug TEXT PRIMARY KEY,
        gold_spread_10g REAL NOT NULL,
        silver_spread_1kg REAL NOT NULL,
        platinum_spread_10g REAL NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS price_alerts (
        id TEXT PRIMARY KEY,
        city_slug TEXT NOT NULL,
        city_name TEXT NOT NULL,
        metal TEXT NOT NULL,
        weight_grams REAL NOT NULL DEFAULT 10,
        target_inr REAL NOT NULL,
        direction TEXT NOT NULL,
        contact TEXT NOT NULL,
        created_at TEXT NOT NULL
      );
    `);

    try {
      db.exec(`ALTER TABLE price_alerts ADD COLUMN weight_grams REAL NOT NULL DEFAULT 10`);
    } catch {
      // Column already exists
    }

    dbInstance = db;
    return db;
  } catch {
    dbInstance = null;
    return null;
  }
}

export function getLatestSnapshot(): MarketSpotInput | null {
  const db = getDb();
  if (!db) {
    return memoryFallback.snapshots[memoryFallback.snapshots.length - 1] ?? null;
  }

  const row = db
    .prepare(
      `SELECT xau_usd, xag_usd, xpt_usd, usd_inr, prev_xau_usd, prev_xag_usd, prev_xpt_usd, prev_usd_inr, source, updated_at
       FROM rate_snapshots ORDER BY id DESC LIMIT 1`
    )
    .get();

  if (!row) return null;

  return {
    xauUsd: Number(row.xau_usd),
    xagUsd: Number(row.xag_usd),
    xptUsd: Number(row.xpt_usd),
    usdInr: Number(row.usd_inr),
    prevXauUsd: row.prev_xau_usd != null ? Number(row.prev_xau_usd) : undefined,
    prevXagUsd: row.prev_xag_usd != null ? Number(row.prev_xag_usd) : undefined,
    prevXptUsd: row.prev_xpt_usd != null ? Number(row.prev_xpt_usd) : undefined,
    prevUsdInr: row.prev_usd_inr != null ? Number(row.prev_usd_inr) : undefined,
    source: String(row.source),
    updatedAt: String(row.updated_at),
  };
}

export function saveSnapshot(snapshot: MarketSpotInput): void {
  const db = getDb();
  if (!db) {
    memoryFallback.snapshots.push(snapshot);
    if (memoryFallback.snapshots.length > 50) {
      memoryFallback.snapshots.shift();
    }
    return;
  }

  db.prepare(
    `INSERT INTO rate_snapshots
      (xau_usd, xag_usd, xpt_usd, usd_inr, prev_xau_usd, prev_xag_usd, prev_xpt_usd, prev_usd_inr, source, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    snapshot.xauUsd,
    snapshot.xagUsd,
    snapshot.xptUsd,
    snapshot.usdInr,
    snapshot.prevXauUsd ?? null,
    snapshot.prevXagUsd ?? null,
    snapshot.prevXptUsd ?? null,
    snapshot.prevUsdInr ?? null,
    snapshot.source,
    snapshot.updatedAt
  );
}

export function getSpreadOverrides(): Record<string, CitySpreadOverride> {
  const db = getDb();
  if (!db) {
    return { ...memoryFallback.overrides };
  }

  const rows = db
    .prepare(
      `SELECT city_slug, gold_spread_10g, silver_spread_1kg, platinum_spread_10g, updated_at FROM city_spread_overrides`
    )
    .all();

  const result: Record<string, CitySpreadOverride> = {};
  for (const row of rows) {
    const citySlug = String(row.city_slug);
    result[citySlug] = {
      citySlug,
      goldSpreadPer10gInr: Number(row.gold_spread_10g),
      silverSpreadPerKgInr: Number(row.silver_spread_1kg),
      platinumSpreadPer10gInr: Number(row.platinum_spread_10g),
      updatedAt: String(row.updated_at),
    };
  }
  return result;
}

export function upsertSpreadOverride(override: CitySpreadOverride): void {
  const db = getDb();
  if (!db) {
    memoryFallback.overrides[override.citySlug] = override;
    return;
  }

  db.prepare(
    `INSERT INTO city_spread_overrides (city_slug, gold_spread_10g, silver_spread_1kg, platinum_spread_10g, updated_at)
     VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(city_slug) DO UPDATE SET
       gold_spread_10g = excluded.gold_spread_10g,
       silver_spread_1kg = excluded.silver_spread_1kg,
       platinum_spread_10g = excluded.platinum_spread_10g,
       updated_at = excluded.updated_at`
  ).run(
    override.citySlug,
    override.goldSpreadPer10gInr,
    override.silverSpreadPerKgInr,
    override.platinumSpreadPer10gInr,
    override.updatedAt
  );
}

export function deleteSpreadOverride(citySlug: string): void {
  const db = getDb();
  if (!db) {
    delete memoryFallback.overrides[citySlug];
    return;
  }
  db.prepare(`DELETE FROM city_spread_overrides WHERE city_slug = ?`).run(citySlug);
}

export function listPriceAlerts(): PriceAlertRecord[] {
  const db = getDb();
  if (!db) {
    return [...memoryFallback.alerts];
  }

  const rows = db
    .prepare(
      `SELECT id, city_slug, city_name, metal, weight_grams, target_inr, direction, contact, created_at FROM price_alerts ORDER BY created_at DESC`
    )
    .all();

  return rows.map((row) => ({
    id: String(row.id),
    citySlug: String(row.city_slug),
    cityName: String(row.city_name),
    metal: String(row.metal) as PriceAlertRecord['metal'],
    weightGrams: row.weight_grams != null ? Number(row.weight_grams) : 10,
    targetInrPer10gOrKg: Number(row.target_inr),
    direction: String(row.direction) as 'below' | 'above',
    contact: String(row.contact),
    createdAt: String(row.created_at),
  }));
}

export function createPriceAlert(alert: PriceAlertRecord): void {
  const db = getDb();
  if (!db) {
    memoryFallback.alerts.unshift(alert);
    return;
  }

  db.prepare(
    `INSERT INTO price_alerts (id, city_slug, city_name, metal, weight_grams, target_inr, direction, contact, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    alert.id,
    alert.citySlug,
    alert.cityName,
    alert.metal,
    alert.weightGrams,
    alert.targetInrPer10gOrKg,
    alert.direction,
    alert.contact,
    alert.createdAt
  );
}

export function deletePriceAlert(id: string): void {
  const db = getDb();
  if (!db) {
    memoryFallback.alerts = memoryFallback.alerts.filter((a) => a.id !== id);
    return;
  }
  db.prepare(`DELETE FROM price_alerts WHERE id = ?`).run(id);
}
