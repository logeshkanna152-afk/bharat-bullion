import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useBullionMobile } from '../../src/context/BullionMobileContext';
import { formatInr } from '../../src/lib/api';

const TOP_CITY_SLUGS = [
  'mumbai',
  'new-delhi',
  'chennai',
  'bengaluru',
  'hyderabad',
  'kolkata',
  'kochi',
  'ahmedabad',
];

export default function CompareScreen() {
  const { data } = useBullionMobile();
  const cities = (data?.cities ?? []).filter(
    (c) => c.citySlug && TOP_CITY_SLUGS.includes(c.citySlug)
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Metro City Price Comparison</Text>
      {cities.map((c) => (
        <View key={c.citySlug} style={styles.card}>
          <View>
            <Text style={styles.city}>{c.locationName}</Text>
            <Text style={styles.state}>{c.stateName}</Text>
          </View>
          <View style={styles.right}>
            <Text style={styles.rate22}>22K: {formatInr(c.gold['22K'].per10g)}/10g</Text>
            <Text style={styles.rate24}>
              24K: {formatInr(c.gold['24K'].per10g)} · Silver: {formatInr(c.silver['999'].per1kg)}/kg
            </Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#090b10' },
  content: { padding: 16, gap: 10 },
  heading: { color: '#ffffff', fontSize: 18, fontWeight: '800', marginBottom: 4 },
  card: {
    backgroundColor: '#0f131b',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#1e2533',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  city: { color: '#ffffff', fontSize: 15, fontWeight: '700' },
  state: { color: '#64748b', fontSize: 12 },
  right: { alignItems: 'flex-end' },
  rate22: { color: '#fbbf24', fontSize: 15, fontWeight: '800' },
  rate24: { color: '#94a3b8', fontSize: 11, marginTop: 2 },
});
