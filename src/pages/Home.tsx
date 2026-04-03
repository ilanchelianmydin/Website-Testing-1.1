import React from 'react';
import { motion } from 'motion/react';
import { Hero } from '../components/Hero';
import { ASSETS } from '../constants';
import { Cpu, Shield, Zap, BarChart3, ArrowRight } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="bg-surface">
      <Hero 
        title="KINETIC FORGE" 
        subtitle="INDUSTRIAL PARADIGMS" 
        image={ASSETS.HOME_HERO}
      >
        <div className="flex flex-wrap justify-center gap-6 mt-12">
          <button className="bg-primary-fixed-dim text-on-primary px-10 py-4 text-sm font-black tracking-widest hover:bg-primary transition-all rounded-sm">
            EXPLORE SOLUTIONS
          </button>
          <button className="border border-outline-variant text-on-surface px-10 py-4 text-sm font-black tracking-widest hover:bg-surface-container transition-all rounded-sm">
            VIEW ARCHIVE
          </button>
        </div>
      </Hero>

      {/* Solutions Grid */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { 
              icon: Cpu, 
              title: 'EDGE CONNECTIVITY', 
              desc: 'Real-time data synchronization across distributed industrial nodes.',
              viz: (
                <div className="h-20 flex items-center justify-center gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map(i => (
                    <motion.div 
                      key={i}
                      animate={{ height: [10, 40, 10] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                      className="w-1 bg-primary-fixed-dim/30 rounded-full"
                    />
                  ))}
                </div>
              )
            },
            { 
              icon: Shield, 
              title: 'SOVEREIGN SECURITY', 
              desc: 'Encrypted digital cores protecting critical infrastructure.',
              viz: (
                <div className="h-20 flex items-center justify-center mb-6">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="w-16 h-16 border-2 border-dashed border-primary-fixed-dim/30 rounded-full flex items-center justify-center"
                  >
                    <Shield className="text-primary-fixed-dim/50 w-6 h-6" />
                  </motion.div>
                </div>
              )
            },
            { 
              icon: Zap, 
              title: 'KINETIC OPTIMIZATION', 
              desc: 'Advanced algorithms maximizing energy throughput.',
              viz: (
                <div className="h-20 flex items-center justify-center mb-6">
                  <svg width="80" height="40" viewBox="0 0 80 40">
                    <motion.path 
                      d="M0 30 Q 20 10, 40 30 T 80 30" 
                      fill="none" 
                      stroke="#00DAF3" 
                      strokeWidth="2"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </svg>
                </div>
              )
            },
            { 
              icon: BarChart3, 
              title: 'PREDICTIVE ANALYTICS', 
              desc: 'AI-driven maintenance schedules reducing downtime by 40%.',
              viz: (
                <div className="h-20 flex items-end justify-center gap-2 mb-6">
                  {[40, 70, 50, 90, 60].map((h, i) => (
                    <motion.div 
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      className="w-3 bg-primary-fixed-dim/40 rounded-t-sm"
                    />
                  ))}
                </div>
              )
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-surface-container border border-outline-variant p-10 hover:border-primary-fixed-dim transition-all group"
            >
              {item.viz}
              <item.icon className="text-primary-fixed-dim w-12 h-12 mb-8 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-black tracking-tighter mb-4">{item.title}</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-32 px-6 bg-surface-container-lowest overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
          <div className="flex-1">
            <h2 className="text-primary-fixed-dim font-black tracking-[0.3em] text-xs mb-6 uppercase">
              CORE CAPABILITIES
            </h2>
            <h3 className="text-5xl md:text-7xl font-black tracking-tighter leading-none mb-10 machined-glow">
              ENGINEERED SOVEREIGNTY
            </h3>
            <p className="text-on-surface-variant text-xl leading-relaxed mb-12 max-w-xl">
              Our systems are built on a foundation of absolute reliability and digital independence. We don't just automate; we empower industrial giants to reclaim their operational destiny.
            </p>
            <ul className="space-y-6 mb-12">
              {['Zero-Latency Feedback Loops', 'Hardened Hardware Security Modules', 'Scalable Micro-Grid Integration'].map((item) => (
                <li key={item} className="flex items-center gap-4 text-on-surface font-bold tracking-widest text-sm">
                  <div className="w-2 h-2 bg-primary-fixed-dim rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
            <button className="flex items-center gap-4 text-primary-fixed-dim font-black tracking-widest text-sm group">
              DOWNLOAD TECHNICAL SPEC <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
          <div className="flex-1 relative">
            <div className="absolute -inset-10 bg-primary-fixed-dim/10 blur-3xl rounded-full" />
            <img 
              src={ASSETS.FEATURE_IMAGE} 
              alt="Industrial Precision" 
              className="relative z-10 w-full rounded-sm border border-outline-variant grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
