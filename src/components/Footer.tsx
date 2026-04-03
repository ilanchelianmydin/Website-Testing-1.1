import React from 'react';
import { Cpu, Linkedin, Twitter, Globe, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-primary-fixed-dim flex items-center justify-center rounded-sm">
              <Cpu className="text-on-primary w-6 h-6" />
            </div>
            <span className="text-2xl font-black tracking-tighter machined-glow">
              AERO-FLOW <span className="text-primary-fixed-dim">SYSTEMS</span>
            </span>
          </div>
          <p className="text-on-surface-variant max-w-md text-lg leading-relaxed mb-10">
            Pioneering the next generation of industrial automation and kinetic energy systems through precision engineering and sovereign digital cores.
          </p>
          <div className="flex gap-6">
            <a href="#" className="w-12 h-12 border border-outline-variant rounded-full flex items-center justify-center hover:bg-primary-fixed-dim hover:text-on-primary transition-all duration-300">
              <Linkedin size={20} />
            </a>
            <a href="#" className="w-12 h-12 border border-outline-variant rounded-full flex items-center justify-center hover:bg-primary-fixed-dim hover:text-on-primary transition-all duration-300">
              <Twitter size={20} />
            </a>
            <a href="#" className="w-12 h-12 border border-outline-variant rounded-full flex items-center justify-center hover:bg-primary-fixed-dim hover:text-on-primary transition-all duration-300">
              <Globe size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-primary-fixed-dim font-black tracking-widest text-sm mb-8">OPERATIONS</h4>
          <ul className="space-y-4">
            {['SOLUTIONS', 'ARCHIVE', 'KINETIC FORGE', 'VECTORS', 'ALLIANCES'].map((item) => (
              <li key={item}>
                <a href="#" className="text-on-surface-variant hover:text-on-surface flex items-center gap-2 group transition-colors">
                  {item} <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-primary-fixed-dim font-black tracking-widest text-sm mb-8">LEGAL</h4>
          <ul className="space-y-4">
            {['PRIVACY PROTOCOL', 'TERMS OF SERVICE', 'COOKIE POLICY', 'COMPLIANCE', 'SOVEREIGNTY'].map((item) => (
              <li key={item}>
                <a href="#" className="text-on-surface-variant hover:text-on-surface transition-colors">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-outline-variant/30 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-bold tracking-widest text-on-surface-variant/50">
        <p>© 2026 AERO-FLOW SYSTEMS. ALL RIGHTS RESERVED.</p>
        <p>ENGINEERED IN SINGAPORE / GLOBAL HUB 01</p>
      </div>
    </footer>
  );
};
