export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://todaygoldrate-india.vercel.app'
).replace(/\/$/, '');

export function formatIstDate(isoDate?: string): string {
  const date = isoDate ? new Date(isoDate) : new Date();
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function formatInrShort(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}
