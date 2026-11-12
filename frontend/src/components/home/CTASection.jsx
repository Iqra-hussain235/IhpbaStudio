import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import { fetchSection } from '@/lib/content';
import { SECTION_DEFAULTS } from '@/data/cmsDefaults';

export default async function CTASection() {
  const c = (await fetchSection('cta')) || SECTION_DEFAULTS.cta;

  return (
    <section className="bg-ivory py-20">
      <Container>
        <div className="relative overflow-hidden bg-burgundy px-8 py-16 text-center sm:px-16">
          <div className="absolute inset-0 pattern-damask opacity-20" />
          <div className="relative">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-champagne">
              {c.eyebrow}
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl font-serif text-3xl leading-tight text-ivory sm:text-4xl">
              {c.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-ivory/70">
              {c.description}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href={c.primaryHref || '/enquire'} variant="gold">
                {c.primaryLabel}
              </Button>
              <Button
                href={c.secondaryHref || 'https://www.instagram.com/ihpba_studio'}
                external
                variant="outline"
                className="border-ivory/40 text-ivory hover:bg-ivory hover:text-burgundy"
              >
                {c.secondaryLabel}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
