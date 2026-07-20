
import React from 'react';
import { Cloud, Rocket, MessageSquare, ArrowRight } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-8 animate-bounce">
          <Cloud size={14} /> Cloudloo (Pvt) Ltd.
        </div>
        
        <h1 className="text-4xl md:text-7xl font-extrabold leading-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-slate-500">
        Your reliable <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">tech</span> <br className="hidden md:block" />
        partner.
        </h1>
        
        <p className="max-w-2xl mx-auto text-slate-400 text-lg md:text-xl mb-12">
        Empowering businesses to digitize with cloud and AI technologies.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="#work" 
            className="group px-8 py-4 bg-white text-slate-950 font-bold rounded-full flex items-center gap-2 hover:bg-slate-100 transition-all duration-300 shadow-xl shadow-white/10"
          >
            🚀 View Our Work
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href={WHATSAPP_LINK} 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-8 py-4 bg-slate-900 text-white border border-white/10 font-bold rounded-full flex items-center gap-2 hover:bg-slate-800 transition-all duration-300 shadow-xl"
          >
            <MessageSquare size={18} /> Chat on WhatsApp
          </a>
        </div>

        {/* Decorative Grid */}
        <div className="absolute inset-x-0 -bottom-48 -z-10 flex justify-center opacity-20 pointer-events-none">
          <div className="w-full max-w-7xl h-[600px] border-[0.5px] border-blue-500/30 rounded-[100%] [mask-image:linear-gradient(to_bottom,transparent,black)]"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
