
import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Happy <span className="text-cyan-400">Clients</span></h2>
          <p className="text-slate-400">Real feedback from businesses that leveled up their digital presence.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.id} className="p-8 rounded-3xl bg-slate-900 border border-white/5 flex flex-col relative group">
              <Quote size={40} className="absolute top-4 right-8 text-white/5 group-hover:text-cyan-400/10 transition-colors" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" className="text-yellow-500" />
                ))}
              </div>
              
              <p className="text-slate-300 italic mb-8 flex-grow">"{testimonial.content}"</p>
              
              <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full border border-white/10" />
                <div>
                  <h4 className="font-bold text-white">{testimonial.name}</h4>
                  <p className="text-xs text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
