
import React from 'react';
import * as LucideIcons from 'lucide-react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h3 className="text-3xl md:text-5xl font-bold mb-4">Core <span className="text-blue-500">Expertise </span></h3>
          <p className="text-slate-400 max-w-xl mx-auto">Your reliable tech partner for design, Engineering, and marketing expertise Covering the entire digital product lifecycle.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => {
            const IconComponent = (LucideIcons as any)[service.icon];
            return (
              <div 
                key={service.id} 
                className="group p-8 rounded-3xl bg-glass hover:bg-white/[0.05] transition-all duration-500 hover:-translate-y-2 border border-white/5 hover:border-white/20 relative overflow-hidden"
              >
                {/* Glow Background */}
                <div className={`absolute -right-10 -bottom-10 w-40 h-40 rounded-full blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity bg-gradient-to-br ${service.accentColor}`}></div>
                
                <div className={`w-14 h-14 rounded-2xl mb-6 flex items-center justify-center bg-gradient-to-br ${service.accentColor} text-white shadow-lg`}>
                  {IconComponent && <IconComponent size={28} />}
                </div>
                
                <h3 className="text-xl font-bold mb-3 group-hover:text-blue-400 transition-colors">{service.title}</h3>
                <p className="text-slate-400 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
