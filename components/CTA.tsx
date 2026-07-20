
import React from 'react';
import { MessageSquare, AtSign, Headset } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

const CTA: React.FC = () => {
  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <div className="rgb-border-gradient p-1 rounded-[3rem]">
          <div className="bg-slate-950 p-12 md:p-20 rounded-[2.8rem] text-center flex flex-col items-center">
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
              Have an Idea? <br /> Let's Build It Together.
            </h2>
            <p className="text-slate-400 text-lg md:text-xl max-w-2xl mb-12">
            Ready to build the future? Reach out today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-black text-xl rounded-full shadow-[0_0_30px_rgba(139,92,246,0.3)] hover:shadow-[0_0_50px_rgba(139,92,246,0.5)] hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <MessageSquare size={28} />
              Contact Us on WhatsApp
            </a>
            <a 
              href="mailto:info@cloudloo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-black text-xl rounded-full shadow-[0_0_30px_rgba(139,92,246,0.3)] hover:shadow-[0_0_50px_rgba(139,92,246,0.5)] hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <AtSign size={28} />
              Email: info@cloudloo.com
            </a>
            <a 
              href="tel:+447488588573"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-black text-xl rounded-full shadow-[0_0_30px_rgba(139,92,246,0.3)] hover:shadow-[0_0_50px_rgba(139,92,246,0.5)] hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <Headset size={28} />
              Call (UK): +44 7488 588 573
            </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
