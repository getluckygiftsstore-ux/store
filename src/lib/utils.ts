import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number, currency: string = 'USD'): string {
  const currencyMap: Record<string, { locale: string; symbol: string }> = {
    USD: { locale: 'en-US', symbol: '$' },
    AED: { locale: 'ar-AE', symbol: 'AED ' },
    EUR: { locale: 'de-DE', symbol: '€' },
  }

  const config = currencyMap[currency] || currencyMap.USD

  return new Intl.NumberFormat(config.locale, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
  }).format(price)
}

export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date))
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

export function getCurrencyRate(from: string, to: string): number {
  const rates: Record<string, Record<string, number>> = {
    USD: { AED: 3.67, EUR: 0.92, USD: 1 },
    AED: { USD: 0.27, EUR: 0.25, AED: 1 },
    EUR: { USD: 1.09, AED: 4.0, EUR: 1 },
  }
  return rates[from]?.[to] || 1
}

export function convertPrice(price: number, from: string, to: string): number {
  return price * getCurrencyRate(from, to)
}
