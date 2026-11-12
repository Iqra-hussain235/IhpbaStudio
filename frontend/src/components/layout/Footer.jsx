'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Instagram, Mail, MessageCircle, Phone, ChevronDown } from 'lucide-react';
import Container from '@/components/common/Container';
import { services } from '@/data/services';
import {
  WHATSAPP_NUMBER, STUDIO_EMAIL, STUDIO_PHONE, INSTAGRAM_URL, INSTAGRAM_HANDLE,
} from '@/lib/contact';

export default function Footer() {
  const [showServices, setShowServices] = useState(false);

  return (
    <footer className="bg-charcoal text-ivory">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/image.png"
                alt="IHPBA Studio logo"
                className="h-11 w-11 rounded-full border border-champagne/40 object-cover"
              />
              <span className="font-serif text-xl tracking-wide">
                IHPBA <span className="text-champagne">Studio</span>
              </span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-ivory/60">
              A premium digital invitation and creative web studio crafting elegant,
              personalized experiences for life&apos;s most meaningful celebrations.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-serif text-lg text-champagne">Explore</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                ['Home', '/'],
                ['Services', '/services'],
                ['Our Work', '/portfolio'],
                ['How It Works', '/#how-it-works'],
                ['About', '/about'],
                ['Contact', '/contact'],
                ['Enquire', '/enquire'],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="text-ivory/70 transition-colors hover:text-champagne">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <button
              onClick={() => setShowServices(!showServices)}
              className="flex w-full items-center justify-between font-serif text-lg text-champagne lg:cursor-default"
            >
              Services
              <ChevronDown className={`h-4 w-4 transition-transform lg:hidden ${showServices ? 'rotate-180' : ''}`} />
            </button>
            <ul className={`mt-5 space-y-3 text-sm ${showServices ? '' : 'hidden lg:block'}`}>
              {services.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <Link href={`/services#${s.id}`} className="text-ivory/70 transition-colors hover:text-champagne">
                    {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="text-champagne hover:underline">
                  View all services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg text-champagne">Get in Touch</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-ivory/70 transition-colors hover:text-champagne"
                >
                  <Instagram className="h-4 w-4" /> {INSTAGRAM_HANDLE}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  className="flex items-center gap-3 text-ivory/70 transition-colors hover:text-champagne"
                >
                  <Mail className="h-4 w-4" /> {STUDIO_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${STUDIO_PHONE.replace(/\s/g, '')}`}
                  className="flex items-center gap-3 text-ivory/70 transition-colors hover:text-champagne"
                >
                  <Phone className="h-4 w-4" /> {STUDIO_PHONE}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-ivory/70 transition-colors hover:text-champagne"
                >
                  <MessageCircle className="h-4 w-4" /> {WHATSAPP_NUMBER}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-8 text-xs text-ivory/50 sm:flex-row">
          <p>© {new Date().getFullYear()} IHPBA Studio. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-champagne">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-champagne">Terms & Conditions</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
