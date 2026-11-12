'use client';

import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, Check, Globe, Heart, MapPin, Share2, Users } from 'lucide-react';
import Button from '@/components/common/Button';
import Container from '@/components/common/Container';

/* ---------- phone screens ---------- */

const rise = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};
const stagger = { show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } };

function SceneInvite() {
  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className="flex h-full flex-col items-center justify-center px-6 text-center">
      <motion.div variants={rise}>
        <motion.div animate={{ scale: [1, 1.18, 1] }} transition={{ duration: 1.4, repeat: Infinity }}>
          <Heart className="h-6 w-6 text-champagne" fill="currentColor" />
        </motion.div>
      </motion.div>
      <motion.p variants={rise} className="mt-4 font-serif text-3xl text-burgundy">Alisha &amp; Anas</motion.p>
      <motion.p variants={rise} className="mt-1 text-[10px] uppercase tracking-[0.3em] text-charcoal/60">request the pleasure</motion.p>
      <motion.div variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1 } }} className="my-5 h-px w-16 bg-champagne" />
      <motion.p variants={rise} className="text-xs text-charcoal/70">Saturday · 14 March 2026</motion.p>
      <motion.p variants={rise} className="mt-1 text-xs text-charcoal/70">The Grand Palace, Lahore</motion.p>
      <motion.div variants={rise} className="mt-8 border border-champagne/70 px-6 py-2 text-[10px] uppercase tracking-[0.2em] text-burgundy">
        Open Invitation
      </motion.div>
    </motion.div>
  );
}

const EVENTS = [
  { t: '4:00 PM', n: 'Mehndi', d: 'Garden Lawn' },
  { t: '7:00 PM', n: 'Nikah', d: 'Grand Hall' },
  { t: '9:00 PM', n: 'Dinner', d: 'Rooftop Terrace' },
];

function SceneSchedule() {
  return (
    <div className="flex h-full flex-col justify-center px-7">
      <p className="mb-6 text-center font-serif text-xl text-burgundy">The Celebration</p>
      <div className="relative pl-6">
        <motion.span
          className="absolute left-[5px] top-1 w-px origin-top bg-champagne"
          style={{ height: 'calc(100% - 12px)' }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
        />
        {EVENTS.map((e, i) => (
          <motion.div
            key={e.n}
            className="relative pb-7 last:pb-0"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.4, duration: 0.5 }}
          >
            <motion.span
              className="absolute -left-6 top-1 h-[11px] w-[11px] rounded-full border border-champagne bg-paper"
              animate={{ backgroundColor: ['#FBF8F2', '#C9A45C', '#C9A45C'] }}
              transition={{ delay: 0.4 + i * 0.4, duration: 0.6 }}
            />
            <p className="text-[10px] uppercase tracking-[0.2em] text-charcoal/50">{e.t}</p>
            <p className="font-serif text-lg text-charcoal">{e.n}</p>
            <p className="flex items-center gap-1 text-xs text-charcoal/60">
              <MapPin className="h-3 w-3 text-champagne" /> {e.d}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function SceneRsvp() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1900);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="flex h-full flex-col items-center justify-center px-7 text-center">
      <p className="font-serif text-xl text-burgundy">Will you join us?</p>
      <p className="mt-1 text-xs text-charcoal/60">Dear Sana &amp; family</p>

      <div className="relative mt-8 w-full">
        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div key="btns" exit={{ opacity: 0, scale: 0.9 }} className="space-y-3">
              <motion.div
                className="bg-burgundy py-2.5 text-[11px] uppercase tracking-[0.2em] text-paper"
                animate={{ scale: [1, 1, 0.94, 1] }}
                transition={{ delay: 1.2, duration: 0.7, times: [0, 0.4, 0.7, 1] }}
              >
                Joyfully Accept
              </motion.div>
              <div className="border border-champagne/60 py-2.5 text-[11px] uppercase tracking-[0.2em] text-charcoal/60">
                Regretfully Decline
              </div>
              {/* tapping finger */}
              <motion.span
                className="absolute left-1/2 top-3 h-7 w-7 -translate-x-1/2 rounded-full border border-champagne bg-champagne/40"
                initial={{ x: 70, y: 90, opacity: 0 }}
                animate={{ x: 0, y: 6, opacity: [0, 1, 1, 0] }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
              />
            </motion.div>
          ) : (
            <motion.div key="ok" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center">
              <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-burgundy">
                <motion.span
                  className="absolute inset-0 rounded-full border border-champagne"
                  initial={{ scale: 1, opacity: 0.9 }}
                  animate={{ scale: 2.2, opacity: 0 }}
                  transition={{ duration: 1.1, repeat: Infinity }}
                />
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 12 }}>
                  <Check className="h-6 w-6 text-paper" />
                </motion.div>
              </div>
              <p className="mt-4 font-serif text-lg text-charcoal">See you there!</p>
              <p className="text-xs text-charcoal/60">Your reply was sent</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const SCENES = [SceneInvite, SceneSchedule, SceneRsvp];

/* ---------- floating chips ---------- */

function Counter({ to }) {
  const v = useMotionValue(0);
  const t = useTransform(v, (x) => Math.round(x));
  useEffect(() => {
    const c = animate(v, to, { duration: 2.5, delay: 1.4, ease: 'easeOut' });
    return () => c.stop();
  }, [v, to]);
  return <motion.span>{t}</motion.span>;
}

function Chip({ className, delay, drift = 8, children }) {
  return (
    <motion.div
      className={`absolute z-10 ${className}`}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        animate={{ y: [0, -drift, 0] }}
        transition={{ duration: 4 + drift / 4, repeat: Infinity, ease: 'easeInOut' }}
        className="flex items-center gap-2.5 border border-champagne/40 bg-paper px-3.5 py-2.5 shadow-xl"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/* ---------- phone ---------- */

function PhoneShowcase() {
  const reduce = useReducedMotion();
  const [scene, setScene] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setScene((s) => (s + 1) % SCENES.length), 4600);
    return () => clearInterval(id);
  }, [reduce]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 110, damping: 14 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 110, damping: 14 });

  const Scene = SCENES[scene];

  return (
    <div
      className="relative mx-auto h-[560px] w-[330px] sm:w-[420px]"
      style={{ perspective: 1400 }}
      onMouseMove={(e) => {
        const b = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - b.left) / b.width - 0.5);
        my.set((e.clientY - b.top) / b.height - 0.5);
      }}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
    >
      {/* rotating gold ring behind phone */}
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-champagne/50"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      />

      <motion.div
        className="absolute left-1/2 top-0 w-[250px] -translate-x-1/2 sm:w-[270px]"
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        initial={{ opacity: 0, y: 80, rotateZ: 6 }}
        animate={{ opacity: 1, y: 0, rotateZ: 0 }}
        transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative h-[540px] rounded-[2.6rem] border-[7px] border-charcoal bg-charcoal shadow-2xl"
        >
          {/* screen */}
          <div className="relative h-full overflow-hidden rounded-[2.1rem] bg-paper">
            <div className="absolute inset-0 pattern-damask" />
            <div className="absolute left-1/2 top-2 z-20 h-5 w-20 -translate-x-1/2 rounded-full bg-charcoal" />
            <div className="absolute inset-x-0 bottom-0 top-0 pt-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={scene}
                  className="h-full"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                >
                  <Scene />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* progress dots */}
            <div className="absolute inset-x-0 bottom-4 z-20 flex justify-center gap-1.5">
              {SCENES.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Show screen ${i + 1}`}
                  onClick={() => setScene(i)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${i === scene ? 'w-6 bg-burgundy' : 'w-1.5 bg-champagne/60'}`}
                />
              ))}
            </div>

            {/* glass shine */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 -left-1/2 z-30 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
              animate={{ x: ['0%', '600%'] }}
              transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 5, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      </motion.div>

      {/* floating live-stat chips */}
      <Chip className="left-0 top-16" delay={1.4} drift={9}>
        <Users className="h-4 w-4 text-burgundy" />
        <div>
          <p className="font-serif text-lg leading-none text-charcoal"><Counter to={248} /></p>
          <p className="mt-0.5 text-[10px] text-charcoal/60">guests confirmed</p>
        </div>
      </Chip>
      <Chip className="right-0 top-[45%]" delay={1.7} drift={7}>
        <Share2 className="h-4 w-4 text-burgundy" />
        <p className="text-xs text-charcoal/70">Shared on WhatsApp</p>
      </Chip>
      <Chip className="bottom-12 left-2" delay={2} drift={11}>
        <Globe className="h-4 w-4 text-burgundy" />
        <p className="text-xs text-charcoal/70">Your website is live</p>
      </Chip>
    </div>
  );
}

/* ---------- hero ---------- */

const headline = ['Every', 'Celebration', 'Deserves', 'a'];
const accent = ['Beautiful', 'Beginning.'];

function Word({ children, i, className = '' }) {
  return (
    <span className="mr-[0.25em] inline-block overflow-hidden align-bottom">
      <motion.span
        className={`inline-block ${className}`}
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-28">
      <div className="absolute inset-0 pattern-damask" />
      <motion.div
        aria-hidden
        className="absolute right-[8%] top-1/3 h-[420px] w-[420px] rounded-full bg-champagne/20 blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <Container className="relative grid items-center gap-10 lg:grid-cols-2">
        <div>
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.6em' }}
            animate={{ opacity: 1, letterSpacing: '0.3em' }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="mb-4 text-xs font-medium uppercase text-champagne"
          >
            IHPBA Studio — Digital Invitations &amp; Websites
          </motion.p>

          <h1 className="font-serif text-4xl leading-[1.15] text-charcoal sm:text-5xl lg:text-6xl">
            {headline.map((w, i) => <Word key={w} i={i}>{w}</Word>)}
            {accent.map((w, i) => (
              <Word key={w} i={headline.length + i} className="italic text-burgundy">{w}</Word>
            ))}
            <motion.span
              aria-hidden
              className="mt-3 block h-px w-40 origin-left bg-champagne"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 1.2, ease: 'easeOut' }}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-charcoal/70"
          >
            From unforgettable wedding invitations to personalized digital experiences, we bring
            your special moments to life.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button href="/portfolio">
              Explore Our Work <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/enquire" variant="outline">
              Create Your Invitation
            </Button>
          </motion.div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <PhoneShowcase />
        </div>
      </Container>
    </section>
  );
}