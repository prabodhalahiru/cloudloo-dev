
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

const App: React.FC = () => {
  return (
    <div className="relative overflow-hidden min-h-screen bg-slate-950 text-slate-50 selection:bg-purple-500/30 selection:text-purple-200">
      {/* Background Blobs */}
      <div className="blob top-[-10%] left-[-10%] opacity-50"></div>
      <div className="blob bottom-[20%] right-[-5%] opacity-30" style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.15) 0%, rgba(2,6,23,0) 70%)' }}></div>
      <div className="blob top-[40%] right-[10%] opacity-20" style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.1) 0%, rgba(2,6,23,0) 70%)' }}></div>

      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Portfolio />
        <Testimonials />
        <CTA />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default App;
