import { cn } from '@/lib/utils';

export default function SectionHeading({ eyebrow, title, description, align = 'center', dark = false }) {
  return (
    <div className={cn('max-w-2xl', align === 'center' ? 'mx-auto text-center' : 'text-left')}>
      {eyebrow && (
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-champagne">{eyebrow}</p>
      )}
      <h2
        className={cn(
          'font-serif text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]',
          dark ? 'text-ivory' : 'text-charcoal'
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn('mt-4 text-base leading-relaxed sm:text-lg', dark ? 'text-ivory/70' : 'text-charcoal/70')}>
          {description}
        </p>
      )}
      <div className="divider-ornament mx-auto mt-6 max-w-xs">
        <span className="h-1.5 w-1.5 rotate-45 bg-champagne" />
      </div>
    </div>
  );
}
