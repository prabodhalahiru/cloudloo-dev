
import React from 'react';
import { Layout, Code, Briefcase, ShoppingCart, Rocket, Settings, Zap, Palette, Smartphone, Shield, MessageSquare, LayoutGrid, ChartCandlestick } from 'lucide-react';
import { Service, Project, Testimonial, Feature } from './types';

export const WHATSAPP_NUMBER = "1234567890"; // Replace with actual number
export const WHATSAPP_LINK = `https://wa.me/message/VE66IK2BYX3AL1`;

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Website Design (UI/UX)',
    description: 'Breathtaking visual identities and user journeys that keep visitors engaged.',
    icon: 'Palette',
    accentColor: 'from-blue-500 to-cyan-400'
  },
  {
    id: 's2',
    title: 'Website Development',
    description: 'High-performance coding using modern stacks like React, Next.js, and TypeScript.',
    icon: 'Code',
    accentColor: 'from-purple-500 to-pink-500'
  },
  {
    id: 's3',
    title: 'App Development',
    description: 'Modern mobile and web apps focused on speed, scalability, and usability.',
    icon: 'LayoutGrid',
    accentColor: 'from-green-500 to-emerald-400'
  },
  {
    id: 's4',
    title: 'Digital Marketing',
    description: 'Scalable online stores with secure payments and seamless product management.',
    icon: 'ChartCandlestick',
    accentColor: 'from-orange-500 to-yellow-500'
  },
  {
    id: 's5',
    title: 'SEO & Content Writing',
    description: 'Content and SEO strategies designed to boost rankings, traffic, and conversions.',
    icon: 'Rocket',
    accentColor: 'from-red-500 to-rose-400'
  },
  {
    id: 's6',
    title: 'Website / App Maintenance',
    description: 'Ongoing updates, security monitoring, and performance optimizations.',
    icon: 'Settings',
    accentColor: 'from-indigo-500 to-blue-500'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Website Development',
    description: 'Explore Our Demo Websites ⤵︎⤵︎',
    image: 'https://i.postimg.cc/5ytSvXSF/Gemini-Generated-Image-c6zhszc6zhszc6zh.png',
    techStack: [],
    demoUrl: 'https://cl-demos.com'
  },
  {
    id: 'p2',
    title: 'App Development',
    description: 'Explore Our Works ⤵︎⤵︎',
    image: 'https://i.postimg.cc/4d2hDBpp/Gemini-Generated-Image-vsbmf9vsbmf9vsbm.png',
    techStack: [],
    demoUrl: 'https://cl-demos.com'
  }
];

export const FEATURES: Feature[] = [
  {
    id: 'f1',
    title: 'Fast & Optimized',
    description: 'Lighthouse-score focused development for lightning speed.',
    icon: 'Zap'
  },
  {
    id: 'f2',
    title: 'Modern UI/UX',
    description: 'Creative designs that follow the latest industry trends.',
    icon: 'Palette'
  },
  {
    id: 'f3',
    title: 'Fully Responsive',
    description: 'Perfect viewing experience on mobile, tablet, and desktop.',
    icon: 'Smartphone'
  },
  {
    id: 'f4',
    title: 'Secure & Scalable',
    description: 'Built with security first to grow alongside your business.',
    icon: 'Shield'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Jenkins',
    role: 'CEO at TechStart',
    content: 'Cloudloo transformed our vision into a stunning reality. Our conversion rate increased by 40% within the first month!',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    id: 't2',
    name: 'Michael Chen',
    role: 'Marketing Director',
    content: 'Best development team we\'ve worked with. The communication was seamless and the results were beyond expectations.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=mike'
  },
  {
    id: 't3',
    name: 'Elena Rodriguez',
    role: 'Real Estate Agent',
    content: 'Our new luxury estate site looks incredibly professional. Clients often comment on how easy it is to use.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=elena'
  }
];
