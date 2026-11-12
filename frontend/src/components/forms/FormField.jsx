'use client';

import { cn } from '@/lib/utils';

export default function Field({ label, required, error, children, hint }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-[0.15em] text-charcoal/70">
        {label} {required && <span className="text-burgundy">*</span>}
      </span>
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-charcoal/45">{hint}</span>}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}

export function inputClasses(error) {
  return cn(
    'w-full border bg-paper px-4 py-3 text-sm text-charcoal outline-none transition-colors placeholder:text-charcoal/35 focus:border-champagne',
    error ? 'border-red-400' : 'border-beige'
  );
}
