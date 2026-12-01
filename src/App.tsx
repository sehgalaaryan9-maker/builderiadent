import { useState } from 'react';
import { MotionConfig, useReducedMotion } from 'framer-motion';
import { ScrollProgressBar } from './components/MotionPrimitives';
import {
  BackToTopButton,
  FloatingWhatsAppButton,
  MobileActionBar,
} from './components/ScrollControls';
import { Navbar } from './sections/Navbar';
import { HeroSection } from './sections/HeroSection';
import { TrustIntroSection } from './sections/TrustIntroSection';
import { ServicesSection } from './sections/ServicesSection';
import { AboutSection } from './sections/AboutSection';
import { WhyChooseUsSection } from './sections/WhyChooseUsSection';
import { GallerySection } from './sections/GallerySection';
import { DentistSection } from './sections/DentistSection';
import { PatientExperienceSection } from './sections/PatientExperienceSection';
import { FaqSection } from './sections/FaqSection';
import { AppointmentSection } from './sections/AppointmentSection';
import { ContactFooter } from './sections/ContactFooter';

export function App() {
  const [selectedService, setSelectedService] = useState<string>('Preventive Dentistry');
  const [mobileBarVisible, setMobileBarVisible] = useState<boolean>(false);
  const shouldReduceMotion = useReducedMotion();

  const handleSelectService = (serviceName: string) => {
    setSelectedService(serviceName);
    const appointmentSection = document.getElementById('appointment');
    if (appointmentSection) {
      appointmentSection.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
      window.setTimeout(() => {
        document.getElementById('appointment-fullName')?.focus({ preventScroll: true });
      }, 450);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgressBar />
      <div className="min-h-screen overflow-x-clip bg-[#FAF8F4] text-[#1B221E]">
        <Navbar />
        <main id="main-content">
          <HeroSection />
          <TrustIntroSection />
          <ServicesSection onSelectService={handleSelectService} />
          <AboutSection />
          <WhyChooseUsSection />
          <GallerySection />
          <DentistSection />
          <PatientExperienceSection />
          <FaqSection />
          <AppointmentSection selectedService={selectedService} />
        </main>
        <ContactFooter />
      </div>

      <FloatingWhatsAppButton />
      <MobileActionBar onVisibilityChange={setMobileBarVisible} />
      <BackToTopButton mobileBarVisible={mobileBarVisible} />
    </MotionConfig>
  );
}

export default App;
