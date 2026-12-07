import type { Money, PlanInterval } from '@/data';

/** { amount: 65000, currency: 'ZAR' } -> "R 650.00" */
export function formatMoney({ amount, currency }: Money) {
  try {
    return new Intl.NumberFormat('en-ZA', { style: 'currency', currency }).format(amount / 100);
  } catch {
    return `${currency} ${(amount / 100).toFixed(2)}`;
  }
}

const intervalLabels: Record<PlanInterval, string> = {
  month: '/ month',
  quarter: '/ 3 months',
  'half-year': '/ 6 months',
  year: '/ year',
  once: 'once-off',
};

/** 'quarter' -> "/ 3 months", 'once' -> "once-off" */
export function formatInterval(interval: PlanInterval) {
  return intervalLabels[interval];
}

/** Months between payments, or null for a once-off plan. */
export function intervalMonths(interval: PlanInterval) {
  return { month: 1, quarter: 3, 'half-year': 6, year: 12, once: null }[interval];
}
