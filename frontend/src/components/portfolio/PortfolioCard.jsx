'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, MonitorSmartphone } from 'lucide-react';
import { cn } from '@/lib/utils';

const accentStyles = {
  burgundy: 'bg-burgundy text-ivory',
  champagne: 'bg-champagne text-white',
  beige: 'bg-beige text-burgundy',
  charcoal: 'bg-charcoal text-ivory',
};

export default function PortfolioCard({ project }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className="group overflow-hidden border border-beige bg-paper"
    >
      <div className={cn('relative flex h-52 items-center justify-center', accentStyles[project.accent])}>
        <div className="absolute inset-0 pattern-damask opacity-30" />
        <div className="relative flex flex-col items-center gap-2 text-center">
          <MonitorSmartphone className="h-8 w-8 opacity-80" />
          <p className="font-serif text-xl">{project.name}</p>
          <p className="text-[10px] uppercase tracking-[0.3em] opacity-70">{project.category}</p>
        </div>
      </div>
      <div className="p-7">
        <p className="text-sm leading-relaxed text-charcoal/65">{project.description}</p>
        <div className="mt-5 flex items-center justify-between">
          <span
            className={cn(
              'text-[10px] font-medium uppercase tracking-[0.2em]',
              project.live ? 'text-champagne' : 'text-charcoal/40'
            )}
          >
            {project.live ? 'Live Project' : 'Concept'}
          </span>
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-champagne/60 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.15em] text-burgundy transition-colors hover:bg-burgundy hover:text-ivory"
            >
              {project.demoLabel} <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="border border-charcoal/20 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.15em] text-charcoal/40">
              {project.demoLabel}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
