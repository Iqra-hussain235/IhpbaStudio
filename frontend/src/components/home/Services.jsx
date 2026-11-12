'use client';

import { motion } from 'framer-motion';
import {
  Heart, Sparkles, Gem, Crown, Cake, Infinity as InfinityIcon,
  PartyPopper, Box, Globe, Briefcase, ArrowRight, Check,
} from 'lucide-react';
import Link from 'next/link';
import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';
import { useSiteContent } from '@/lib/useSiteContent';
import { SECTION_DEFAULTS } from '@/data/cmsDefaults';

const iconMap = {
  Heart, Sparkles, Gem, Crown, Cake, Infinity: InfinityIcon,
  PartyPopper, Box, Globe, Briefcase,
};

export default function Services() {
  const content = useSiteContent('services', SECTION_DEFAULTS.services);
  const heading = content?.heading || SECTION_DEFAULTS.services.heading;
  const items = Array.isArray(content?.items) ? content.items : [];

  return (
    <section id="services" className="bg-paper py-24">
      <Container>
        <SectionHeading
          eyebrow={heading.eyebrow}
          title={heading.title}
          description={heading.description}
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((service, i) => {
            const Icon = iconMap[service.icon] || Heart;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                id={service.id}
                className="group flex flex-col border border-beige bg-ivory p-8 transition-all duration-300 hover:border-champagne/60 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center border border-champagne/50 text-burgundy transition-colors group-hover:bg-burgundy group-hover:text-ivory">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-serif text-xl text-charcoal">{service.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/65">
                  {service.description}
                </p>
                <ul className="mt-4 space-y-1.5">
                  {(service.features || []).map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-charcoal/60">
                      <Check className="h-3.5 w-3.5 text-champagne" /> {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/enquire?service=${service.id}`}
                  className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-burgundy transition-colors hover:text-champagne"
                >
                  Enquire Now <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
