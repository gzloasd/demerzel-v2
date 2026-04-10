import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatUSD(value: number): string {
  if (value === 0) return "$0.00";
  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  
  if (abs < 1000) return `${sign}$${abs.toFixed(2)}`;
  if (abs < 10000) return `${sign}$${Math.floor(abs).toLocaleString()}`;
  if (abs < 100000) return `${sign}$${(abs / 1000).toFixed(1)}K`;
  if (abs < 1000000) return `${sign}$${(abs / 1000).toFixed(1)}K`;
  return `${sign}$${(abs / 1000000).toFixed(1)}M`;
}

export function formatPct(value: number): string {
  const sign = value > 0 ? "+" : value < 0 ? "-" : "";
  return `${sign}${Math.abs(value).toFixed(2)}%`;
}

export function formatAddr(addr: string): string {
  if (!addr || addr.length < 10) return addr;
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

export function formatTime(date: Date = new Date()): string {
  return date.toTimeString().split(' ')[0];
}

export function generateScoreBar(score: number, length: number = 10): string {
  const filled = Math.round((score / 100) * length);
  return '▌'.repeat(filled) + ' '.repeat(length - filled);
}

export function formatNumber(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return n.toString();
}
