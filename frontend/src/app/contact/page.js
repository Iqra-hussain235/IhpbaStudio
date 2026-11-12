import { Instagram, Mail, MessageCircle, MapPin, Phone } from 'lucide-react';
import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';
import EnquiryForm from '@/components/forms/EnquiryForm';
import FAQ from '@/components/home/FAQ';
import {
  WHATSAPP_NUMBER, STUDIO_EMAIL, STUDIO_PHONE, INSTAGRAM_URL, INSTAGRAM_HANDLE,
} from '@/lib/contact';

export const metadata = {
  title: 'Contact & Enquiry',
  description:
    'Contact IHPBA Studio for custom digital wedding invitations, Walima invites and event websites. Submit your event details and get a quote.',
};

const channels = [
  {
    icon: Mail,
    label: 'Email',
    value: STUDIO_EMAIL,
    href: `mailto:${STUDIO_EMAIL}`,
  },
  {
    icon: Phone,
    label: 'Phone / WhatsApp',
    value: STUDIO_PHONE,
    href: `tel:${STUDIO_PHONE.replace(/\s/g, '')}`,
  },
  {
    icon: Instagram,
    label: 'Instagram',
    value: INSTAGRAM_HANDLE,
    href: INSTAGRAM_URL,
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat with us',
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-ivory pt-32 pb-16">
        <Container>
          <SectionHeading
            eyebrow="Get in Touch"
            title="Let's Create Something Beautiful"
            description="Tell us about your celebration and we'll bring it to life. Reach us directly or fill out the enquiry form below."
          />
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {channels.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-3 border border-beige bg-paper px-6 py-4 transition-colors hover:border-champagne"
              >
                <Icon className="h-5 w-5 text-burgundy" />
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-charcoal/50">{label}</span>
                  <span className="block text-sm font-medium text-charcoal">{value}</span>
                </span>
              </a>
            ))}
            <div className="flex items-center gap-3 border border-beige bg-paper px-6 py-4">
              <MapPin className="h-5 w-5 text-burgundy" />
              <span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-charcoal/50">Based In</span>
                <span className="block text-sm font-medium text-charcoal"> Worldwide</span>
              </span>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-20">
        <Container>
          <div className="mx-auto max-w-3xl border border-beige bg-ivory p-6 sm:p-10">
            <h2 className="font-serif text-2xl text-burgundy">Send Us Your Event Details</h2>
            <p className="mt-2 text-sm text-charcoal/60">
              Fields marked <span className="text-burgundy">*</span> are required.
            </p>
            <div className="mt-8">
              <EnquiryForm />
            </div>
          </div>
        </Container>
      </section>

      <FAQ limit={4} />
    </>
  );
}
