import React from 'react';
import Link from 'next/link';
import type { MetalQuoteBundle } from '@bharat-bullion/core';
import { formatInrShort, formatIstDate, SITE_URL } from '@/lib/seo';

interface SeoFaqSectionProps {
  quote: MetalQuoteBundle;
  breadcrumb?: Array<{ label: string; href: string }>;
}

export function SeoFaqSection({ quote, breadcrumb }: SeoFaqSectionProps) {
  const todayLabel = formatIstDate(quote.updatedAt);
  const loc = quote.locationName;
  const g24_1g = formatInrShort(quote.gold['24K'].per1g);
  const g24_8g = formatInrShort(quote.gold['24K'].per8g);
  const g24_10g = formatInrShort(quote.gold['24K'].per10g);
  const g22_1g = formatInrShort(quote.gold['22K'].per1g);
  const g22_8g = formatInrShort(quote.gold['22K'].per8g);
  const g22_10g = formatInrShort(quote.gold['22K'].per10g);
  const g18_1g = formatInrShort(quote.gold['18K'].per1g);
  const s999_1g = formatInrShort(quote.silver['999'].per1g);
  const s999_1kg = formatInrShort(quote.silver['999'].per1kg);
  const p999_1g = formatInrShort(quote.platinum['999'].per1g);

  const faqs = [
    {
      q: `What is today's 24K gold rate in ${loc}?`,
      a: `As of ${todayLabel}, 24K pure gold (999) in ${loc} is ${g24_1g} per gram, ${g24_8g} per 8 grams (1 sovereign), and ${g24_10g} per 10 grams.`,
    },
    {
      q: `What is today's 22K (916) gold rate in ${loc}?`,
      a: `Today (${todayLabel}), 22K standard jewellery gold (916) in ${loc} is ${g22_1g} per gram, ${g22_8g} per 8 grams (1 sovereign), and ${g22_10g} per 10 grams. 18K gold is ${g18_1g} per gram.`,
    },
    {
      q: `What is today's silver and platinum price in ${loc}?`,
      a: `In ${loc} on ${todayLabel}, 999 fine silver trades at ${s999_1g} per gram (${s999_1kg} per kg), and 999 platinum is ${p999_1g} per gram.`,
    },
    {
      q: `How much GST and making charges apply when buying gold in ${loc}?`,
      a: `Showroom invoices in India add 3% GST on the combined gold value and making charges (percentage or flat per gram), plus BIS hallmarking fees (typically ₹45 per piece). Use the TodayGoldRate calculator to compute your final payable bill.`,
    },
    {
      q: `How are old-gold exchange deductions calculated in ${loc}?`,
      a: `When exchanging or selling old gold, jewellers deduct stone/wax weight, tested purity variance against today's 24K rate (${g24_1g}/g), melting loss (typically 1–3%), and exchange spread. Our Old-Gold Auto-Deduction mode shows the exact net payout.`,
    },
  ];

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  const breadcrumbJsonLd =
    breadcrumb && breadcrumb.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumb.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: item.label,
            item: `${SITE_URL}${item.href}`,
          })),
        }
      : null;

  return (
    <section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {breadcrumbJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
      )}

      <div className="rounded-xl border border-hairline bg-white p-5 sm:p-6 dark:border-white/10 dark:bg-teak-900 space-y-5">
        <div className="border-b border-hairline pb-4 dark:border-white/10">
          <h2 className="font-serif text-2xl font-semibold text-teak-900 dark:text-white">
            {loc} gold &amp; silver rate summary ({todayLabel})
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-slate-300">
            Today in <strong>{loc}</strong>, 24K pure gold is <strong>{g24_1g} per gram</strong> ({g24_8g} per sovereign / 8g, {g24_10g} per 10g) and 22K jewellery gold is <strong>{g22_1g} per gram</strong> ({g22_8g} per sovereign, {g22_10g} per 10g). Silver is {s999_1g} per gram ({s999_1kg} per kg) and platinum is {p999_1g} per gram before 3% GST and making charges.
          </p>
          <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold">
            <Link
              href="/calculator"
              className="text-teak-900 underline underline-offset-4 hover:text-brass-600 dark:text-brass-300"
            >
              Calculate 3% GST &amp; old-gold payout
            </Link>
            <Link
              href="/compare"
              className="text-teak-900 underline underline-offset-4 hover:text-brass-600 dark:text-brass-300"
            >
              Compare {loc} with other cities
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {faqs.map((item) => (
            <div key={item.q} className="space-y-1">
              <h3 className="text-sm font-semibold text-teak-900 dark:text-white">
                {item.q}
              </h3>
              <p className="text-xs leading-relaxed text-ink-600 dark:text-slate-300">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
