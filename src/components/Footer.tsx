import { Heart, Mail, Phone, Calendar, Compass } from 'lucide-react';
import { ActiveTab } from '../types';

interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden bg-sand-100 border-t border-sand-200 py-12 lg:py-16">
      {/* Decorative organic top glow */}
      <div className="absolute top-0 left-1/3 h-40 w-40 rounded-full bg-coral-200/20 blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-1/4 h-32 w-32 rounded-full bg-seafoam-200/20 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          
          {/* Section 1: Professional Bio & Accreditation */}
          <div className="flex flex-col space-y-4">
            <h3 className="font-display text-lg font-semibold tracking-wide text-charcoal-900">
              Hester Phillips
            </h3>
            <p className="text-xs text-charcoal-700 leading-relaxed font-sans max-w-xs">
              Registered Arts Therapist, accredited Open Floor Movement Teacher, co-founder of Conscious Dance Aotearoa. Supporting trauma recovery and somatic integration across Nelson and New Zealand since 2005.
            </p>
            <div className="flex flex-col space-y-1.5 pt-1 text-[11px] font-mono text-sage-600">
              <span className="flex items-center gap-1.5">
                <Compass className="h-3.5 w-3.5 text-sage-500" />
                ANZACATA Registered Therapist
              </span>
              <span className="flex items-center gap-1.5">
                <Heart className="h-3.5 w-3.5 text-coral-500 fill-coral-200/35" />
                Accredited Open Floor Teacher
              </span>
            </div>
          </div>

          {/* Section 2: Quick Navigation */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-display text-sm font-semibold tracking-wider uppercase text-charcoal-800">
              Explore Practice
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              {[
                { id: 'home', label: 'Home Sanctuary' },
                { id: 'about', label: 'About Hester' },
                { id: 'arts-therapy', label: 'Arts Therapy Practice' },
                { id: 'open-floor', label: 'Open Floor Movement' },
                { id: 'events', label: 'Upcoming Events' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleLinkClick(link.id as ActiveTab)}
                    className="text-charcoal-700 hover:text-terracotta-500 transition-colors duration-150 focus:outline-hidden"
                    id={`footer-nav-${link.id}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 3: Connection Info */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-display text-sm font-semibold tracking-wider uppercase text-charcoal-800">
              Get In Touch
            </h4>
            <p className="text-xs text-charcoal-700">
              Clinic located in sunny Nelson, New Zealand. Individual sessions and online sessions available nationwide.
            </p>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-center gap-2 text-charcoal-700">
                <Mail className="h-4 w-4 text-terracotta-500" />
                <a href="mailto:hester.phillips.nz@gmail.com" className="hover:text-terracotta-500 underline decoration-coral-200 transition-colors">
                  hester@hesterphillips.nz
                </a>
              </li>
              <li className="flex items-center gap-2 text-charcoal-700">
                <Phone className="h-4 w-4 text-seafoam-600" />
                <span>+64 21 024 5893</span>
              </li>
              <li className="flex items-center gap-2 text-charcoal-700">
                <Calendar className="h-4 w-4 text-apricot-600" />
                <button onClick={() => handleLinkClick('contact')} className="hover:text-terracotta-500 font-semibold underline decoration-apricot-500 decoration-2">
                  Request Consultation
                </button>
              </li>
            </ul>
          </div>

          {/* Section 4: Aotearoa Acknowledgment */}
          <div className="flex flex-col space-y-4 rounded-2xl bg-sand-200/40 p-4 border border-sand-200/50">
            <h4 className="font-display text-xs font-bold tracking-wider uppercase text-sage-600">
              Manaakitanga & Care
            </h4>
            <p className="text-[11px] text-charcoal-700 italic leading-relaxed">
              &quot;He waka eke noa&quot; – We are all in this canoe together. We honor the beauty of Te Tauihu (Nelson-Marlborough) and pay tribute to the Whakatū Tangata Whenua, the guardians of the land, sea, and community where we dance and create.
            </p>
            <p className="text-[10px] text-charcoal-700">
              Clinically supervised, secure, and fully confidential trauma-informed therapeutic practice.
            </p>
          </div>

        </div>

        {/* Divider & Copyright */}
        <div className="mt-10 border-t border-sand-200/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-charcoal-700">
          <p>© {currentYear} Hester Phillips. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] uppercase text-sage-600 tracking-widest">
              Nelson, New Zealand
            </span>
            <span className="text-sand-500">|</span>
            <span className="text-charcoal-700">SEO Optimized Portfolio</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
