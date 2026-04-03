import React from 'react';
import { Hero } from '../components/Hero';
import { DirectorCard } from '../components/DirectorCard';
import { ASSETS } from '../constants';
import { Director } from '../types';
import { motion } from 'motion/react';
import { Target, Eye, Users, Layers, ArrowRight } from 'lucide-react';

const directors: Director[] = [
  { id: '1', name: 'DR. ELIAS VANCE', role: 'CHIEF ARCHITECT', image: ASSETS.DIRECTOR_1 },
  { id: '2', name: 'SARAH CONNOR', role: 'OPERATIONS LEAD', image: ASSETS.DIRECTOR_2 },
  { id: '3', name: 'ARTHUR MORGAN', role: 'STRATEGIC ALLIANCES', image: ASSETS.DIRECTOR_3 },
  { id: '4', name: 'ADA LOVELACE', role: 'DIGITAL CORE LEAD', image: ASSETS.DIRECTOR_4 },
];

export const About: React.FC = () => {
  return (
    <div className="bg-surface">
      <Hero 
        title="KINETIC FORGE" 
        subtitle="OUR IDENTITY" 
        image={ASSETS.ABOUT_HERO}
      />

      {/* Vision & Mission */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-surface-container p-16 border border-outline-variant hover:border-primary-fixed-dim transition-all group"
          >
            <Target className="text-primary-fixed-dim w-16 h-16 mb-10 group-hover:scale-110 transition-transform" />
            <h3 className="text-4xl font-black tracking-tighter mb-8">OUR VISION</h3>
            <p className="text-on-surface-variant text-lg leading-relaxed">
              To redefine the industrial landscape through the integration of sovereign digital cores and high-performance kinetic energy systems, ensuring absolute operational autonomy for our global partners.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-surface-container p-16 border border-outline-variant hover:border-primary-fixed-dim transition-all group"
          >
            <Eye className="text-primary-fixed-dim w-16 h-16 mb-10 group-hover:scale-110 transition-transform" />
            <h3 className="text-4xl font-black tracking-tighter mb-8">OUR MISSION</h3>
            <p className="text-on-surface-variant text-lg leading-relaxed">
              We engineer the future of manufacturing by providing resilient, secure, and highly automated assembly paradigms that empower industrial giants to reclaim their operational destiny.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Board of Directors */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <h2 className="text-primary-fixed-dim font-black tracking-[0.3em] text-xs mb-16 uppercase text-center">
          BOARD OF DIRECTORS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {directors.map((director) => (
            <DirectorCard key={director.id} director={director} />
          ))}
        </div>
      </section>

      {/* Operational Hierarchy */}
      <section className="py-32 px-6 bg-surface-container-low border-y border-outline-variant">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-primary-fixed-dim font-black tracking-[0.3em] text-xs mb-20 uppercase text-center">
            OPERATIONAL HIERARCHY
          </h2>
          <div className="flex flex-col items-center gap-10">
            <div className="bg-primary-fixed-dim text-on-primary px-12 py-6 text-xl font-black tracking-tighter rounded-sm machined-glow">
              EXECUTIVE CORE
            </div>
            <div className="w-px h-10 bg-outline-variant" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full">
              {['KINETIC SYSTEMS', 'DIGITAL CORES', 'GLOBAL ALLIANCES'].map((dept) => (
                <div key={dept} className="flex flex-col items-center gap-10">
                  <div className="bg-surface-container border border-outline-variant px-10 py-6 text-lg font-black tracking-tighter w-full text-center hover:border-primary-fixed-dim transition-colors">
                    {dept}
                  </div>
                  <div className="w-px h-10 bg-outline-variant" />
                  <div className="grid grid-cols-1 gap-4 w-full">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="bg-surface-container-high border border-outline-variant/30 px-6 py-4 text-xs font-bold tracking-widest text-on-surface-variant text-center hover:text-on-surface transition-colors">
                        VECTOR {dept.split(' ')[0]} 0{i}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {[
            { label: 'GLOBAL HUBS', value: '12' },
            { label: 'ACTIVE VECTORS', value: '450+' },
            { label: 'SOVEREIGN CORES', value: '1.2K' },
            { label: 'KINETIC OUTPUT', value: '850MW' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <h4 className="text-5xl md:text-7xl font-black tracking-tighter text-primary-fixed-dim mb-4 machined-glow">
                {stat.value}
              </h4>
              <p className="text-on-surface-variant text-xs font-black tracking-widest uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
