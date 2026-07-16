import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatNumber(value: number | null | undefined, compact = false): string {
  if (value === null || value === undefined) return '-';

  if (compact) {
    if (value >= 1e12) return `${(value / 1e12).toFixed(2)}T`;
    if (value >= 1e9) return `${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `${(value / 1e6).toFixed(2)}M`;
    if (value >= 1e3) return `${(value / 1e3).toFixed(2)}K`;
  }

  return value.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

export function formatPercentage(value: number | null | undefined): string {
  if (value === null || value === undefined) return '-';
  const prefix = value > 0 ? '+' : '';
  return `${prefix}${value.toFixed(2)}%`;
}

function getCurrencySymbol(currency: string): string {
  switch (currency) {
    case 'EUR': return '\u20ac';
    case 'GBP': return '\u00a3';
    case 'INR': return '\u20b9';
    case 'USD':
    default: return '$';
  }
}

export function formatCurrency(
  value: number | null | undefined,
  currency = 'USD',
  compact = false
): string {
  if (value === null || value === undefined) return '-';

  if (compact) {
    const abs = Math.abs(value);
    const sign = value < 0 ? '-' : '';
    const symbol = getCurrencySymbol(currency);
    if (abs >= 1e12) return `${sign}${symbol}${(abs / 1e12).toFixed(2)}T`;
    if (abs >= 1e9) return `${sign}${symbol}${(abs / 1e9).toFixed(2)}B`;
    if (abs >= 1e6) return `${sign}${symbol}${(abs / 1e6).toFixed(2)}M`;
    if (abs >= 1e3) return `${sign}${symbol}${(abs / 1e3).toFixed(2)}K`;
    return `${sign}${symbol}${abs.toFixed(2)}`;
  }

  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: value < 1 ? 4 : 2,
      maximumFractionDigits: value < 0.001 ? 8 : value < 1 ? 4 : 2,
    }).format(value);
  } catch {
    return `$${value.toFixed(2)}`;
  }
}
