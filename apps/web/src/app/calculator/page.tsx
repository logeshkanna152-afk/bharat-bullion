import type { Metadata } from 'next';
import { getMarketQuotesPayload } from '@/lib/market-sync';
import { DeductionCalculator } from '@/components/DeductionCalculator';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Gold GST, Making Charges & Old Gold Auto-Deduction Calculator | TodayGoldRate',
  description:
    'Calculate exact jewellery bills with 3% GST and making charges, or automatically deduct stone weight, purity variance, and melting loss for old gold exchange.',
  alternates: { canonical: '/calculator' },
};

export default async function CalculatorPage() {
  const payload = await getMarketQuotesPayload();

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-hairline bg-white p-6 dark:border-white/10 dark:bg-teak-900">
        <h1 className="font-serif text-3xl font-semibold text-teak-900 dark:text-white">
          Jewellery bill &amp; old-gold deduction calculator
        </h1>
        <p className="mt-1 text-sm text-ink-600 dark:text-slate-300">
          Compare a new showroom bill (with making charges and 3% GST) against old-gold exchange deductions.
        </p>
      </div>
      <DeductionCalculator quote={payload.india} />
    </div>
  );
}
