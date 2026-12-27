import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  calculateBuyJewellery,
  calculateOldGoldDeduction,
} from '@bharat-bullion/core';
import { useBullionMobile } from '../../src/context/BullionMobileContext';
import { formatInr } from '../../src/lib/api';

export default function CalculatorScreen() {
  const { data } = useBullionMobile();
  const [mode, setMode] = useState<'buy' | 'old_gold'>('buy');

  // Buy inputs
  const [weight, setWeight] = useState('10');
  const [makingPct, setMakingPct] = useState('10');
  const [wastagePct, setWastagePct] = useState('2');

  // Old gold inputs
  const [grossWeight, setGrossWeight] = useState('12');
  const [stoneWeight, setStoneWeight] = useState('1');
  const [purityPct, setPurityPct] = useState('91.6');
  const [meltLoss, setMeltLoss] = useState('2');

  const quote = data?.selected;

  const buyRes = useMemo(
    () =>
      calculateBuyJewellery({
        ratePerGramInr: quote?.gold['22K'].per1g ?? 7000,
        weightGrams: Number(weight) || 0,
        makingChargeType: 'percent',
        makingChargeValue: Number(makingPct) || 0,
        wastagePercent: Number(wastagePct) || 0,
        hallmarkPieces: 1,
        gstPercent: 3,
      }),
    [quote, weight, makingPct, wastagePct]
  );

  const oldRes = useMemo(
    () =>
      calculateOldGoldDeduction({
        rate24kPerGramInr: quote?.gold['24K'].per1g ?? 7600,
        grossWeightGrams: Number(grossWeight) || 0,
        stoneWeightGrams: Number(stoneWeight) || 0,
        testedPurityPercent: Number(purityPct) || 0,
        meltingLossPercent: Number(meltLoss) || 0,
        jewelerSpreadPercent: 1,
      }),
    [quote, grossWeight, stoneWeight, purityPct, meltLoss]
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.tabs}>
        <TouchableOpacity
          onPress={() => setMode('buy')}
          style={[styles.tab, mode === 'buy' && styles.tabActive]}
        >
          <Text style={[styles.tabText, mode === 'buy' && styles.tabTextActive]}>
            Buy (+3% GST)
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setMode('old_gold')}
          style={[styles.tab, mode === 'old_gold' && styles.tabActive]}
        >
          <Text style={[styles.tabText, mode === 'old_gold' && styles.tabTextActive]}>
            Old Gold Deduct
          </Text>
        </TouchableOpacity>
      </View>

      {mode === 'buy' ? (
        <View style={styles.box}>
          <Text style={styles.label}>22K Weight (grams)</Text>
          <TextInput
            keyboardType="numeric"
            value={weight}
            onChangeText={setWeight}
            style={styles.input}
          />
          <Text style={styles.label}>Making Charges (%)</Text>
          <TextInput
            keyboardType="numeric"
            value={makingPct}
            onChangeText={setMakingPct}
            style={styles.input}
          />
          <Text style={styles.label}>Wastage (%)</Text>
          <TextInput
            keyboardType="numeric"
            value={wastagePct}
            onChangeText={setWastagePct}
            style={styles.input}
          />

          <View style={styles.summary}>
            <Text style={styles.sumLine}>Metal Value: {formatInr(buyRes.metalValueInr)}</Text>
            <Text style={styles.sumLine}>
              Making + Wastage: {formatInr(buyRes.makingChargesInr + buyRes.wastageValueInr)}
            </Text>
            <Text style={styles.sumLine}>3% GST: {formatInr(buyRes.gstInr)}</Text>
            <Text style={styles.total}>Payable: {formatInr(buyRes.finalPayableInr)}</Text>
          </View>
        </View>
      ) : (
        <View style={styles.box}>
          <Text style={styles.label}>Gross Weight (grams)</Text>
          <TextInput
            keyboardType="numeric"
            value={grossWeight}
            onChangeText={setGrossWeight}
            style={styles.input}
          />
          <Text style={styles.label}>Stone / Wax Weight Deducted (grams)</Text>
          <TextInput
            keyboardType="numeric"
            value={stoneWeight}
            onChangeText={setStoneWeight}
            style={styles.input}
          />
          <Text style={styles.label}>Tested Purity (%)</Text>
          <TextInput
            keyboardType="numeric"
            value={purityPct}
            onChangeText={setPurityPct}
            style={styles.input}
          />
          <Text style={styles.label}>Melting Loss (%)</Text>
          <TextInput
            keyboardType="numeric"
            value={meltLoss}
            onChangeText={setMeltLoss}
            style={styles.input}
          />

          <View style={styles.summary}>
            <Text style={styles.sumLine}>
              Net Weight: {oldRes.netWeightAfterStoneGrams}g ({oldRes.pureMetalGrams}g pure)
            </Text>
            <Text style={styles.deductLine}>
              Total Auto-Deducted: -{formatInr(oldRes.totalDeductionsInr)} ({oldRes.totalDeductionPercent}%)
            </Text>
            <Text style={styles.totalGreen}>Net Payout: {formatInr(oldRes.netPayoutInr)}</Text>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#090b10' },
  content: { padding: 16, gap: 14 },
  tabs: { flexDirection: 'row', backgroundColor: '#161b26', borderRadius: 14, padding: 4 },
  tab: { flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  tabActive: { backgroundColor: '#f59e0b' },
  tabText: { color: '#94a3b8', fontWeight: '700', fontSize: 13 },
  tabTextActive: { color: '#090b10' },
  box: {
    backgroundColor: '#0f131b',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#1e2533',
    gap: 8,
  },
  label: { color: '#94a3b8', fontSize: 12, fontWeight: '600', marginTop: 6 },
  input: {
    backgroundColor: '#161b26',
    borderRadius: 12,
    padding: 12,
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  summary: {
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#1e2533',
    gap: 6,
  },
  sumLine: { color: '#cbd5e1', fontSize: 14 },
  deductLine: { color: '#fb7185', fontSize: 14, fontWeight: '700' },
  total: { color: '#f59e0b', fontSize: 22, fontWeight: '800', marginTop: 4 },
  totalGreen: { color: '#10b981', fontSize: 22, fontWeight: '800', marginTop: 4 },
});
