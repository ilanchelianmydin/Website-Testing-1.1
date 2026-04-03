import React from 'react';
import { Hero } from '../components/Hero';
import { BentoGrid } from '../components/BentoGrid';
import { ASSETS } from '../constants';
import { Project } from '../types';
import { motion } from 'motion/react';
import { ArrowRight, Globe, Shield, Zap } from 'lucide-react';

const projects: Project[] = [
  {
    id: '1',
    title: 'TURBINE ASSEMBLY',
    category: 'PRECISION MANUFACTURING',
    image: ASSETS.TURBINE,
    description: 'Automated assembly of high-performance turbines using kinetic feedback loops.',
    size: 'large'
  },
  {
    id: '2',
    title: 'PRECISION FORGING',
    category: 'HEAVY INDUSTRIAL',
    image: ASSETS.FORGING,
    description: 'Next-generation forging systems with AI-driven heat management.',
    size: 'medium'
  },
  {
    id: '3',
    title: 'KINETIC DIGITAL CORES',
    category: 'SOFTWARE INFRASTRUCTURE',
    image: ASSETS.DIGITAL_CORE,
    description: 'Sovereign digital cores powering global industrial networks.',
    size: 'small'
  },
  {
    id: '4',
    title: 'ADVANCED AUTOMATION',
    category: 'ROBOTICS',
    image: "https://picsum.photos/seed/robotics/800/600",
    description: 'Collaborative robotics systems for complex assembly tasks.',
    size: 'small'
  }
];

export const Portfolio: React.FC = () => {
  return (
    <div className="bg-surface">
      <Hero 
        title="REDEFINING THE INDUSTRIAL CORE" 
        subtitle="PROJECT ARCHIVE" 
        image={ASSETS.TURBINE}
      />

      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
          <div className="max-w-2xl">
            <h2 className="text-primary-fixed-dim font-black tracking-[0.3em] text-xs mb-6 uppercase">
              CASE STUDIES
            </h2>
            <h3 className="text-4xl md:text-6xl font-black tracking-tighter leading-none machined-glow">
              PROVEN PARADIGMS
            </h3>
          </div>
          <div className="flex gap-4">
            {['ALL', 'MANUFACTURING', 'INFRASTRUCTURE', 'ROBOTICS'].map((filter) => (
              <button 
                key={filter}
                className="text-[10px] font-black tracking-widest border border-outline-variant px-6 py-2 hover:bg-primary-fixed-dim hover:text-on-primary transition-all rounded-full"
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <BentoGrid projects={projects} />
      </section>

      {/* Alliances Section */}
      <section className="py-32 px-6 bg-surface-container-low border-y border-outline-variant">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-primary-fixed-dim font-black tracking-[0.3em] text-xs mb-16 uppercase">
            GLOBAL ALLIANCES
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex items-center justify-center h-20 border border-outline-variant/30 rounded-sm hover:border-primary-fixed-dim transition-colors cursor-pointer">
                <span className="text-xl font-black tracking-tighter">ALLIANCE {i}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insights Section */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <h2 className="text-primary-fixed-dim font-black tracking-[0.3em] text-xs mb-16 uppercase text-center">
          RESEARCH & INSIGHTS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { icon: Globe, title: 'GLOBAL HUB 01', desc: 'The future of decentralized manufacturing in Southeast Asia.' },
            { icon: Shield, title: 'SECURITY PROTOCOLS', desc: 'Hardening industrial networks against sovereign threats.' },
            { icon: Zap, title: 'KINETIC ENERGY', desc: 'Maximizing throughput in high-voltage assembly lines.' },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-surface-container p-10 border border-outline-variant hover:border-primary-fixed-dim transition-all group cursor-pointer"
            >
              <item.icon className="text-primary-fixed-dim w-10 h-10 mb-8 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-black tracking-tighter mb-4">{item.title}</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-8">{item.desc}</p>
              <button className="flex items-center gap-2 text-primary-fixed-dim text-xs font-black tracking-widest group-hover:gap-4 transition-all">
                READ REPORT <ArrowRight size={14} />
              </button>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
