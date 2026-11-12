import { Playfair_Display, Jost } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/common/WhatsAppButton';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700'],
});

const jost = Jost({
  subsets: ['latin'],
  variable: '--font-jost',
  weight: ['300', '400', '500', '600'],
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'IHPBA Studio | Digital Wedding Invitations & Custom Websites',
    template: '%s | IHPBA Studio',
  },
  description:
    'IHPBA Studio creates premium digital wedding invitations, Walima invitations, 3D animated cards and personalized event websites. Every celebration deserves a beautiful beginning.',
  keywords: [
    'Digital Wedding Invitations',
    'Customized Wedding Cards',
    '3D Wedding Invitations',
    'Walima Invitation Website',
    'Engagement Digital Invitation',
    'Birthday Digital Invitations',
    'Custom Event Websites',
    'IHPBA Studio',
  ],
  openGraph: {
    title: 'IHPBA Studio | Digital Wedding Invitations & Custom Websites',
    description:
      'Premium digital wedding invitations, Walima invites and personalized event websites crafted with elegance.',
    url: '/',
    siteName: 'IHPBA Studio',
    images: [{ url: '/images/og-cover.jpg', width: 1200, height: 630, alt: 'IHPBA Studio' }],
    locale: 'en_US',
    type: 'website',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${jost.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
