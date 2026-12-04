import HeroSection from '../components/HeroSection'
import AboutSection from '../components/AboutSection'
import ServicesSection from '../components/ServicesSection'
import ProcessSection from '../components/ProcessSection'
import WhyChooseSection from '../components/WhyChooseSection'
import TestimonialsSection from '../components/TestimonialsSection'
import FaqSection from '../components/FaqSection'
import ContactSection from '../components/ContactSection'

export default function HomePage() {
  return (
    <main className="relative bg-[#121117]">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ProcessSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
    </main>
  )
}
