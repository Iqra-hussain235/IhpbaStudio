import { Suspense } from 'react';
import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';
import EnquiryForm from '@/components/forms/EnquiryForm';
import EnquiryFormLoader from '@/components/forms/EnquiryFormLoader';
import EnquiryFormWithParams from '@/app/enquire/EnquiryFormWithParams';

export const metadata = {
  title: 'Get a Quote — Enquire Now',
  description:
    'Tell IHPBA Studio about your event and receive a personalized quote for your digital invitation or event website.',
};

export default function EnquirePage() {
  return (
    <section className="bg-ivory pt-32 pb-24">
      <Container>
        <SectionHeading
          eyebrow="Start Your Project"
          title="Tell Us About Your Celebration"
          description="Fill in your event details and design preferences — we'll get back to you with next steps and a quote."
        />
        <div className="mx-auto mt-14 max-w-3xl border border-beige bg-paper p-6 sm:p-10">
          <Suspense fallback={<EnquiryFormLoader />}>
            <EnquiryFormWithParams />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
