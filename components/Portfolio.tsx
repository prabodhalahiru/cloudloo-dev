
import React from 'react';
import { ExternalLink, MessageSquare } from 'lucide-react';
import { PROJECTS, WHATSAPP_LINK } from '../constants';

const Portfolio: React.FC = () => {
  return (
    <section id="work" className="py-24 bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Our <span className="text-purple-500">Work</span></h2>
            <p className="text-slate-400 max-w-lg">A selection of premium projects we've designed and engineered for high-growth clients.</p>
          </div>
          <button className="px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-sm font-bold transition-all">
            Browse All Projects
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {PROJECTS.map((project) => (
            <div key={project.id} className="group flex flex-col gap-6">
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden bg-slate-800 border border-white/5">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a 
                    href={project.demoUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-4 bg-white text-slate-950 rounded-full hover:scale-110 transition-transform"
                  >
                    <ExternalLink size={24} />
                  </a>
                </div>
              </div>
              
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map(tech => (
                    <span key={tech} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <h3 className="text-2xl font-bold">{project.title}</h3>
                <p className="text-slate-400">{project.description}</p>
                
                <div className="flex items-center gap-6 mt-2">

                <button
  onClick={() => window.open(project.demoUrl, '_blank')}
  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg
             bg-blue-500 text-white font-semibold
             shadow-lg shadow-blue-500/30
             animate-pulse
             hover:animate-none hover:bg-blue-400
             active:scale-95
             transition-all duration-300"
>
  🔗 Click Here
  <span className="group-hover:translate-x-1 transition-transform duration-300">
    →
  </span>
</button>
                  <a 
                    href={WHATSAPP_LINK} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-green-400 font-bold hover:text-green-300 transition-colors"
                  >
                    📩 Enquire Now
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
