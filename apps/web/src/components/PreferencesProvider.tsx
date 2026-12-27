'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { UI_TRANSLATIONS, type LanguageCode, type UiStrings } from '@bharat-bullion/core';

interface PreferencesContextValue {
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  t: UiStrings;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatInrPrecise(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<LanguageCode>('en');
  const [theme, setTheme] = useState<'dark' | 'light'>('light');

  useEffect(() => {
    const savedLang = localStorage.getItem('bb_lang') as LanguageCode | null;
    if (savedLang && (savedLang === 'en' || savedLang === 'hi' || savedLang === 'ta')) {
      setLangState(savedLang);
    }
    const savedTheme = localStorage.getItem('bb_theme') as 'dark' | 'light' | null;
    const initialTheme = savedTheme ?? 'light';
    setTheme(initialTheme);
    document.documentElement.classList.toggle('dark', initialTheme === 'dark');

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }, []);

  const setLang = (next: LanguageCode) => {
    setLangState(next);
    localStorage.setItem('bb_lang', next);
  };

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('bb_theme', next);
      document.documentElement.classList.toggle('dark', next === 'dark');
      return next;
    });
  };

  return (
    <PreferencesContext.Provider
      value={{
        lang,
        setLang,
        t: UI_TRANSLATIONS[lang],
        theme,
        toggleTheme,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error('usePreferences must be used within PreferencesProvider');
  }
  return ctx;
}
