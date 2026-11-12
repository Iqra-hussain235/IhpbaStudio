'use client';

import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight, ChevronLeft, ChevronRight,
} from 'lucide-react';
import Link from 'next/link';
import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';
import { useSiteContent } from '@/lib/useSiteContent';
import { getIcon } from '@/lib/icons';
import { SECTION_DEFAULTS } from '@/data/cmsDefaults';

const DURATION = 5;

// each icon gets its own little personality
const iconMotion = {
  website: { rotate: [0, -10, 10, 0] },
  'wedding-card': { scale: [1, 1.22, 1] },
  'party-card': { rotate: [0, -18, 18, 0], y: [0, -3, 0] },
  engagement: { scale: [1, 1.12, 1], rotate: [0, 12, -12, 0] },
  birthday: { y: [0, -5, 0] },
  baraat: { y: [0, -3, 0], rotate: [0, -6, 6, 0] },
  reception: { scale: [1, 1.25, 1], rotate: [0, 25, 0] },
  farewell: { rotate: [-12, 12, -12] },
};

// fixed positions keep server/client markup identical
const DUST = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 37 + 7) % 100}%`,
  size: 2 + (i % 3) * 1.5,
  d: 9 + (i % 5) * 2,
  delay: (i % 7) * 1.1,
}));

function Corner({ pos }) {
  const map = {
    tl: 'left-2.5 top-2.5 border-l border-t',
    tr: 'right-2.5 top-2.5 border-r border-t',
    bl: 'bottom-2.5 left-2.5 border-b border-l',
    br: 'bottom-2.5 right-2.5 border-b border-r',
  };
  return <span className={`absolute h-4 w-4 border-champagne ${map[pos]}`} />;
}

function OccasionCard({ item, offset }) {
  const Icon = item.icon;
  const isCenter = offset === 0;
  const abs = Math.abs(offset);

  // 3D tilt follows the cursor on the centre card
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 140, damping: 16 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-11, 11]), { stiffness: 140, damping: 16 });

  const onMove = (e) => {
    if (!isCenter) return;
    const b = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - b.left) / b.width - 0.5);
    my.set((e.clientY - b.top) / b.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{
        zIndex: 30 - abs * 10,
        pointerEvents: abs <= 1 ? 'auto' : 'none',
        perspective: 900,
      }}
    >
      <motion.div
        animate={{
          x: `${offset * 118}%`,
          y: abs * 16,
          scale: isCenter ? 1 : abs === 1 ? 0.82 : 0.66,
          opacity: isCenter ? 1 : abs === 1 ? 0.4 : 0,
          rotateY: isCenter ? 0 : offset > 0 ? -22 : 22,
          filter: `blur(${isCenter ? 0 : abs === 1 ? 1.5 : 4}px)`,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 26 }}
        className="w-[240px] sm:w-[280px]"
      >
        <motion.div
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        >
          <Link
            href={item.href}
            aria-label={`Enquire about ${item.title}`}
            tabIndex={isCenter ? 0 : -1}
            className={`group relative block overflow-hidden p-[1.5px] transition-shadow duration-500 ${isCenter
              ? 'shadow-[0_30px_70px_-20px_rgba(201,164,92,0.55)] hover:shadow-[0_35px_90px_-15px_rgba(201,164,92,0.75)]'
              : 'border border-beige shadow-lg'
              }`}
          >
            {/* travelling gold light around the border */}
            {isCenter && (
              <motion.span
                aria-hidden
                className="absolute left-1/2 top-1/2 h-[220%] w-[220%] text-champagne"
                style={{
                  x: '-50%',
                  y: '-50%',
                  background: 'conic-gradient(from 0deg, transparent 0 55%, currentColor 80%, transparent 100%)',
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              />
            )}

            <div className="relative overflow-hidden bg-ivory px-6 pb-7 pt-9 text-center">
              <div className="absolute inset-0 pattern-damask opacity-60" />
              <span className="pointer-events-none absolute inset-2 border border-champagne/30" />
              <Corner pos="tl" /><Corner pos="tr" /><Corner pos="bl" /><Corner pos="br" />

              {/* oversized watermark icon */}
              <Icon
                aria-hidden
                className="pointer-events-none absolute -bottom-8 -right-8 h-40 w-40 -rotate-12 text-champagne/10 transition-transform duration-700 group-hover:rotate-0 group-hover:scale-110"
                strokeWidth={1}
              />

              {/* twinkling diamonds */}
              <motion.span
                animate={{ y: [0, -8, 0], opacity: [0.4, 1, 0.4], rotate: [45, 135, 45] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-6 top-9 h-1.5 w-1.5 bg-champagne"
              />
              <motion.span
                animate={{ y: [0, 8, 0], opacity: [0.3, 0.9, 0.3], rotate: [45, -45, 45] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                className="absolute bottom-9 left-8 h-1.5 w-1.5 bg-champagne"
              />

              <div className="relative">
                {/* icon with halo */}
                <div className="relative mx-auto h-16 w-16">
                  {isCenter && (
                    <>
                      <motion.span
                        className="absolute inset-0 rounded-full border border-champagne"
                        animate={{ scale: [1, 1.7], opacity: [0.7, 0] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                      />
                      <motion.span
                        className="absolute inset-0 rounded-full border border-champagne"
                        animate={{ scale: [1, 1.7], opacity: [0.7, 0] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut', delay: 1.1 }}
                      />
                    </>
                  )}
                  <div className="relative flex h-full w-full items-center justify-center rounded-full border border-champagne/60 bg-gradient-to-b from-paper to-beige shadow-inner">
                    <motion.div
                      animate={isCenter ? iconMotion[item.id] : {}}
                      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <Icon className="h-7 w-7 text-burgundy" />
                    </motion.div>
                  </div>
                </div>

                <div className="mx-auto mt-5 flex items-center justify-center gap-2">
                  <motion.span
                    className="h-px w-8 origin-right bg-champagne/70"
                    animate={{ scaleX: isCenter ? 1 : 0.4 }}
                  />
                  <span className="h-1.5 w-1.5 rotate-45 bg-champagne" />
                  <motion.span
                    className="h-px w-8 origin-left bg-champagne/70"
                    animate={{ scaleX: isCenter ? 1 : 0.4 }}
                  />
                </div>

                <h3 className="mt-4 font-serif text-xl leading-snug text-charcoal sm:text-2xl">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-charcoal/60">{item.subtitle}</p>

                <span className="relative mt-6 inline-flex items-center gap-2 overflow-hidden border border-champagne/60 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-burgundy transition-colors duration-300 group-hover:bg-burgundy group-hover:text-ivory">
                  Enquire Now
                  <motion.span
                    animate={isCenter ? { x: [0, 4, 0] } : {}}
                    transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <ArrowRight className="h-3 w-3" />
                  </motion.span>
                </span>
              </div>

              {/* shimmer sweep */}
              {isCenter && (
                <motion.span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-champagne/30 to-transparent"
                  animate={{ x: ['0%', '600%'] }}
                  transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
                />
              )}
            </div>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function OccasionCards() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const dragged = useRef(false);
  const cmsItems = useSiteContent('occasions', SECTION_DEFAULTS.occasions);
  const occasions = (Array.isArray(cmsItems) ? cmsItems : []).map((item) => ({
    ...item,
    icon: getIcon(item.icon),
  }));
  const n = occasions.length || 1;

  useEffect(() => {
    if (paused || reduce) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % n), DURATION * 1000);
    return () => clearInterval(timer);
  }, [paused, reduce, n]);

  const go = (dir) => setActive((i) => (i + dir + n) % n);

  const visible = [-2, -1, 0, 1, 2].map((offset) => {
    const index = (active + offset + n) % n;
    return { item: occasions[index], offset, key: index };
  });

  if (!occasions.length) return null;

  return (
    <section className="relative overflow-hidden bg-burgundy py-24 text-ivory">
      <div className="absolute inset-0 pattern-damask opacity-20" />

      {/* drifting gold dust */}
      {DUST.map((p, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="absolute bottom-0 rounded-full bg-champagne"
          style={{ left: p.left, width: p.size, height: p.size }}
          animate={{ y: [0, -620], opacity: [0, 0.7, 0] }}
          transition={{ duration: p.d, delay: p.delay, repeat: Infinity, ease: 'easeOut' }}
        />
      ))}

      <Container className="relative">
        <SectionHeading
          dark
          eyebrow="Pick Your Occasion"
          title="What Are You Celebrating?"
          description="Choose your moment below — each card opens our enquiry form, pre-filled for you."
        />

        {/* Stage */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Occasions"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') go(-1);
            if (e.key === 'ArrowRight') go(1);
          }}
          className="relative mx-auto mt-16 h-[380px] max-w-4xl outline-none focus-visible:ring-1 focus-visible:ring-champagne/60 sm:h-[420px]"
          style={{ perspective: 1200 }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* spotlight behind the centre card */}
          <motion.div
            aria-hidden
            key={`glow-${active}`}
            className="absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-champagne/25 blur-3xl"
            initial={{ scale: 0.7, opacity: 0.2 }}
            animate={{ scale: [0.9, 1.1, 0.95], opacity: [0.3, 0.55, 0.4] }}
            transition={{ duration: 3, ease: 'easeOut' }}
          />

          {/* slow rotating ornament ring */}
          <motion.div
            aria-hidden
            className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-champagne/30 sm:h-[480px] sm:w-[480px]"
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            aria-hidden
            className="absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-champagne/20 sm:h-[380px] sm:w-[380px]"
            animate={{ rotate: -360 }}
            transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
          />

          {/* giant ghost word that changes with the card */}
          <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.span
                key={active}
                className="select-none whitespace-nowrap font-serif text-[22vw] italic leading-none text-ivory/[0.06] sm:text-[150px]"
                initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -40, filter: 'blur(12px)' }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                {occasions[active % n]?.ghost}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* swipeable cards */}
          <motion.div
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            dragSnapToOrigin
            onDragStart={() => { dragged.current = true; }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              if (info.offset.x > 60) go(-1);
              setTimeout(() => { dragged.current = false; }, 60);
            }}
            onClickCapture={(e) => {
              if (dragged.current) { e.preventDefault(); e.stopPropagation(); }
            }}
          >
            {visible.map(({ item, offset, key }) => (
              <OccasionCard key={key} item={item} offset={offset} />
            ))}
          </motion.div>

          {/* floor shadow */}
          <motion.div
            aria-hidden
            className="absolute bottom-3 left-1/2 h-5 w-56 -translate-x-1/2 rounded-full bg-black/40 blur-xl"
            animate={{ scaleX: [1, 0.85, 1], opacity: [0.5, 0.3, 0.5] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* arrows */}
          <button
            onClick={() => go(-1)}
            aria-label="Previous occasion"
            className="absolute left-2 top-1/2 z-40 hidden -translate-y-1/2 border border-ivory/30 bg-burgundy/60 p-2.5 text-ivory/80 backdrop-blur transition-all hover:-translate-x-0.5 hover:border-champagne hover:text-champagne sm:block"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Next occasion"
            className="absolute right-2 top-1/2 z-40 hidden -translate-y-1/2 border border-ivory/30 bg-burgundy/60 p-2.5 text-ivory/80 backdrop-blur transition-all hover:translate-x-0.5 hover:border-champagne hover:text-champagne sm:block"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Progress: each dot fills while it is the active slide */}
        <div className="mx-auto mt-10 flex max-w-4xl items-center gap-4">
          <button onClick={() => go(-1)} aria-label="Previous" className="text-ivory/50 transition-colors hover:text-champagne sm:hidden">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex flex-1 items-center gap-2">
            {occasions.map((o, i) => (
              <button
                key={o.id}
                onClick={() => setActive(i)}
                aria-label={`Go to ${o.title}`}
                className={`relative h-1.5 overflow-hidden bg-ivory/25 transition-all duration-500 hover:bg-ivory/50 ${i === active ? 'w-12' : 'w-1.5'}`}
              >
                {i === active && (
                  <motion.span
                    key={`${active}-${paused}`}
                    className="absolute inset-y-0 left-0 bg-champagne"
                    initial={{ width: paused || reduce ? '100%' : '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: paused || reduce ? 0 : DURATION, ease: 'linear' }}
                  />
                )}
              </button>
            ))}
          </div>
          <p className="font-serif text-sm tabular-nums text-ivory/60">
            {String(active + 1).padStart(2, '0')} <span className="text-champagne">/</span> {String(n).padStart(2, '0')}
          </p>
          <button onClick={() => go(1)} aria-label="Next" className="text-ivory/50 transition-colors hover:text-champagne sm:hidden">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </Container>
    </section>
  );
}