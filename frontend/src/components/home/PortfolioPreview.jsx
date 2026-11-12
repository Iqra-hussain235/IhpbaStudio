'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, MonitorSmartphone } from 'lucide-react';
import Link from 'next/link';
import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';
import { useSiteContent } from '@/lib/useSiteContent';
import { SECTION_DEFAULTS } from '@/data/cmsDefaults';

const accentStyles = {
  burgundy: 'bg-burgundy text-ivory',
  champagne: 'bg-champagne text-white',
  beige: 'bg-beige text-burgundy',
  charcoal: 'bg-charcoal text-ivory',
};

export default function PortfolioPreview() {
  const content = useSiteContent('portfolio', SECTION_DEFAULTS.portfolio);
  const heading = content?.heading || SECTION_DEFAULTS.portfolio.heading;
  const projects = Array.isArray(content?.items) ? content.items : [];
  const featured = projects.filter((p) => p.live).slice(0, 2);

  return (
    <section className="bg-ivory py-24">
      <Container>
        <SectionHeading
          eyebrow={heading.eyebrow}
          title={heading.title}
          description={heading.description}
        />
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group relative overflow-hidden border border-beige bg-paper"
            >
              {/* Device-style preview header */}
              <div className={`relative flex h-56 items-center justify-center ${accentStyles[project.accent] || accentStyles.burgundy}`}>
                <div className="absolute inset-0 pattern-damask opacity-30" />
                <div className="relative flex flex-col items-center gap-3">
                  <MonitorSmartphone className="h-10 w-10 opacity-80" />
                  <p className="font-serif text-2xl">{project.name}</p>
                  <p className="text-[10px] uppercase tracking-[0.3em] opacity-70">{project.category}</p>
                </div>
              </div>
              <div className="p-8">
                <p className="text-sm leading-relaxed text-charcoal/65">{project.description}</p>
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-burgundy transition-colors hover:text-champagne"
                >
                  {project.demoLabel} <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 border border-champagne px-8 py-3.5 text-sm font-medium uppercase tracking-[0.15em] text-burgundy transition-colors hover:bg-burgundy hover:text-ivory"
          >
            View Full Portfolio <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
