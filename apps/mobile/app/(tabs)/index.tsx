import React, { useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import type { PriceLine, WeightUnit } from '@bharat-bullion/core';
import { useBullionMobile } from '../../src/context/BullionMobileContext';
import { formatInr } from '../../src/lib/api';

function pickUnit(line: PriceLine, unit: WeightUnit): number {
  switch (unit) {
    case '1g':
      return line.per1g;
    case '8g':
      return line.per8g;
    case '10g':
      return line.per10g;
    case '100g':
      return line.per100g;
    case '1kg':
      return line.per1kg;
  }
}

export default function LiveRatesScreen() {
  const { data, loading, refresh } = useBullionMobile();
  const [unit, setUnit] = useState<WeightUnit>('10g');

  if (!data && loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color="#f59e0b" size="large" />
      </View>
    );
  }

  const quote = data?.selected;
  if (!quote) return null;

  const cards = [
    { label: '24K Pure Gold', line: quote.gold['24K'], color: '#f59e0b' },
    { label: '22K Jewellery Gold', line: quote.gold['22K'], color: '#fbbf24' },
    { label: '18K Gold', line: quote.gold['18K'], color: '#fb923c' },
    { label: '999 Fine Silver', line: quote.silver['999'], color: '#cbd5e1' },
    { label: '999 Platinum', line: quote.platinum['999'], color: '#38bdf8' },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={loading} onRefresh={refresh} tintColor="#f59e0b" />
      }
    >
      <View style={styles.hero}>
        <Text style={styles.badge}>
          {quote.locationLevel === 'india'
            ? 'ALL INDIA BENCHMARK'
            : `${quote.locationName.toUpperCase()} · ${quote.stateName ?? ''}`}
        </Text>
        <Text style={styles.heroTitle}>{quote.locationName} Bullion Rates</Text>
        <Text style={styles.heroSub}>
          USD/INR ₹{quote.usdInr} · Source: {quote.source}
        </Text>

        <View style={styles.unitRow}>
          {(['1g', '8g', '10g', '100g', '1kg'] as WeightUnit[]).map((u) => (
            <TouchableOpacity
              key={u}
              onPress={() => setUnit(u)}
              style={[styles.unitPill, unit === u && styles.unitPillActive]}
            >
              <Text style={[styles.unitText, unit === u && styles.unitTextActive]}>
                {u}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {cards.map((card) => {
        const up = card.line.delta10g >= 0;
        return (
          <View key={card.label} style={[styles.card, { borderLeftColor: card.color }]}>
            <View style={styles.cardTop}>
              <Text style={styles.cardLabel}>{card.label} ({unit})</Text>
              <Text style={[styles.delta, { color: up ? '#10b981' : '#f43f5e' }]}>
                {up ? '+' : ''}
                {card.line.deltaPercent}%
              </Text>
            </View>
            <Text style={styles.cardPrice}>{formatInr(pickUnit(card.line, unit))}</Text>
            <Text style={styles.cardFoot}>1g: {formatInr(card.line.per1g)}</Text>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#090b10' },
  content: { padding: 16, gap: 12 },
  center: { flex: 1, backgroundColor: '#090b10', alignItems: 'center', justifyContent: 'center' },
  hero: {
    backgroundColor: '#161b26',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: 'rgba(245,158,11,0.3)',
  },
  badge: { color: '#fbbf24', fontSize: 11, fontWeight: '700', letterSpacing: 0.6 },
  heroTitle: { color: '#ffffff', fontSize: 22, fontWeight: '800', marginTop: 6 },
  heroSub: { color: '#94a3b8', fontSize: 12, marginTop: 4 },
  unitRow: { flexDirection: 'row', gap: 8, marginTop: 14, flexWrap: 'wrap' },
  unitPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: '#0f131b',
  },
  unitPillActive: { backgroundColor: '#f59e0b' },
  unitText: { color: '#cbd5e1', fontWeight: '700', fontSize: 12 },
  unitTextActive: { color: '#090b10' },
  card: {
    backgroundColor: '#0f131b',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#1e2533',
    borderLeftWidth: 4,
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardLabel: { color: '#94a3b8', fontSize: 13, fontWeight: '600' },
  delta: { fontSize: 12, fontWeight: '700' },
  cardPrice: { color: '#ffffff', fontSize: 26, fontWeight: '800', marginTop: 6 },
  cardFoot: { color: '#64748b', fontSize: 12, marginTop: 4 },
});
