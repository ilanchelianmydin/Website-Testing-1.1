import React from 'react';
import { Hero } from '../components/Hero';
import { JobCard } from '../components/JobCard';
import { ASSETS } from '../constants';
import { Job } from '../types';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, ArrowRight } from 'lucide-react';

const jobs: Job[] = [
  { id: '1', title: 'KINETIC SYSTEMS ENGINEER', location: 'SINGAPORE / HUB 01', type: 'FULL-TIME', department: 'ENGINEERING' },
  { id: '2', title: 'DIGITAL CORE ARCHITECT', location: 'BERLIN / HUB 04', type: 'FULL-TIME', department: 'SOFTWARE' },
  { id: '3', title: 'SOVEREIGN SECURITY ANALYST', location: 'REMOTE / GLOBAL', type: 'CONTRACT', department: 'SECURITY' },
  { id: '4', title: 'PRECISION ASSEMBLY LEAD', location: 'TOKYO / HUB 07', type: 'FULL-TIME', department: 'OPERATIONS' },
];

export const Careers: React.FC = () => {
  return (
    <div className="bg-surface">
      <Hero 
        title="BUILD THE NEXT GENERATION" 
        subtitle="JOIN THE VECTORS" 
        image={ASSETS.MAP}
      />

      {/* Job Openings */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
          <div className="max-w-2xl">
            <h2 className="text-primary-fixed-dim font-black tracking-[0.3em] text-xs mb-6 uppercase">
              OPEN VECTORS
            </h2>
            <h3 className="text-4xl md:text-6xl font-black tracking-tighter leading-none machined-glow">
              RECRUITING ELITE TALENT
            </h3>
          </div>
          <p className="text-on-surface-variant text-lg max-w-sm leading-relaxed">
            We are looking for individuals who can push the boundaries of what's possible in industrial automation and kinetic energy.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-32 px-6 bg-surface-container-low border-y border-outline-variant">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-primary-fixed-dim font-black tracking-[0.3em] text-xs mb-6 uppercase">
              INITIATE CONTACT
            </h2>
            <h3 className="text-4xl md:text-6xl font-black tracking-tighter leading-none mb-12 machined-glow">
              GET IN TOUCH
            </h3>
            <div className="space-y-10">
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-surface-container border border-outline-variant flex items-center justify-center rounded-sm group-hover:border-primary-fixed-dim transition-all">
                  <Mail className="text-primary-fixed-dim w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-black tracking-widest text-on-surface-variant mb-2 uppercase">EMAIL PROTOCOL</h4>
                  <p className="text-xl font-bold tracking-tighter">COMMUNICATIONS@AERO-FLOW.SYSTEMS</p>
                </div>
              </div>
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-surface-container border border-outline-variant flex items-center justify-center rounded-sm group-hover:border-primary-fixed-dim transition-all">
                  <Phone className="text-primary-fixed-dim w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-black tracking-widest text-on-surface-variant mb-2 uppercase">VOICE VECTOR</h4>
                  <p className="text-xl font-bold tracking-tighter">+65 800-AERO-FLOW</p>
                </div>
              </div>
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-surface-container border border-outline-variant flex items-center justify-center rounded-sm group-hover:border-primary-fixed-dim transition-all">
                  <MapPin className="text-primary-fixed-dim w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-black tracking-widest text-on-surface-variant mb-2 uppercase">GLOBAL HUB 01</h4>
                  <p className="text-xl font-bold tracking-tighter">123 KINETIC WAY, SINGAPORE 018982</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface-container p-12 border border-outline-variant relative">
            <div className="absolute -inset-4 bg-primary-fixed-dim/5 blur-2xl rounded-full" />
            <form className="relative z-10 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black tracking-[0.2em] text-on-surface-variant uppercase">FULL NAME</label>
                  <input type="text" className="w-full bg-surface-container-high border border-outline-variant p-4 text-on-surface focus:border-primary-fixed-dim focus:outline-none transition-all" placeholder="ELIAS VANCE" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black tracking-[0.2em] text-on-surface-variant uppercase">EMAIL ADDRESS</label>
                  <input type="email" className="w-full bg-surface-container-high border border-outline-variant p-4 text-on-surface focus:border-primary-fixed-dim focus:outline-none transition-all" placeholder="ELIAS@VANCE.COM" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black tracking-[0.2em] text-on-surface-variant uppercase">SUBJECT</label>
                <select className="w-full bg-surface-container-high border border-outline-variant p-4 text-on-surface focus:border-primary-fixed-dim focus:outline-none transition-all appearance-none">
                  <option>GENERAL INQUIRY</option>
                  <option>CAREER OPPORTUNITY</option>
                  <option>TECHNICAL SUPPORT</option>
                  <option>ALLIANCE PROPOSAL</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black tracking-[0.2em] text-on-surface-variant uppercase">MESSAGE</label>
                <textarea className="w-full bg-surface-container-high border border-outline-variant p-4 text-on-surface focus:border-primary-fixed-dim focus:outline-none transition-all h-40" placeholder="DESCRIBE YOUR INQUIRY..."></textarea>
              </div>
              <button className="w-full bg-primary-fixed-dim text-on-primary py-6 text-sm font-black tracking-[0.3em] flex items-center justify-center gap-4 hover:bg-primary transition-all group">
                SEND MESSAGE <Send size={18} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Global Hubs Map */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <h2 className="text-primary-fixed-dim font-black tracking-[0.3em] text-xs mb-16 uppercase text-center">
          GLOBAL HUBS
        </h2>
        <div className="relative aspect-video rounded-sm overflow-hidden border border-outline-variant group">
          <img 
            src={ASSETS.MAP} 
            alt="Global Hubs Map" 
            className="w-full h-full object-cover grayscale opacity-50 group-hover:opacity-100 transition-all duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-primary-fixed-dim/5 mix-blend-overlay" />
          
          {/* Map Markers */}
          {[
            { top: '30%', left: '20%', label: 'HUB 04 - BERLIN' },
            { top: '45%', left: '75%', label: 'HUB 01 - SINGAPORE' },
            { top: '35%', left: '85%', label: 'HUB 07 - TOKYO' },
            { top: '40%', left: '15%', label: 'HUB 02 - NEW YORK' },
          ].map((marker) => (
            <div 
              key={marker.label}
              className="absolute group/marker"
              style={{ top: marker.top, left: marker.left }}
            >
              <div className="w-4 h-4 bg-primary-fixed-dim rounded-full animate-ping absolute" />
              <div className="w-4 h-4 bg-primary-fixed-dim rounded-full relative z-10" />
              <div className="absolute left-6 top-1/2 -translate-y-1/2 bg-surface-container border border-outline-variant px-4 py-2 text-[10px] font-black tracking-widest whitespace-nowrap opacity-0 group-hover/marker:opacity-100 transition-all duration-300 translate-x-4 group-hover/marker:translate-x-0">
                {marker.label}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
