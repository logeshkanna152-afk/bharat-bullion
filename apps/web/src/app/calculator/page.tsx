import type { Metadata } from 'next';
import { getMarketQuotesPayload } from '@/lib/market-sync';
import { DeductionCalculator } from '@/components/DeductionCalculator';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Gold GST, Making Charges & Old Gold Auto-Deduction Calculator | BharatBullion',
  description:
    'Calculate exact jewellery bills with 3% GST and making charges, or automatically deduct stone weight, purity variance, and melting loss for old gold exchange.',
};

export default async function CalculatorPage() {
  const payload = await getMarketQuotesPayload();

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-obsidian-900">
        <h1 className="text-2xl font-extrabold">Jewellery & Old-Gold Auto-Deduction Calculator</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Switch between New Jewellery Billing (with 3% GST & making charges) and Old-Gold Exchange Melt Deductions.
        </p>
      </div>
      <DeductionCalculator quote={payload.india} />
    </div>
  );
}
