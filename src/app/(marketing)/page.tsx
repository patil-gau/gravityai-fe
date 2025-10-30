import Hero from '@/components/hero';
import HowItWorks from '@/components/how-it-works';
import FeaturesGrid from '@/components/features-grid';
import UseCases from '@/components/use-cases';
import Pricing from '@/components/pricing';
import FAQ from '@/components/faq';
import Footer from '@/components/footer';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <HowItWorks />
      <FeaturesGrid />
      <UseCases />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  );
}
