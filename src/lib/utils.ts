import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { CONFIDENCE_THRESHOLDS } from '@/constants';

/** Merges Tailwind CSS class names cleanly. */
export function cn(...inputs: ClassValue[]): string {
    return twMerge(clsx(inputs));
}

/** Formats a number as Indian currency (INR). */
export function formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 2,
    }).format(value);
}

/** Formats a number as a percentage string. */
export function formatPercent(value: number, decimals = 1): string {
    return `${value >= 0 ? '+' : ''}${value.toFixed(decimals)}%`;
}

/**
 * Returns a color class name based on confidence level.
 */
export function getConfidenceColor(confidence: number): string {
    if (confidence >= CONFIDENCE_THRESHOLDS.HIGH) return 'text-emerald-400';
    if (confidence >= CONFIDENCE_THRESHOLDS.MEDIUM) return 'text-amber-400';
    return 'text-red-400';
}

/** Returns a color class based on the price change direction. */
export function getPriceChangeColor(change: number): string {
    if (change > 0) return 'text-emerald-400';
    if (change < 0) return 'text-red-400';
    return 'text-slate-400';
}

/**
 * Generates an array of chart points for the past N days.
 * @param basePrice - Starting price
 * @param days - Number of historical days
 * @param volatility - How much prices fluctuate (0–1)
 */
export function generateHistoricalData(
    basePrice: number,
    days: number,
    volatility = 0.05
): { date: string; actual: number }[] {
    const data: { date: string; actual: number }[] = [];
    let price = basePrice;
    for (let i = days; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const change = (Math.random() - 0.5) * 2 * volatility * price;
        price = Math.max(price + change, 1);
        data.push({
            date: date.toISOString().split('T')[0],
            actual: Math.round(price * 100) / 100,
        });
    }
    return data;
}

/**
 * Generates predicted data points starting from a date.
 * @param startPrice - The last known price
 * @param days - Number of future days
 * @param trend - Expected trend multiplier (e.g. 1.05 = +5%)
 */
export function generatePredictedData(
    startPrice: number,
    days: number,
    trend = 1.02
): { date: string; predicted: number; confidence: number }[] {
    const data: { date: string; predicted: number; confidence: number }[] = [];
    let price = startPrice;
    for (let i = 1; i <= days; i++) {
        const date = new Date();
        date.setDate(date.getDate() + i);
        price = price * (trend + (Math.random() - 0.5) * 0.01);
        data.push({
            date: date.toISOString().split('T')[0],
            predicted: Math.round(price * 100) / 100,
            confidence: Math.max(100 - i * 0.8, 50),
        });
    }
    return data;
}

/** Truncates text to a given max length. */
export function truncate(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text;
    return `${text.slice(0, maxLength)}…`;
}

/** Capitalizes the first letter of each word. */
export function titleCase(str: string): string {
    return str.replace(/\b\w/g, (char) => char.toUpperCase());
}

/** Delays execution by ms milliseconds. */
export function sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
