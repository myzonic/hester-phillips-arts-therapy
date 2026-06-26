import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Heart, Sparkles, MapPin } from 'lucide-react';
import { ActiveTab } from '../types';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Hester' },
    { id: 'arts-therapy', label: 'Arts Therapy' },
    { id: 'open-floor', label: 'Open Floor' },
    { id: 'events', label: 'Events & Classes' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' },
  ] as const;

  const handleNavClick = (id: ActiveTab) => {
    setActiveTab(id);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-sand-200/50 bg-sand-50/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        
        {/* Branding Title */}
        <button
          onClick={() => handleNavClick('home')}
          className="group flex flex-col items-start text-left focus:outline-hidden"
          id="nav-logo-btn"
        >
          <span className="font-serif text-xl font-bold tracking-tight text-terracotta-500 transition-colors group-hover:text-terracotta-600 sm:text-2xl uppercase">
            HESTER PHILLIPS
          </span>
          <span className="flex items-center gap-1.5 font-sans text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-charcoal-700/70">
            <Heart className="h-3 w-3 text-coral-500 fill-coral-200/50" />
            Arts Therapy & Somatic Movement
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex lg:items-center lg:gap-1.5">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                id={`nav-item-${item.id}`}
                className={`relative px-4 py-2 font-display text-sm font-medium tracking-wide transition-colors duration-200 rounded-full focus:outline-hidden focus:ring-1 focus:ring-sage-200 ${
                  isActive ? 'text-terracotta-700' : 'text-charcoal-700 hover:text-terracotta-600'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavBackground"
                    className="absolute inset-0 -z-10 rounded-full bg-coral-100"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </button>
            );
          })}
          
          <button
            onClick={() => handleNavClick('contact')}
            id="nav-cta-contact"
            className="ml-4 flex items-center gap-1.5 rounded-full bg-terracotta-500 px-5 py-2 font-display text-sm font-semibold tracking-wider text-white shadow-xs transition-transform duration-200 hover:bg-terracotta-600 hover:scale-105"
          >
            <Sparkles className="h-4 w-4" />
            Book Enquiry
          </button>
        </nav>

        {/* Mobile Navigation Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <span className="flex items-center gap-1 text-[11px] font-medium text-sage-600 bg-sage-50 border border-sage-100 px-2 py-0.5 rounded-full">
            <MapPin className="h-3 w-3 text-sage-500" />
            Nelson, NZ
          </span>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-full p-2 text-charcoal-700 hover:bg-sand-100 focus:outline-hidden"
            aria-label="Toggle navigation menu"
            id="nav-menu-toggle"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-sand-200/50 bg-sand-100/95 shadow-lg backdrop-blur-md lg:hidden"
            id="mobile-drawer"
          >
            <nav className="flex flex-col gap-1 px-4 py-4 sm:px-6">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    id={`mobile-nav-${item.id}`}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 font-display text-base font-medium tracking-wide transition-colors ${
                      isActive 
                        ? 'bg-coral-200/50 text-terracotta-700 font-semibold' 
                        : 'text-charcoal-700 hover:bg-sand-200/50 hover:text-terracotta-600'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <Heart className="h-4 w-4 text-coral-500 fill-coral-500" />}
                  </button>
                );
              })}
              
              <button
                onClick={() => handleNavClick('contact')}
                id="mobile-nav-cta"
                className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-terracotta-500 py-3.5 font-display text-base font-bold tracking-wider text-white shadow-xs transition-colors hover:bg-terracotta-600"
              >
                <Sparkles className="h-5 w-5" />
                Book An Enquiry
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
