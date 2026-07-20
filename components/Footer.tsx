
import React from 'react';
import { Linkedin, Facebook } from 'lucide-react';

const socialLinks = [
  {
    icon: Linkedin,
    url: 'https://www.linkedin.com/company/cloudloo',
    label: 'LinkedIn',
  },
  {
    icon: Facebook,
    url: 'https://www.facebook.com/people/Cloudloo/61582084568514/',
    label: 'Facebook',
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-white/5 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="text-center md:text-left">
            <a href="#" className="text-2xl font-black tracking-tighter block mb-2">
              Cloudloo<span className="text-blue-500">.</span>
            </a>
            <p className="text-slate-500 text-sm max-w-xs">
            Let’s create something amazing‍ together.
            </p>
          </div>
          
          <div className="flex gap-4">
            {socialLinks.map(({ icon: Icon, url, label }, i) => (
              <a
                key={i}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white transition-all"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>

        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 gap-4">
          <p className="text-slate-600 text-xs">
            © {new Date().getFullYear()} Cloudloo (Pvt) Ltd. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs">
          Handcrafted with ❤️ by             <a
                                                href="https://www.cloudloo.com"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="hover:text-white transition-colors"
                                              >
                                                Cloudloo
                                              </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
