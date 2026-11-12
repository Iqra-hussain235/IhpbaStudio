import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';
import PortfolioCard from '@/components/portfolio/PortfolioCard';
import Button from '@/components/common/Button';
import { fetchSection } from '@/lib/content';
import { SECTION_DEFAULTS } from '@/data/cmsDefaults';

export const metadata = {
  title: 'Our Work — Invitations & Websites',
  description:
    'Explore IHPBA Studio portfolio: live digital wedding invitations, Walima invites and custom websites including the Alisha & Anas Walima and IIL Study Abroad.',
};

export default async function PortfolioPage() {
  const content = (await fetchSection('portfolio')) || SECTION_DEFAULTS.portfolio;
  const projects = Array.isArray(content.items) ? content.items : [];

  return (
    <section className="bg-ivory pt-32 pb-24">
      <Container>
        <SectionHeading
          eyebrow="Portfolio"
          title="Our Work"
          description="A selection of invitations and websites we've designed and delivered for our clients."
        />
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <PortfolioCard key={project.id} project={project} />
          ))}
        </div>
        <p className="mt-12 text-center text-sm text-charcoal/50">
          More projects are added as they are completed. Have an event in mind?{' '}
          <a href="/enquire" className="text-burgundy underline underline-offset-4 hover:text-champagne">
            Start your enquiry
          </a>
          .
        </p>
        <div className="mt-8 text-center">
          <Button href="/enquire" variant="outline">Create Your Invitation</Button>
        </div>
      </Container>
    </section>
  );
}
