# BharatBullion — $0-Cost India Gold, Silver & Precious Metals Platform

A full-stack **Website + Installable PWA + Expo Mobile App** displaying live **India, State/UT (all 36), and City-level (90+)** prices for **Gold (24K, 22K, 18K, 14K), Silver (999, 925), and Platinum (999)** with an automated price-sync engine and Buy/Old-Gold Auto-Deduction calculator.

## Project Structure
- `packages/core` — Shared TypeScript location dataset, spot-to-INR pricing engine, and Buy/Old-Gold deduction calculators.
- `apps/web` — Next.js App Router website, SEO pages (`/india/[state]/[city]`), PWA (`manifest.webmanifest` + `sw.js`), SQLite cache, and REST APIs.
- `apps/mobile` — React Native (Expo Router) iOS & Android app sharing `@bharat-bullion/core`.

## Local Development (Windows PowerShell)
```powershell
cd C:\Users\ELCOT\.gemini\antigravity\scratch\bharat-bullion
npm.cmd install
npm.cmd test
npm.cmd run dev:web
```

In a second terminal, start the Expo mobile app:
```powershell
npm.cmd run dev:mobile
```

## $0 Cloud Deployment Guide (24/7 Without Your PC On)
1. **Website & API (Free):** Push this repo to GitHub, import it into **Vercel** (Free Hobby tier), set **Root Directory** to `apps/web`, and add `CRON_SECRET` and `ADMIN_SECRET` in Vercel Environment Variables.
2. **Automated 24/7 Sync (Free):**
   - `apps/web/vercel.json` configures a daily **Vercel Cron** (`GET /api/rates/sync`).
   - `.github/workflows/sync-rates.yml` runs every **30 minutes** via free **GitHub Actions** once you add `SITE_URL` (e.g. `https://your-app.vercel.app`) and `CRON_SECRET` in your GitHub repository **Settings → Secrets and variables → Actions**.
3. **Mobile App (Free):** Install directly as a **PWA** from Chrome/Safari, or build a free Android `.apk` via Expo EAS (`eas build -p android --profile preview`).
