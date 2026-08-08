import React, { useState } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { HeroSlider } from '../components/hero/HeroSlider';
import { ImpactSection } from '../components/impact/ImpactSection';
import { AboutSection } from '../components/about/AboutSection';
import { ServicesSection } from '../components/services/ServicesSection';
import { MissionVision } from '../components/mission/MissionVision';
import { WhyChooseUs } from '../components/mission/WhyChooseUs';
import { EventsSection } from '../components/events/EventsSection';
import { CertificatesSection } from '../components/certificates/CertificatesSection';
import { TeamSection } from '../components/team/TeamSection';
import { DonationCTA } from '../components/donation/DonationCTA';
import { Testimonials } from '../components/testimonials/Testimonials';
import { Partners } from '../components/partners/Partners';
import { FAQ } from '../components/faq/FAQ';
import { ContactCTA } from '../components/contact/ContactCTA';
import { Footer } from '../components/layout/Footer';
import { SearchModal } from '../components/common/SearchModal';

export const Home: React.FC = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const scrollToDonation = () => {
    const el = document.getElementById('donation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans selection:bg-primary selection:text-white">
      {/* Sticky Glass Navbar */}
      <Navbar
        onDonateClick={scrollToDonation}
        onSearchClick={() => setIsSearchOpen(true)}
      />

      {/* Main Sections */}
      <main>
        {/* 1. Hero Slider */}
        <HeroSlider onDonateClick={scrollToDonation} />

        {/* 2. Impact Metrics */}
        <ImpactSection />

        {/* 3. About Foundation */}
        <AboutSection />

        {/* 4. Core Services / Programs */}
        <ServicesSection />

        {/* 5. Mission & Vision */}
        <MissionVision />

        {/* 6. Why Choose Us / Trust Pillars */}
        <WhyChooseUs />

        {/* 7. Ground Events & Campaigns */}
        <EventsSection />

        {/* 8. Certificates & Legal Recognition */}
        <CertificatesSection />

        {/* 9. Our Leadership & Team */}
        <TeamSection />

        {/* 10. Modern Two-Column Donation Section */}
        <DonationCTA id="donation" />

        {/* 11. Voices of Change / Testimonials */}
        <Testimonials />

        {/* 12. CSR Partners */}
        <Partners />

        {/* 13. FAQs */}
        <FAQ />

        {/* 14. Contact Form */}
        <ContactCTA />
      </main>

      {/* Footer */}
      <Footer />

      {/* Fullscreen Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </div>
  );
};

export default Home;
