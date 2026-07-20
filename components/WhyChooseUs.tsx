
import React from 'react';
import * as LucideIcons from 'lucide-react';
import { FEATURES } from '../constants';

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
              Why Businesses <br /> <span className="text-green-400">Choose Us</span>
            </h2>
            <p className="text-slate-400 text-lg mb-12 leading-relaxed">
              We don't just build products; we create digital assets that work for you 24/7. Our holistic approach combines cutting-edge tech with human-centered design.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {FEATURES.map((feature) => {
                const IconComponent = (LucideIcons as any)[feature.icon];
                return (
                  <div key={feature.id} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
                      {IconComponent && <IconComponent size={24} />}
                    </div>
                    <div>
                      <h4 className="font-bold mb-1 text-slate-100">{feature.title}</h4>
                      <p className="text-sm text-slate-400 leading-snug">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div className="relative">
            {/* Visual element - Abstract Glass UI */}
            <div className="relative z-10 p-4 bg-glass rounded-[2rem] border border-white/10 shadow-2xl">
              <div className="rounded-2xl overflow-hidden bg-slate-900 aspect-video relative">
                 <img src="https://i.postimg.cc/L8GQp3BN/b8d646dd-6e7e-4c4a-ab24-83174c5f6267-0-(1).jpg" alt="Interface" className="w-full h-full object-cover opacity-60" />
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                 <div className="absolute bottom-6 left-6 right-6">
                    <div className="h-2 w-32 bg-blue-500 rounded mb-2"></div>
                    <div className="h-2 w-full bg-slate-700 rounded mb-2 opacity-50"></div>
                    <div className="h-2 w-2/3 bg-slate-700 rounded opacity-30"></div>
                 </div>
              </div>
            </div>
            {/* Animated Glow behind the visual */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-600/10 blur-[100px] rounded-full -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
