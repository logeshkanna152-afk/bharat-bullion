'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Bell,
  Calculator,
  Compass,
  GitCompare,
  Globe,
  MapPin,
  Moon,
  Search,
  Settings,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import {
  findNearestCity,
  searchLocations,
  type LanguageCode,
} from '@bharat-bullion/core';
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
    { href: '/', label: t.liveRates, icon: Sparkles },
    { href: '/india', label: t.statesAndCities, icon: MapPin },
    { href: '/calculator', label: t.calculator, icon: Calculator },
    { href: '/compare', label: t.compare, icon: GitCompare },
    { href: '/alerts', label: t.alerts, icon: Bell },
  ];

  const handleUseGps = () => {
    if (!navigator.geolocation) {
      setGpsStatus('GPS unavailable in this browser');
      return;
    }
    setGpsStatus('Detecting nearest city...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nearest = findNearestCity(pos.coords.latitude, pos.coords.longitude);
        setGpsStatus(null);
        setSearchOpen(false);
        router.push(`/india/${nearest.stateSlug}/${nearest.slug}`);
      },
      () => {
        setGpsStatus('Location permission denied. Pick a city below.');
      },
      { timeout: 6000 }
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-obsidian-950 dark:text-slate-100 pb-20 md:pb-0">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-lg dark:border-white/10 dark:bg-obsidian-950/85">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-yellow-600 text-slate-950 font-black shadow-md shadow-amber-500/25">
                ₹
              </div>
              <div>
                <div className="text-base font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-amber-500 transition-colors">
                  {t.appName}
                </div>
                <div className="hidden sm:block text-[11px] text-slate-500 dark:text-slate-400">
                  India · 36 States/UTs · 90+ Cities
                </div>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-100/80 px-3 py-2 text-sm text-slate-600 hover:border-amber-400/60 dark:border-white/10 dark:bg-obsidian-800 dark:text-slate-300"
            >
              <Search className="h-4 w-4 text-amber-500" />
              <span className="hidden sm:inline">Search State or City...</span>
              <span className="sm:hidden">City</span>
            </button>

            <div className="flex items-center rounded-xl border border-slate-200 bg-slate-100/80 p-0.5 dark:border-white/10 dark:bg-obsidian-800">
              <Globe className="ml-2 h-3.5 w-3.5 text-slate-400 hidden sm:block" />
              {(['en', 'hi', 'ta'] as LanguageCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`rounded-lg px-2 py-1 text-xs font-semibold uppercase transition ${
                    lang === code
                      ? 'bg-amber-500 text-slate-950'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {code === 'en' ? 'EN' : code === 'hi' ? 'हिं' : 'தமி'}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark or light theme"
              className="rounded-xl border border-slate-200 bg-slate-100/80 p-2 text-slate-600 hover:text-amber-500 dark:border-white/10 dark:bg-obsidian-800 dark:text-slate-300"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <Link
              href="/admin"
              aria-label="Admin Spread Panel"
              className="hidden sm:flex rounded-xl border border-slate-200 bg-slate-100/80 p-2 text-slate-600 hover:text-amber-500 dark:border-white/10 dark:bg-obsidian-800 dark:text-slate-300"
            >
              <Settings className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">{children}</main>

      <footer className="mt-12 border-t border-slate-200/80 py-8 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="max-w-3xl">{t.disclaimer}</p>
          <div className="flex items-center gap-4 shrink-0">
            <Link href="/india" className="hover:text-amber-500">All States</Link>
            <Link href="/calculator" className="hover:text-amber-500">Calculator</Link>
            <Link href="/admin" className="hover:text-amber-500">Admin</Link>
          </div>
        </div>
      </footer>

      {/* Mobile bottom bar */}
      <nav className="fixed bottom-0 inset-x-0 z-40 grid grid-cols-5 border-t border-slate-200 bg-white/95 backdrop-blur-lg dark:border-white/10 dark:bg-obsidian-900/95 md:hidden">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center py-2 text-[10px] font-medium ${
                active ? 'text-amber-500' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Icon className="h-4 w-4 mb-0.5" />
              <span className="truncate max-w-[68px]">{item.label.split(' ')[0]}</span>
            </Link>
          );
        })}
      </nav>

      {/* Quick Location Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 pt-16 backdrop-blur-sm">
          <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/15 dark:bg-obsidian-900">
            <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-3 dark:border-white/10">
              <Search className="h-4 w-4 text-amber-500" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type city or state (e.g., Chennai, Mumbai, Tamil Nadu)..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={handleUseGps}
                className="flex items-center gap-1 rounded-lg bg-amber-500/15 px-2.5 py-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 hover:bg-amber-500/25 shrink-0"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Near Me</span>
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {gpsStatus && (
              <div className="px-4 py-2 text-xs text-amber-500 bg-amber-500/10">{gpsStatus}</div>
            )}

            <div className="max-h-96 overflow-y-auto p-3 space-y-4">
              <div>
                <Link
                  href="/"
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center justify-between rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-sm font-semibold text-amber-600 dark:text-amber-300"
                >
                  <span>🇮🇳 India National Benchmark</span>
                  <span className="text-xs opacity-75">View All</span>
                </Link>
              </div>

              {searchResults.cities.length > 0 && (
                <div>
                  <div className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Cities ({searchResults.cities.length})
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    {searchResults.cities.slice(0, 14).map((city) => (
                      <Link
                        key={city.slug}
                        href={`/india/${city.stateSlug}/${city.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-white/5"
                      >
                        <span className="font-medium">{city.name}</span>
                        <span className="text-xs text-slate-400">{city.stateName}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {searchResults.states.length > 0 && (
                <div>
                  <div className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    States & Union Territories ({searchResults.states.length})
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    {searchResults.states.slice(0, 12).map((state) => (
                      <Link
                        key={state.slug}
                        href={`/india/${state.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-white/5"
                      >
                        <span className="font-medium">{state.name}</span>
                        <span className="text-xs text-slate-400">{state.code}</span>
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
