import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';
import CTASection from '@/components/home/CTASection';
import { fetchSection } from '@/lib/content';
import { getIcon } from '@/lib/icons';
import { SECTION_DEFAULTS } from '@/data/cmsDefaults';

export const metadata = {
  title: 'Services — Digital Invitations & Websites',
  description:
    'Digital wedding invitations, Walima invites, engagement cards, 3D animated invitations, event websites and business websites by IHPBA Studio.',
};

export default async function ServicesPage() {
  const content = (await fetchSection('services')) || SECTION_DEFAULTS.services;
  const heading = content.heading || SECTION_DEFAULTS.services.heading;
  const services = Array.isArray(content.items) ? content.items : [];

  return (
    <>
      <section className="bg-ivory pt-32 pb-10">
        <Container>
          <SectionHeading
            eyebrow={heading.eyebrow || 'Our Services'}
            title={heading.title}
            description={heading.description}
          />
        </Container>
      </section>
      <section className="bg-paper pb-24">
        <Container>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = getIcon(service.icon);
              return (
                <div
                  key={service.id}
                  id={service.id}
                  className="group flex scroll-mt-28 flex-col border border-beige bg-ivory p-8 transition-all duration-300 hover:border-champagne/60 hover:shadow-lg"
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
                </div>
              );
            })}
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
