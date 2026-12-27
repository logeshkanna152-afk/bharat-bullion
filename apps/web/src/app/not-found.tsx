import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg py-16 text-center space-y-4">
      <div className="font-serif text-5xl font-bold text-teak-900 dark:text-brass-300">404</div>
      <h1 className="font-serif text-2xl font-semibold">Location or page not found</h1>
      <p className="text-sm text-ink-600 dark:text-slate-300">
        That city or page does not exist. Open the India dashboard or browse all 36 states and 96 cities.
      </p>
      <div className="flex justify-center gap-3 pt-2">
        <Link
          href="/"
          className="rounded-lg bg-teak-900 px-4 py-2 text-sm font-semibold text-white dark:bg-brass-400 dark:text-teak-950"
        >
          India dashboard
        </Link>
        <Link
          href="/india"
          className="rounded-lg border border-hairline px-4 py-2 text-sm font-medium dark:border-white/15"
        >
          Browse all cities
        </Link>
      </div>
    </div>
  );
}
