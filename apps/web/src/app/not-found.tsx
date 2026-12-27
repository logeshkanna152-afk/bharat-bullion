import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg py-16 text-center space-y-4">
      <div className="text-5xl font-black text-amber-500">404</div>
      <h1 className="text-2xl font-bold">Location or Page Not Found</h1>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        We couldn&apos;t find that city or route. Explore all 36 Indian States &amp; 90+ cities from the dashboard.
      </p>
      <div className="flex justify-center gap-3 pt-2">
        <Link
          href="/"
          className="rounded-xl bg-amber-500 px-4 py-2 text-sm font-bold text-slate-950"
        >
          India Dashboard
        </Link>
        <Link
          href="/india"
          className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold dark:border-white/15"
        >
          All States &amp; Cities
        </Link>
      </div>
    </div>
  );
}
