'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Instagram } from 'lucide-react';
import Button from '@/components/common/Button';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Our Work', href: '/portfolio' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled
          ? 'border-b border-beige bg-ivory/95 backdrop-blur-md'
          : 'bg-transparent'
        }`}
    >
      <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/image.png"
            alt="IHPBA Studio logo"
            className="h-11 w-11 rounded-full border border-champagne/40 object-cover"
          />
          <span className="font-serif text-xl tracking-wide text-charcoal">
            IHPBA <span className="text-champagne">Studio</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors hover:text-champagne ${pathname === link.href ? 'text-burgundy' : 'text-charcoal/80'
                  }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="https://www.instagram.com/ihpba_studio"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-charcoal/70 transition-colors hover:text-burgundy"
          >
            <Instagram className="h-5 w-5" />
          </a>
          <Button href="/enquire" className="px-5 py-2.5 text-xs">
            Get a Quote
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="text-charcoal lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-beige bg-ivory px-5 pb-8 pt-4 lg:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="block py-3 font-serif text-lg text-charcoal transition-colors hover:text-burgundy"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-4">
            <a
              href="https://www.instagram.com/ihpba_studio"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-charcoal/70"
            >
              <Instagram className="h-5 w-5" /> @ihpba_studio
            </a>
          </div>
          <Button href="/enquire" className="mt-6 w-full">
            Get a Quote
          </Button>
        </div>
      )}
    </header>
  );
}
