import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';
import { STUDIO_EMAIL, STUDIO_PHONE } from '@/lib/contact';

export const metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and Conditions for IHPBA Studio services — digital invitations and custom websites.',
};

export default function TermsPage() {
  return (
    <section className="bg-ivory pt-32 pb-24">
      <Container>
        <SectionHeading eyebrow="Legal" title="Terms & Conditions" />
        <div className="mx-auto mt-12 max-w-3xl space-y-8 text-sm leading-relaxed text-charcoal/70">
          <div>
            <h2 className="font-serif text-xl text-burgundy">1. Services</h2>
            <p className="mt-3">
              IHPBA Studio provides digital invitations, animated cards and custom websites. All
              work is customized per project and subject to the agreed scope and quotation.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl text-burgundy">2. Quotations & Payment</h2>
            <p className="mt-3">
              Pricing is confirmed after reviewing your requirements. Work begins upon confirmation
              of scope and agreed advance payment where applicable.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl text-burgundy">3. Revisions</h2>
            <p className="mt-3">
              A reasonable number of revision rounds is included in each project. Additional changes
              beyond the agreed scope may incur extra charges.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl text-burgundy">4. Timelines</h2>
            <p className="mt-3">
              Delivery timelines are estimates and depend on project complexity, timely feedback
              and provision of required content. We will keep you updated on progress.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl text-burgundy">5. Content & Rights</h2>
            <p className="mt-3">
              Clients retain rights to content they provide. Completed designs are delivered for the
              client's use; resale or redistribution of our designs is not permitted.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl text-burgundy">6. Contact</h2>
            <p className="mt-3">
              For questions about these terms, contact us at{' '}
              <a href={`mailto:${STUDIO_EMAIL}`} className="text-burgundy underline">
                {STUDIO_EMAIL}
              </a>{' '}
              or{' '}
              <a href={`tel:${STUDIO_PHONE.replace(/\s/g, '')}`} className="text-burgundy underline">
                {STUDIO_PHONE}
              </a>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
