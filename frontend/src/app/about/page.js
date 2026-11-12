import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';
import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';
import CTASection from '@/components/home/CTASection';
import { fetchSection } from '@/lib/content';
import { getIcon } from '@/lib/icons';
import { SECTION_DEFAULTS } from '@/data/cmsDefaults';

export const metadata = {
  title: 'About IHPBA Studio',
  description:
    'IHPBA Studio is a premium digital invitation and creative web studio crafting elegant, personalized invitations and websites for celebrations.',
};

// Decorative invitation card (purely visual)
function MiniCard({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`hidden lg:block absolute h-56 w-40 rounded-sm border border-champagne/60 bg-white/70 p-4 shadow-xl shadow-burgundy/10 backdrop-blur ${className}`}
    >
      <div className="flex h-full flex-col items-center justify-between border border-champagne/40 p-3">
        <span className="font-serif text-xl text-burgundy">IH</span>
        <div className="w-full space-y-2">
          <div className="mx-auto h-px w-10 bg-champagne" />
          <div className="mx-auto h-1.5 w-16 rounded-full bg-charcoal/10" />
          <div className="mx-auto h-1.5 w-12 rounded-full bg-charcoal/10" />
        </div>
        <span className="h-6 w-6 rounded-full border border-burgundy/40" />
      </div>
    </div>
  );
}

export default async function AboutPage() {
  const c = (await fetchSection('about')) || SECTION_DEFAULTS.about;
  const values = Array.isArray(c.values) ? c.values : [];
  const paragraphs = Array.isArray(c.paragraphs) ? c.paragraphs : [];

  return (
    <>
      <section className="relative overflow-hidden bg-ivory pt-32 pb-20">
        {/* soft glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-24 h-96 w-96 -translate-x-1/2 rounded-full bg-champagne/30 blur-3xl"
        />
        <MiniCard className="drift-a left-[6%] top-36" />
        <MiniCard className="drift-b right-[6%] top-48" />

        <Container>
          <div className="hero-rise relative" style={{ animationDelay: '0.1s' }}>
            <SectionHeading
              eyebrow={c.eyebrow}
              title={c.title}
              description={c.description}
            />
          </div>

          <div className="draw-line mx-auto mt-10 h-px w-40 bg-gradient-to-r from-transparent via-champagne to-transparent" />

          <div className="relative mx-auto mt-10 max-w-2xl space-y-6 text-center leading-relaxed text-charcoal/70">
            {paragraphs.map((p, i) => (
              <p
                key={i}
                className="hero-rise"
                style={{ animationDelay: `${0.7 + i * 0.18}s` }}
              >
                {p}
              </p>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-24">
        <Container>
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon, title, text }, i) => {
              const Icon = getIcon(icon);
              return (
                <Reveal key={title} delay={i * 120} className="group text-center">
                  <div className="value-line mb-8 h-0.5 bg-champagne/60" />
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-champagne/60 bg-ivory transition-all duration-500 group-hover:-translate-y-1 group-hover:border-burgundy group-hover:bg-burgundy">
                    <Icon className="h-6 w-6 text-burgundy transition-colors duration-500 group-hover:text-ivory" />
                  </div>
                  <h3 className="mt-5 font-serif text-lg text-charcoal">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/60">{text}</p>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={200} className="mt-16 text-center">
            <Button href="/portfolio">See Our Work</Button>
          </Reveal>
        </Container>
      </section>

      <CTASection />
    </>
  );
}