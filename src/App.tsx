import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, ShieldAlert, Heart } from 'lucide-react';
import { ActiveTab } from './types';
import hesterPortrait from './assets/images/hester_portrait_1782270489913.jpg';

// Component Imports
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import ArtsTherapy from './components/ArtsTherapy';
import OpenFloor from './components/OpenFloor';
import Events from './components/Events';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedEventTitle, setSelectedEventTitle] = useState<string | undefined>(undefined);

  // SEO Schema.org structured data to feed search engine robots
  const seoSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Hester Phillips - Arts Therapy & Open Floor Movement",
    "image": hesterPortrait,
    "description": "Registered Arts Therapist (AThR) holding a clinical Master of Arts with First Class Honours, and accredited Open Floor Movement Teacher in Nelson, New Zealand. Providing trauma-informed art therapy, conscious dance meditation circles, and somatic healing.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Nelson",
      "addressRegion": "Nelson-Marlborough",
      "postalCode": "7010",
      "addressCountry": "NZ"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "-41.2706",
      "longitude": "173.2840"
    },
    "url": "https://hesterphillips.nz",
    "telephone": "+64-21-024-5893",
    "priceRange": "$$",
    "knowsAbout": [
      "Arts Therapy Nelson",
      "Conscious Dance New Zealand",
      "Open Floor Movement Meditation",
      "Trauma-Informed Arts Therapy",
      "Dance Therapy Nelson",
      "Somatic Trauma Regulation",
      "Expressive Therapies"
    ]
  };

  // Render correct tab/page with fade animations
  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return <Home setActiveTab={setActiveTab} />;
      case 'about':
        return <About />;
      case 'arts-therapy':
        return <ArtsTherapy />;
      case 'open-floor':
        return <OpenFloor />;
      case 'events':
        return (
          <Events 
            setActiveTab={setActiveTab} 
            setSelectedEventTitle={setSelectedEventTitle} 
          />
        );
      case 'testimonials':
        return <Testimonials />;
      case 'contact':
        return (
          <Contact 
            selectedEventTitle={selectedEventTitle} 
            setSelectedEventTitle={setSelectedEventTitle} 
          />
        );
      default:
        return <Home setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-sand-50 selection:bg-coral-200 selection:text-terracotta-800 relative overflow-x-hidden">
      
      {/* Background Organic Shapes from Vibrant Palette Design */}
      <div className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] bg-gradient-to-br from-coral-500 to-coral-100 opacity-20 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute bottom-[20%] left-[-100px] w-[500px] h-[500px] bg-gradient-to-tr from-sage-200 to-seafoam-500 opacity-15 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute top-[35%] left-[5%] w-[300px] h-[300px] bg-terracotta-500 opacity-10 rounded-full blur-3xl pointer-events-none z-0" />

      {/* Hidden SEO Keywords Block for Search Indexing */}
      <div className="sr-only" aria-hidden="true">
        <h2>SEO Optimization and Regional Metadata</h2>
        <p>Keywords: Arts Therapy Nelson, Conscious Dance New Zealand, Open Floor Movement Meditation, Trauma-Informed Arts Therapy, Dance Therapy Nelson, Somatic Dance, Nelson Art Therapist, Creative Therapy NZ, Clifton Terrace dance classes</p>
        <script type="application/ld+json">
          {JSON.stringify(seoSchema)}
        </script>
      </div>

      {/* Top reassuring banner */}
      <div className="bg-charcoal-900 text-white py-2 px-4 text-center text-[10px] uppercase font-mono tracking-widest flex items-center justify-center gap-4">
        <span className="flex items-center gap-1.5 text-sage-200">
          <Compass className="h-3.5 w-3.5" />
          Te Tauihu • Nelson, New Zealand
        </span>
        <span className="hidden sm:inline text-sand-500">|</span>
        <span className="hidden sm:flex items-center gap-1.5 text-coral-200">
          <Heart className="h-3.5 w-3.5 fill-coral-500/20" />
          ANZACATA Registered Therapist (AThR)
        </span>
      </div>

      {/* Main Header / Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main content wrapper with layout transition */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            id={`page-container-${activeTab}`}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer block */}
      <Footer setActiveTab={setActiveTab} />
      
    </div>
  );
}
