import React from 'react';
import { motion } from 'motion/react';
import { Job } from '../types';
import { ArrowRight, MapPin, Clock } from 'lucide-react';

interface JobCardProps {
  job: Job;
}

export const JobCard: React.FC<JobCardProps> = ({ job }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.01 }}
      className="group bg-surface-container border border-outline-variant p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 hover:border-primary-fixed-dim transition-all duration-500 cursor-pointer"
    >
      <div className="flex-1">
        <div className="flex items-center gap-4 mb-4">
          <span className="text-primary-fixed-dim text-[10px] font-black tracking-[0.2em] uppercase border border-primary-fixed-dim/30 px-3 py-1 rounded-full">
            {job.department}
          </span>
          <div className="flex items-center gap-2 text-on-surface-variant text-xs font-bold tracking-widest">
            <MapPin size={14} /> {job.location}
          </div>
          <div className="flex items-center gap-2 text-on-surface-variant text-xs font-bold tracking-widest">
            <Clock size={14} /> {job.type}
          </div>
        </div>
        <h3 className="text-3xl font-black tracking-tighter group-hover:text-primary-fixed-dim transition-colors">
          {job.title}
        </h3>
      </div>
      
      <div className="w-16 h-16 bg-surface-container-high border border-outline-variant flex items-center justify-center rounded-full group-hover:bg-primary-fixed-dim group-hover:text-on-primary transition-all duration-500 rotate-0 group-hover:rotate-45">
        <ArrowRight size={28} />
      </div>
    </motion.div>
  );
};
