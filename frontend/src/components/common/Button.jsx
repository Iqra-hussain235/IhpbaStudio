import Link from 'next/link';
import { cn } from '@/lib/utils';

const variants = {
  primary: 'bg-burgundy text-ivory hover:bg-charcoal',
  gold: 'bg-champagne text-white hover:bg-burgundy',
  outline: 'border border-champagne text-burgundy hover:bg-burgundy hover:text-ivory',
  ghost: 'text-burgundy hover:text-champagne',
};

export default function Button({
  children,
  href,
  variant = 'primary',
  className = '',
  external = false,
  ...props
}) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-sm px-7 py-3.5 text-sm font-medium uppercase tracking-[0.15em] transition-all duration-300',
    variants[variant],
    className
  );

  if (href) {
    if (external || href.startsWith('http')) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
