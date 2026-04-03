import React from 'react';
import { motion } from 'motion/react';
import { Project } from '../types';
import { ArrowUpRight } from 'lucide-react';

interface BentoGridProps {
  projects: Project[];
}

export const BentoGrid: React.FC<BentoGridProps> = ({ projects }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
      {projects.map((project, index) => (
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className={`relative group overflow-hidden rounded-sm border border-outline-variant ${
            project.size === 'large' ? 'md:col-span-2 md:row-span-2' : 
            project.size === 'medium' ? 'md:col-span-2' : ''
          }`}
        >
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
          
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <span className="text-primary-fixed-dim text-xs font-black tracking-widest mb-2 block">
              {project.category}
            </span>
            <h3 className="text-2xl md:text-3xl font-black tracking-tighter mb-4 group-hover:machined-glow transition-all">
              {project.title}
            </h3>
            <p className="text-on-surface-variant text-sm max-w-md line-clamp-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
              {project.description}
            </p>
          </div>

          <div className="absolute top-6 right-6 w-12 h-12 bg-primary-fixed-dim text-on-primary flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-y-4 group-hover:translate-y-0">
            <ArrowUpRight size={24} />
          </div>
        </motion.div>
      ))}
    </div>
  );
};
