// import React from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { Header } from './components/Header';
import { ScrollProgress } from './components/ScrollProgress';
import { ScrollToTop } from './components/ScrollToTop';
import { AnimatedCarHero } from './components/AnimatedCarHero';
import { About } from './components/About';
import { CarColorSelector } from './components/CarColorSelector';
import { SequentialModels } from './components/SequentialModels';
import { Car3DShowcase } from './components/Car3DShowcase';
import { ParallaxSection } from './components/ParallaxSection';
import { FeaturedCars } from './components/FeaturedCars';
import { WhyChooseUs } from './components/WhyChooseUs';
import { CarShowcase } from './components/CarShowcase';
import { CustomerExperience } from './components/CustomerExperience';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="bg-[#0F0F0F] text-white">
      <LoadingScreen />
      <ScrollProgress />
      <ScrollToTop />
      <Header />
      <AnimatedCarHero />
      <CarColorSelector />
      <SequentialModels />
      <Car3DShowcase />
      <ParallaxSection />
      <About />
      <FeaturedCars />
      <WhyChooseUs />
      <CarShowcase />
      <CustomerExperience />
      <Testimonials />
      <Contact /> 
       <Footer />
    </div>
  );
}