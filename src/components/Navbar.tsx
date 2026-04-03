import React from 'react';
import { motion } from 'motion/react';
import { Page } from '../types';
import { Menu, X, Cpu } from 'lucide-react';

interface NavbarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onPageChange }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems: { label: string; value: Page }[] = [
    { label: 'SOLUTIONS', value: 'home' },
    { label: 'ARCHIVE', value: 'portfolio' },
    { label: 'KINETIC FORGE', value: 'about' },
    { label: 'VECTORS', value: 'careers' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => onPageChange('home')}
        >
          <div className="w-10 h-10 bg-primary-fixed-dim flex items-center justify-center rounded-sm group-hover:rotate-90 transition-transform duration-500">
            <Cpu className="text-on-primary w-6 h-6" />
          </div>
          <span className="text-xl font-extrabold tracking-tighter machined-glow">
            AERO-FLOW <span className="text-primary-fixed-dim">SYSTEMS</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => onPageChange(item.value)}
              className={`text-sm font-bold tracking-widest transition-colors relative py-2 ${
                currentPage === item.value ? 'text-primary-fixed-dim' : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {item.label}
              {currentPage === item.value && (
                <motion.div
                  layoutId="nav-underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-fixed-dim"
                />
              )}
            </button>
          ))}
          <button 
            onClick={() => onPageChange('careers')}
            className="bg-primary-fixed-dim text-on-primary px-6 py-2 text-xs font-black tracking-tighter hover:bg-primary transition-colors rounded-sm"
          >
            INITIATE CONTACT
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-on-surface" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-surface-container border-b border-outline-variant p-6 flex flex-col gap-6"
        >
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => {
                onPageChange(item.value);
                setIsOpen(false);
              }}
              className={`text-left text-lg font-bold tracking-widest ${
                currentPage === item.value ? 'text-primary-fixed-dim' : 'text-on-surface-variant'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={() => {
              onPageChange('careers');
              setIsOpen(false);
            }}
            className="bg-primary-fixed-dim text-on-primary p-4 text-center font-black tracking-widest"
          >
            INITIATE CONTACT
          </button>
        </motion.div>
      )}
    </nav>
  );
};
