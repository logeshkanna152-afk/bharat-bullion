import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { searchLocations } from '@bharat-bullion/core';
import { useBullionMobile } from '../../src/context/BullionMobileContext';

export default function LocationsScreen() {
  const router = useRouter();
  const { setLocation, citySlug, stateSlug } = useBullionMobile();
  const [query, setQuery] = useState('');

  const results = useMemo(() => searchLocations(query), [query]);

  const choose = (st?: string, ct?: string) => {
    setLocation(st, ct);
    router.navigate('/');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Search state or city (Chennai, Mumbai, Bihar...)"
        placeholderTextColor="#64748b"
        style={styles.input}
      />

      <TouchableOpacity
        onPress={() => choose(undefined, undefined)}
        style={[styles.row, !stateSlug && !citySlug && styles.rowActive]}
      >
        <Text style={styles.rowTitle}>🇮🇳 India National Benchmark</Text>
        <Text style={styles.rowSub}>All India Average</Text>
      </TouchableOpacity>

      <Text style={styles.section}>CITIES ({results.cities.length})</Text>
      {results.cities.slice(0, 30).map((city) => (
        <TouchableOpacity
          key={city.slug}
          onPress={() => choose(city.stateSlug, city.slug)}
          style={[styles.row, citySlug === city.slug && styles.rowActive]}
        >
          <Text style={styles.rowTitle}>{city.name}</Text>
          <Text style={styles.rowSub}>{city.stateName}</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.section}>STATES & UNION TERRITORIES ({results.states.length})</Text>
      {results.states.map((st) => (
        <TouchableOpacity
          key={st.slug}
          onPress={() => choose(st.slug, undefined)}
          style={[
            styles.row,
            stateSlug === st.slug && !citySlug && styles.rowActive,
          ]}
        >
          <Text style={styles.rowTitle}>{st.name}</Text>
          <Text style={styles.rowSub}>{st.code}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#090b10' },
  content: { padding: 16, gap: 10 },
  input: {
    backgroundColor: '#161b26',
    borderWidth: 1,
    borderColor: '#1e2533',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: '#ffffff',
    fontSize: 14,
  },
  section: {
    color: '#94a3b8',
    fontSize: 11,
    fontWeight: '700',
    marginTop: 10,
    letterSpacing: 0.8,
  },
  row: {
    backgroundColor: '#0f131b',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#1e2533',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowActive: { borderColor: '#f59e0b' },
  rowTitle: { color: '#ffffff', fontSize: 15, fontWeight: '700' },
  rowSub: { color: '#94a3b8', fontSize: 12 },
});
