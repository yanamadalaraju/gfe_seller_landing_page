import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustSection } from './components/TrustSection';
import { WhySellSection } from './components/WhySellSection';
import { SellerJourney } from './components/SellerJourney';
import { BenefitsSection } from './components/BenefitsSection';
import { PricingPlans } from './components/PricingPlans';
import { ComparisonSection } from './components/ComparisonSection';
import { CategoriesSection } from './components/CategoriesSection';
import { StatisticsSection } from './components/StatisticsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FAQSection } from './components/FAQSection';
import { CTASection } from './components/CTASection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroSection />
        <TrustSection />
        <WhySellSection />
        <SellerJourney />
        <BenefitsSection />
        {/* <PricingPlans /> */}
        <ComparisonSection />
        <CategoriesSection />
        <StatisticsSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
