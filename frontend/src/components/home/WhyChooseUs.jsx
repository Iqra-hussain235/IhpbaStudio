'use client';

import { motion } from 'framer-motion';
import {
  Palette, Sparkles, Smartphone, Share2, Layers, Headset,
} from 'lucide-react';
import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';
import { useSiteContent } from '@/lib/useSiteContent';
import { getIcon } from '@/lib/icons';
import { SECTION_DEFAULTS } from '@/data/cmsDefaults';

const fallbackIcons = [Palette, Sparkles, Smartphone, Share2, Layers, Headset];

export default function WhyChooseUs() {
  const content = useSiteContent('why-choose-us', SECTION_DEFAULTS['why-choose-us']);
  const heading = content?.heading || SECTION_DEFAULTS['why-choose-us'].heading;
  const items = Array.isArray(content?.items) ? content.items : [];

  return (
    <section className="bg-paper py-24">
      <Container>
        <SectionHeading
          eyebrow={heading.eyebrow}
          title={heading.title}
          description={heading.description}
        />
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => {
            const Icon = item.icon ? getIcon(item.icon) : fallbackIcons[i % fallbackIcons.length];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
                className="border-l-2 border-champagne/50 pl-6"
              >
                <Icon className="h-6 w-6 text-burgundy" />
                <h3 className="mt-4 font-serif text-lg text-charcoal">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/65">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
