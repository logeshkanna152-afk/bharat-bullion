'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  findNearestCity,
  searchLocations,
  type LanguageCode,
} from '@bharat-bullion/core';
import {
  Bell,
  Calculator,
  Compass,
  GitCompare,
  MapPin,
  Moon,
  Search,
  Settings,
  Sun,
  TrendingUp,
  X,
} from 'lucide-react';
import { usePreferences } from './PreferencesProvider';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { lang, setLang, t, theme, toggleTheme } = usePreferences();

  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [gpsStatus, setGpsStatus] = useState<string | null>(null);

  const searchResults = useMemo(() => searchLocations(query), [query]);

  const navItems = [
    { href: '/', label: t.liveRates, icon: TrendingUp },
    { href: '/india', label: t.statesAndCities, icon: MapPin },
    { href: '/calculator', label: t.calculator, icon: Calculator },
    { href: '/compare', label: t.compare, icon: GitCompare },
    { href: '/alerts', label: t.alerts, icon: Bell },
  ];

  const handleUseGps = () => {
    if (!navigator.geolocation) {
      setGpsStatus('Location services are unavailable in this browser.');
      return;
    }
    setGpsStatus('Finding nearest city...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nearest = findNearestCity(pos.coords.latitude, pos.coords.longitude);
        setGpsStatus(null);
        setSearchOpen(false);
        router.push(`/india/${nearest.stateSlug}/${nearest.slug}`);
      },
      () => {
        setGpsStatus('Location access was blocked. Choose a city from the list below.');
      },
      { timeout: 6000 }
    );
  };

  return (
    <div className="min-h-screen bg-alabaster text-ink-900 dark:bg-teak-950 dark:text-slate-100 pb-20 md:pb-0">
      <header className="sticky top-0 z-40 border-b border-hairline bg-white/95 backdrop-blur dark:border-white/10 dark:bg-teak-950/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-baseline gap-2.5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-teak-900 text-xs font-bold text-brass-300 dark:bg-brass-400 dark:text-teak-950">
                ₹
              </span>
              <span className="font-serif text-xl font-semibold tracking-tight text-teak-900 dark:text-white">
                {t.appName}
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-6">
              {navItems.map((item) => {
                const active =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`border-b-2 py-1 text-sm font-medium transition-colors ${
                      active
                        ? 'border-brass-500 text-teak-900 dark:border-brass-300 dark:text-white'
                        : 'border-transparent text-ink-600 hover:text-teak-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 rounded-lg border border-hairline bg-alabaster px-3 py-1.5 text-sm text-ink-600 hover:border-teak-900/40 dark:border-white/15 dark:bg-teak-900 dark:text-slate-200"
            >
              <Search className="h-3.5 w-3.5 text-brass-600 dark:text-brass-300" />
              <span className="hidden sm:inline">Find city</span>
              <span className="sm:hidden">City</span>
            </button>

            <div className="flex items-center rounded-lg border border-hairline bg-alabaster p-0.5 dark:border-white/15 dark:bg-teak-900">
              {(['en', 'hi', 'ta'] as LanguageCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                    lang === code
                      ? 'bg-teak-900 text-white dark:bg-brass-400 dark:text-teak-950'
                      : 'text-ink-600 hover:text-ink-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {code === 'en' ? 'EN' : code === 'hi' ? 'हिं' : 'தமி'}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="rounded-lg border border-hairline bg-alabaster p-1.5 text-ink-600 hover:text-ink-900 dark:border-white/15 dark:bg-teak-900 dark:text-slate-300"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <Link
              href="/admin"
              aria-label="Manage city spreads"
              className="hidden sm:inline-flex rounded-lg border border-hairline bg-alabaster p-1.5 text-ink-600 hover:text-ink-900 dark:border-white/15 dark:bg-teak-900 dark:text-slate-300"
            >
              <Settings className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-7 sm:px-6">{children}</main>

      <footer className="mt-14 border-t border-hairline py-8 text-xs text-ink-600 dark:border-white/10 dark:text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="max-w-2xl leading-relaxed">{t.disclaimer}</p>
          <div className="flex items-center gap-5 shrink-0 font-medium">
            <Link href="/india" className="hover:text-teak-900 dark:hover:text-white">
              All states
            </Link>
            <Link href="/calculator" className="hover:text-teak-900 dark:hover:text-white">
              Calculator
            </Link>
            <Link href="/compare" className="hover:text-teak-900 dark:hover:text-white">
              Compare
            </Link>
            <Link href="/admin" className="hover:text-teak-900 dark:hover:text-white">
              Spread settings
            </Link>
          </div>
        </div>
      </footer>

      <nav className="fixed bottom-0 inset-x-0 z-40 grid grid-cols-5 border-t border-hairline bg-white/95 backdrop-blur dark:border-white/10 dark:bg-teak-950/95 md:hidden">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center py-2 text-[11px] font-medium ${
                active
                  ? 'text-brass-600 dark:text-brass-300'
                  : 'text-ink-600 dark:text-slate-400'
              }`}
            >
              <Icon className="h-4 w-4 mb-0.5" />
              <span className="truncate max-w-[68px]">{item.label.split(' ')[0]}</span>
            </Link>
          );
        })}
      </nav>

      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-teak-950/50 p-4 pt-16 backdrop-blur-sm">
          <div className="w-full max-w-xl rounded-xl border border-hairline bg-white dark:border-white/15 dark:bg-teak-900">
            <div className="flex items-center gap-2 border-b border-hairline px-4 py-3 dark:border-white/10">
              <Search className="h-4 w-4 text-ink-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search any city or state (Madurai, Chennai, Mumbai, Bihar)"
                className="w-full bg-transparent text-sm outline-none placeholder:text-ink-400"
              />
              <button
                type="button"
                onClick={handleUseGps}
                className="flex items-center gap-1.5 rounded-md bg-brass-100 px-2.5 py-1 text-xs font-semibold text-brass-600 hover:bg-brass-100/80 dark:bg-brass-400/20 dark:text-brass-300 shrink-0"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Near me</span>
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close location finder"
                className="rounded-md p-1 text-ink-400 hover:text-ink-900 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {gpsStatus && (
              <div className="px-4 py-2 text-xs text-brass-600 bg-brass-100/70 dark:bg-brass-400/10 dark:text-brass-300">
                {gpsStatus}
              </div>
            )}

            <div className="max-h-96 overflow-y-auto p-3 space-y-4">
              <Link
                href="/"
                onClick={() => setSearchOpen(false)}
                className="flex items-center justify-between rounded-lg border border-hairline bg-alabaster px-3 py-2.5 text-sm font-semibold text-teak-900 hover:border-brass-500 dark:border-white/10 dark:bg-teak-950 dark:text-white"
              >
                <span>India National Benchmark</span>
                <span className="text-xs text-ink-400">All India</span>
              </Link>

              {searchResults.cities.length > 0 && (
                <div>
                  <div className="px-2 pb-1.5 text-xs font-semibold text-ink-400">
                    Cities ({searchResults.cities.length})
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    {searchResults.cities.slice(0, 14).map((city) => (
                      <Link
                        key={city.slug}
                        href={`/india/${city.stateSlug}/${city.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between rounded-md px-3 py-2 text-sm hover:bg-alabaster dark:hover:bg-white/5"
                      >
                        <span className="font-medium">{city.name}</span>
                        <span className="text-xs text-ink-400">{city.stateName}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {searchResults.states.length > 0 && (
                <div>
                  <div className="px-2 pb-1.5 text-xs font-semibold text-ink-400">
                    States &amp; Union Territories ({searchResults.states.length})
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    {searchResults.states.slice(0, 12).map((state) => (
                      <Link
                        key={state.slug}
                        href={`/india/${state.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between rounded-md px-3 py-2 text-sm hover:bg-alabaster dark:hover:bg-white/5"
                      >
                        <span className="font-medium">{state.name}</span>
                        <span className="text-xs text-ink-400">{state.code}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
