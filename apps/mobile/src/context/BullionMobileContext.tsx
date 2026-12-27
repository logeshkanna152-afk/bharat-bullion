import React, { createContext, useContext, useEffect, useState } from 'react';
import { fetchMobileRates, type MobileRatesPayload } from '../lib/api';

interface BullionMobileContextValue {
  stateSlug?: string;
  citySlug?: string;
  setLocation: (stateSlug?: string, citySlug?: string) => void;
  data: MobileRatesPayload | null;
  loading: boolean;
  refresh: () => Promise<void>;
}

const BullionMobileContext = createContext<BullionMobileContextValue | null>(null);

export function BullionMobileProvider({ children }: { children: React.ReactNode }) {
  const [stateSlug, setStateSlug] = useState<string | undefined>('tamil-nadu');
  const [citySlug, setCitySlug] = useState<string | undefined>('chennai');
  const [data, setData] = useState<MobileRatesPayload | null>(null);
  const [loading, setLoading] = useState(true);

  const load = async (st = stateSlug, ct = citySlug) => {
    setLoading(true);
    try {
      const payload = await fetchMobileRates({ stateSlug: st, citySlug: ct });
      setData(payload);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(stateSlug, citySlug);
  }, [stateSlug, citySlug]);

  const setLocation = (nextState?: string, nextCity?: string) => {
    setStateSlug(nextState);
    setCitySlug(nextCity);
  };

  return (
    <BullionMobileContext.Provider
      value={{
        stateSlug,
        citySlug,
        setLocation,
        data,
        loading,
        refresh: () => load(stateSlug, citySlug),
      }}
    >
      {children}
    </BullionMobileContext.Provider>
  );
}

export function useBullionMobile() {
  const ctx = useContext(BullionMobileContext);
  if (!ctx) throw new Error('useBullionMobile must be used inside BullionMobileProvider');
  return ctx;
}
