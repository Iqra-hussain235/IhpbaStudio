'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';
import { useSiteContent } from '@/lib/useSiteContent';
import { SECTION_DEFAULTS } from '@/data/cmsDefaults';

function FaqItem({ faq, isOpen, onToggle }) {
  return (
    <div className="border-b border-beige">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
        aria-expanded={isOpen}
      >
        <span className="font-serif text-lg text-charcoal">{faq.question}</span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex h-8 w-8 shrink-0 items-center justify-center border border-champagne/50 text-champagne"
        >
          <Plus className="h-4 w-4" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pb-6 pr-12 text-sm leading-relaxed text-charcoal/65">{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ({ limit }) {
  const content = useSiteContent('faqs', SECTION_DEFAULTS.faqs);
  const heading = content?.heading || SECTION_DEFAULTS.faqs.heading;
  const all = Array.isArray(content?.items) ? content.items : [];
  const [openIndex, setOpenIndex] = useState(0);
  const items = limit ? all.slice(0, limit) : all;

  return (
    <section className="bg-paper py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow={heading.eyebrow}
              title={heading.title}
              description={heading.description}
            />
          </div>
          <div>
            {items.map((faq, i) => (
              <FaqItem
                key={faq.question}
                faq={faq}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
