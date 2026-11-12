import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';
import { STUDIO_EMAIL } from '@/lib/contact';

export const metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for IHPBA Studio — how we collect, use and protect your information.',
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-ivory pt-32 pb-24">
      <Container>
        <SectionHeading eyebrow="Legal" title="Privacy Policy" />
        <div className="mx-auto mt-12 max-w-3xl space-y-8 text-sm leading-relaxed text-charcoal/70">
          <div>
            <h2 className="font-serif text-xl text-burgundy">1. Information We Collect</h2>
            <p className="mt-3">
              When you submit an enquiry, we collect the details you provide — such as your name,
              email, WhatsApp number, event information and design preferences — along with any
              files you choose to upload.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl text-burgundy">2. How We Use Your Information</h2>
            <p className="mt-3">
              Your information is used solely to respond to your enquiry, prepare quotes, deliver
              your project and provide customer support. We do not sell or share your data with
              third parties for marketing purposes.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl text-burgundy">3. Data Storage & Security</h2>
            <p className="mt-3">
              Enquiry data is stored securely and access is limited to the studio team. Uploaded
              files are used only for your project and handled with care.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl text-burgundy">4. Your Rights</h2>
            <p className="mt-3">
              You may request access to, correction of, or deletion of your personal information at
              any time by contacting us.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl text-burgundy">5. Contact</h2>
            <p className="mt-3">
              Questions about this policy? Reach us at{' '}
              <a href={`mailto:${STUDIO_EMAIL}`} className="text-burgundy underline">
                {STUDIO_EMAIL}
              </a>{' '}
              or the{' '}
              <a href="/contact" className="text-burgundy underline">
                contact page
              </a>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
