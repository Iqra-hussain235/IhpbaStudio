'use client';

import { motion } from 'framer-motion';
import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';
import { useSiteContent } from '@/lib/useSiteContent';
import { SECTION_DEFAULTS } from '@/data/cmsDefaults';

export default function HowItWorks() {
  const content = useSiteContent('process', SECTION_DEFAULTS.process);
  const heading = content?.heading || SECTION_DEFAULTS.process.heading;
  const steps = Array.isArray(content?.items) ? content.items : [];

  return (
    <section id="how-it-works" className="bg-burgundy py-24 text-ivory">
      <Container>
        <SectionHeading
          dark
          eyebrow={heading.eyebrow}
          title={heading.title}
          description={heading.description}
        />
        <div className="relative mt-20">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 hidden h-full w-px bg-champagne/30 md:left-1/2 md:block" />
          <div className="space-y-12">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5 }}
                className={`relative flex items-start gap-6 md:w-1/2 ${i % 2 === 0
                    ? 'md:pr-14 md:text-right'
                    : 'md:ml-auto md:pl-14'
                  }`}
              >
                {/* Node */}
                <div
                  className={`absolute top-0 hidden h-12 w-12 items-center justify-center border border-champagne bg-burgundy font-serif text-sm text-champagne md:flex ${i % 2 === 0 ? 'right-0 translate-x-1/2' : 'left-0 -translate-x-1/2'
                    }`}
                >
                  {step.number}
                </div>
                <div className="pl-20 md:pl-0">
                  <span className="font-serif text-sm text-champagne md:hidden">{step.number}</span>
                  <h3 className="font-serif text-2xl">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/70">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
