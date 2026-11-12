'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';
import { useSiteContent } from '@/lib/useSiteContent';
import { SECTION_DEFAULTS } from '@/data/cmsDefaults';

export default function Testimonials() {
  const content = useSiteContent('testimonials', SECTION_DEFAULTS.testimonials);
  const heading = content?.heading || SECTION_DEFAULTS.testimonials.heading;
  const testimonials = Array.isArray(content?.items) ? content.items : [];
  const [index, setIndex] = useState(0);

  const safeIndex = testimonials.length ? index % testimonials.length : 0;
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((i) => (i + 1) % testimonials.length);

  const t = testimonials[safeIndex];

  if (!t) return null;

  return (
    <section className="bg-beige/50 py-24">
      <Container>
        <SectionHeading
          eyebrow={heading.eyebrow}
          title={heading.title}
          description={heading.description}
        />
        <div className="relative mx-auto mt-14 max-w-3xl">
          <Quote className="mx-auto h-10 w-10 text-champagne/50" />
          <AnimatePresence mode="wait">
            <motion.figure
              key={t.id ?? safeIndex}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
              className="mt-6 text-center"
            >
              <div className="flex justify-center gap-1 text-champagne">
                {Array.from({ length: t.rating || 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4" fill="currentColor" />
                ))}
              </div>
              <blockquote className="mt-6 font-serif text-xl leading-relaxed text-charcoal sm:text-2xl">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-6">
                <p className="font-medium text-burgundy">{t.name}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-charcoal/50">{t.category}</p>
                {t.isSample && (
                  <p className="mt-1 text-[10px] uppercase tracking-widest text-charcoal/40">
                    Sample placeholder
                  </p>
                )}
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-center gap-6">
            <button onClick={prev} aria-label="Previous review" className="text-charcoal/60 transition-colors hover:text-burgundy">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to review ${i + 1}`}
                  className={`h-1.5 w-8 rounded-full transition-colors ${safeIndex === i ? 'bg-burgundy' : 'bg-charcoal/20'}`}
                />
              ))}
            </div>
            <button onClick={next} aria-label="Next review" className="text-charcoal/60 transition-colors hover:text-burgundy">
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
