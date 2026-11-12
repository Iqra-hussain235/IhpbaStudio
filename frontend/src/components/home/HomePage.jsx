import Hero from '@/components/home/Hero';
import OccasionCards from '@/components/home/OccasionCards';
import Services from '@/components/home/Services';
import PortfolioPreview from '@/components/home/PortfolioPreview';
import HowItWorks from '@/components/home/HowItWorks';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import Testimonials from '@/components/home/Testimonials';
import FAQ from '@/components/home/FAQ';
import CTASection from '@/components/home/CTASection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <OccasionCards />
      <Services />
      <PortfolioPreview />
      <HowItWorks />
      <WhyChooseUs />
      <Testimonials />
      <FAQ limit={5} />
      <CTASection />
    </>
  );
}
