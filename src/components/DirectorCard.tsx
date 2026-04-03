import React from 'react';
import { motion } from 'motion/react';
import { Director } from '../types';

interface DirectorCardProps {
  director: Director;
}

export const DirectorCard: React.FC<DirectorCardProps> = ({ director }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="group relative overflow-hidden bg-surface-container border border-outline-variant"
    >
      <div className="aspect-[3/4] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
        <img 
          src={director.image} 
          alt={director.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="p-8 border-t border-outline-variant bg-surface-container-high group-hover:bg-primary-fixed-dim transition-colors duration-500">
        <h4 className="text-xl font-black tracking-tighter mb-1 group-hover:text-on-primary transition-colors">
          {director.name}
        </h4>
        <p className="text-on-surface-variant text-xs font-bold tracking-widest group-hover:text-on-primary/70 transition-colors uppercase">
          {director.role}
        </p>
      </div>
    </motion.div>
  );
};
