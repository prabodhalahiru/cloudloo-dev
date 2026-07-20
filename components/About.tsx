
import React from 'react';
import { Users, Target, Award, Sparkles } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { label: 'Projects Delivered', value: '15+', icon: <Target className="text-blue-400" size={20} /> },
    { label: 'Years Experience', value: '2+', icon: <Award className="text-purple-400" size={20} /> },
    { label: 'Happy Clients', value: '99%', icon: <Users className="text-green-400" size={20} /> },
    { label: 'Design Awards', value: '2', icon: <Sparkles className="text-yellow-400" size={20} /> },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background Watermark */}
      <div className="absolute -left-20 top-1/2 -translate-y-1/2 text-[20rem] font-black text-white/[0.02] select-none pointer-events-none hidden lg:block">
        EST.2016
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <h2 className="text-blue-500 font-bold tracking-widest uppercase text-sm mb-4">Our Philosophy</h2>
              <h3 className="text-4xl md:text-5xl font-extrabold leading-tight">
                Where Elite Design Meets <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
                  Precision Engineering
                </span>
              </h3>
            </div>
            
            <p className="text-slate-400 text-lg leading-relaxed">
              At Cloudloo, Our focus is on crafting technology that feels effortless. We blend thoughtful design with powerful functionality to build products that users don’t just use, but genuinely enjoy.
            </p>
            
            <p className="text-slate-400 text-lg leading-relaxed">
            We design intuitive, engaging, and seamless products that solve real problems and leave users feeling satisfied and delighted.
            </p>

            <div className="pt-4">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10 max-w-md">
                <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 flex-shrink-0">
                   <Users size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-100">User-Centric Approach</h4>
                  <p className="text-sm text-slate-500">We design for humans, optimize for robots.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="p-8 rounded-3xl bg-glass border border-white/5 hover:border-white/20 transition-all duration-300 hover:bg-white/[0.05] group"
              >
                <div className="mb-4 p-3 rounded-xl bg-white/5 w-fit group-hover:scale-110 transition-transform">
                  {stat.icon}
                </div>
                <div className="text-3xl font-black mb-1 group-hover:text-blue-400 transition-colors">{stat.value}</div>
                <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
            
            {/* Unique "Why Us" Card spanning 2 columns */}
            <div className="col-span-2 p-8 rounded-3xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-blue-500/20 relative overflow-hidden">
               <div className="relative z-10">
                 <h4 className="text-xl font-bold mb-2">Our Mission</h4>
                 <p className="text-slate-300">To empower businesses through digital experiences that are visually breathtaking, technically flawless, and strategically sound.</p>
               </div>
               <div className="absolute top-0 right-0 p-8 opacity-10">
                  <Target size={120} />
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
