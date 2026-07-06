import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getRatingColor(rating: number): string {
  if (rating >= 4) return 'text-emerald-600 bg-emerald-50'
  if (rating >= 3) return 'text-amber-600 bg-amber-50'
  return 'text-rose-600 bg-rose-50'
}
