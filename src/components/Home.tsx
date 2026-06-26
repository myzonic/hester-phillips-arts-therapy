import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, ArrowRight, Compass, Users, CheckCircle, Mail, Quote, Shield } from 'lucide-react';
import { ActiveTab } from '../types';
import { IMAGES, QUOTES, UPCOMING_EVENTS } from '../data';

interface HomeProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function Home({ setActiveTab }: HomeProps) {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [emailInput, setEmailInput] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Rotate quotes gently
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentQuoteIndex((prev) => (prev + 1) % QUOTES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setIsSubscribed(true);
      setEmailInput('');
      setTimeout(() => setIsSubscribed(false), 5000);
    }
  };

  const featuredEvents = UPCOMING_EVENTS.filter(ev => ev.featured).slice(0, 2);

  return (
    <div className="relative overflow-hidden">
      
      {/* SECTION 1: HERO CONTAINER (Asymmetric, flowing) */}
      <section className="relative px-4 py-12 sm:px-6 md:py-20 lg:px-8 bg-transparent">
        
        {/* Decorative organic fluid background glows */}
        <div className="absolute -top-10 -left-10 h-64 w-64 rounded-full bg-apricot-200/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-seafoam-200/25 blur-3xl pointer-events-none" />
        
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex max-w-max items-center gap-2 rounded-full bg-sage-500/10 text-sage-500 border border-sage-500/20 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest"
              >
                <Sparkles className="h-3 w-3 text-sage-500 fill-sage-500/10" />
                <span>Nurturing • Spacious • Transformative</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-serif text-5xl sm:text-6xl lg:text-[68px] leading-[1.15] text-charcoal-800 tracking-tight"
              >
                A sanctuary for <br />
                <span className="italic text-terracotta-500 font-normal">creative healing</span> <br />
                and movement.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-lg text-charcoal-800/80 leading-relaxed max-w-2xl"
              >
                Based in Nelson, New Zealand, I support trauma survivors and seekers through embodied practices that reconnect you with joy, creativity, and your unique potential.
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <button
                  onClick={() => setActiveTab('events')}
                  id="hero-cta-classes"
                  className="flex items-center gap-2 rounded-full bg-terracotta-500 px-8 py-4 font-display text-base font-bold tracking-wider text-white shadow-lg shadow-terracotta-500/20 transition-all duration-200 hover:bg-terracotta-600 hover:scale-105"
                >
                  Join a Dance or Class
                  <ArrowRight className="h-4.5 w-4.5" />
                </button>
                
                <button
                  onClick={() => setActiveTab('arts-therapy')}
                  id="hero-cta-therapy"
                  className="flex items-center gap-2 rounded-full bg-white border border-terracotta-500/20 px-8 py-4 font-display text-base font-bold tracking-wider text-charcoal-800 shadow-xs transition-all duration-200 hover:bg-sand-100"
                >
                  Explore Arts Therapy
                </button>
              </motion.div>

              {/* Credentials Badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap gap-x-6 gap-y-3 pt-6 border-t border-sand-200/50 text-xs font-semibold text-sage-600 font-sans"
              >
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-seafoam-500" />
                  First-Class clinical M.A. in Arts Therapy
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-coral-500" />
                  Accredited Open Floor Teacher
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-apricot-500" />
                  Trauma-Informed Facilitator since 2005
                </span>
              </motion.div>
            </div>

            {/* Right Asymmetric Image Layout */}
            <div className="lg:col-span-5 relative mt-6 lg:mt-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 overflow-hidden rounded-3xl bg-white p-3 shadow-xl border border-sand-200/40 glow-coral"
              >
                <img
                  src={IMAGES.heroDance}
                  alt="Expressive conscious dance gathering on a sunlit golden beach in Nelson, New Zealand"
                  className="w-full h-[320px] sm:h-[400px] object-cover rounded-2xl"
                  referrerPolicy="no-referrer"
                />
                
                {/* Embedded tag */}
                <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/90 backdrop-blur-md p-4 shadow-md border border-white/20">
                  <p className="font-serif text-sm italic text-charcoal-800">
                    &quot;We dance to remember the wild, beautiful landscape of being alive.&quot;
                  </p>
                  <p className="mt-1 font-display text-xs font-semibold text-terracotta-600 uppercase tracking-wider text-right">
                    — Conscious Dance Aotearoa
                  </p>
                </div>
              </motion.div>

              {/* Backing decorative shapes */}
              <div className="absolute -bottom-6 -left-6 h-36 w-36 rounded-full bg-apricot-500/20 -z-10 blur-xl" />
              <div className="absolute -top-6 -right-6 h-48 w-48 rounded-full bg-turquoise-500/10 -z-10 blur-2xl" />
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: THE PHILOSOPHY SLIDER */}
      <section className="bg-sand-100 py-10 border-y border-sand-200/50">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <div className="flex justify-center mb-3">
            <Quote className="h-8 w-8 text-coral-500 fill-coral-100" />
          </div>
          
          <div className="relative h-40 sm:h-28 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuoteIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
                className="absolute"
              >
                <p className="font-serif text-lg sm:text-xl md:text-2xl font-medium text-charcoal-800 italic leading-relaxed">
                  &quot;{QUOTES[currentQuoteIndex].text}&quot;
                </p>
                <p className="mt-2.5 font-display text-xs font-bold uppercase tracking-widest text-sage-600">
                  — {QUOTES[currentQuoteIndex].author}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-1.5 mt-4">
            {QUOTES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentQuoteIndex(idx)}
                className={`h-2 rounded-full transition-all duration-350 ${
                  currentQuoteIndex === idx ? 'w-6 bg-terracotta-500' : 'w-2 bg-sand-200'
                }`}
                aria-label={`Go to quote ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: THE TWIN PILLARS */}
      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto mb-14">
            <h2 className="font-display text-3xl font-bold tracking-tight text-charcoal-900 sm:text-4xl">
              Two Pathways, One Heart
            </h2>
            <p className="mt-4 text-base text-charcoal-700 leading-relaxed">
              My clinical therapy work and conscious movement offerings are woven from the same deep thread: a trust in your body&apos;s innate intelligence and creative wisdom to digest difficulties, regulate the nervous system, and blossom into true vitality.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            
            {/* Pillar A: Arts Therapy */}
            <motion.div
              whileHover={{ y: -5 }}
              className="group flex flex-col justify-between rounded-[40px] bg-white/60 backdrop-blur-sm border border-white/40 p-8 text-left transition-all duration-300 hover:shadow-2xl hover:shadow-black/5 glow-coral"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="rounded-full bg-coral-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-terracotta-600">
                    Clinical Practice
                  </span>
                  <div className="h-10 w-10 rounded-full bg-coral-200/50 flex items-center justify-center text-terracotta-500">
                    <Compass className="h-5 w-5" />
                  </div>
                </div>

                <h3 className="font-display text-2xl font-bold text-charcoal-900 group-hover:text-terracotta-600 transition-colors">
                  Creative Arts Therapy
                </h3>
                <p className="mt-3.5 text-sm text-charcoal-700 leading-relaxed">
                  Deeply clinical yet wonderfully soulful. As an ANZACATA registered therapist holding a first-class Master&apos;s degree, I support individuals and small circles to safely work with anxiety, trauma memories, life transitions, and grief. Using clay, paint, sandplay, and gentle movement, we translate the unspoken into profound therapeutic healing.
                </p>

                <ul className="mt-6 space-y-2.5">
                  {[
                    "Gentle trauma-informed regulation",
                    "No prior artistic skill required",
                    "Confidential clinical assessment & supervision",
                    "Nelson clinic or Zoom online NZ-wide"
                  ].map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs font-medium text-charcoal-700">
                      <Heart className="h-3.5 w-3.5 text-coral-500 fill-coral-100" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-sand-200/50 flex items-center justify-between">
                <button
                  onClick={() => setActiveTab('arts-therapy')}
                  className="flex items-center gap-1.5 font-display text-sm font-bold text-terracotta-500 group-hover:text-terracotta-600"
                  id="home-pillars-arts-link"
                >
                  Learn About Arts Therapy
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <span className="text-xs font-mono text-sage-600">Individual & Circles</span>
              </div>
            </motion.div>

            {/* Pillar B: Open Floor Movement */}
            <motion.div
              whileHover={{ y: -5 }}
              className="group flex flex-col justify-between rounded-[40px] bg-sage-500 p-8 text-left transition-all duration-300 hover:shadow-2xl shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="rounded-full bg-white/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                    Somatic Movement
                  </span>
                  <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center text-white">
                    <Users className="h-5 w-5" />
                  </div>
                </div>

                <h3 className="font-display text-2xl font-bold text-white transition-colors">
                  Open Floor Movement Meditation
                </h3>
                <p className="mt-3.5 text-sm text-white/90 leading-relaxed">
                  A lively, mindful, and restorative conscious dance practice. No choreography, no steps to memorize, and no way to do it wrong. Accredited as a teacher since the methodology’s inception, I guide classes in Nelson with vibrant world music, prompting physical somatic exploration to release mental strain, soothe distress, and foster community connection.
                </p>

                <ul className="mt-6 space-y-2.5">
                  {[
                    "Release stress and quiet the busy mind",
                    "Strengthen physical body-intelligence",
                    "Supportive group community of conscious dance",
                    "Classes held weekly in Clifton Terrace, Nelson"
                  ].map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs font-medium text-white/95">
                      <Heart className="h-3.5 w-3.5 text-white fill-white/20" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-white/20 flex items-center justify-between">
                <button
                  onClick={() => setActiveTab('open-floor')}
                  className="flex items-center gap-1.5 font-display text-sm font-bold text-white hover:text-white/80"
                  id="home-pillars-of-link"
                >
                  Explore Open Floor Movement
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <span className="text-xs font-mono text-white/80">Weekly & Seasonal</span>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* SECTION 4: MEET HESTER BLOCK */}
      <section className="bg-sand-100 py-16 md:py-20 relative overflow-hidden">
        
        {/* Subtle decorative native leaf background shape simulation */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-sage-100/30 rounded-full blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            
            {/* Bio Image */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-coral-200 to-apricot-200 rounded-3xl transform rotate-3 -z-10" />
                <div className="overflow-hidden rounded-3xl border-4 border-white bg-white shadow-lg p-2 max-w-sm">
                  <img
                    src={IMAGES.hesterPortrait}
                    alt="Hester Phillips, warm and friendly arts therapist and open floor movement teacher in Nelson"
                    className="w-full aspect-square object-cover rounded-2xl"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

            {/* Bio Short Text */}
            <div className="lg:col-span-7 flex flex-col space-y-5 text-left">
              <span className="font-mono text-xs uppercase tracking-widest text-sage-600 font-bold">
                About Your Guide
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-charcoal-900 sm:text-4xl">
                A Safe Vessel for Somatic Change & Wild Play
              </h2>
              <p className="text-sm text-charcoal-700 leading-relaxed">
                Hello. I have been practicing as a movement teacher and facilitator since 2005. I hold a first-class Master of Arts in Clinical Arts Therapy from Whitecliffe, and are clinically registered with ANZACATA.
              </p>
              <p className="text-sm text-charcoal-700 leading-relaxed">
                As a co-founder and director of <strong>Conscious Dance Aotearoa</strong>, I have dedicated decades to fostering clean, safe environments where people can drop their masks and return to their bones. My approach is warm, lively, and trauma-informed—anchoring spiritual and clinical practices in earthy, practical New Zealand soil.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 text-xs">
                <div className="flex items-start gap-2">
                  <Shield className="h-5 w-5 text-terracotta-500 shrink-0" />
                  <div>
                    <h4 className="font-bold text-charcoal-800">Trauma-Informed & Safe</h4>
                    <p className="text-charcoal-700 mt-0.5">Gentle, safe boundaries for nervous system integration.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Users className="h-5 w-5 text-seafoam-600 shrink-0" />
                  <div>
                    <h4 className="font-bold text-charcoal-800">Community Centered</h4>
                    <p className="text-charcoal-700 mt-0.5">Fostering strong relationships across Nelson region.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => setActiveTab('about')}
                  id="home-meet-about-link"
                  className="inline-flex items-center gap-2 rounded-full bg-sand-200 hover:bg-sand-500 hover:text-white px-6 py-2.5 font-display text-sm font-bold tracking-wide text-charcoal-800 transition-colors"
                >
                  Read Hester&apos;s Full Story
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: UPCOMING OFFERINGS PREVIEW */}
      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
            <div className="text-left">
              <span className="font-mono text-xs uppercase tracking-widest text-terracotta-500 font-bold">
                Nelson & Solstice Celebrations
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-charcoal-900 mt-1 sm:text-4xl">
                Upcoming Somatic Gatherings
              </h2>
            </div>
            <button
              onClick={() => setActiveTab('events')}
              id="home-events-view-all"
              className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-terracotta-500 hover:text-terracotta-600 border-b-2 border-coral-200 pb-0.5 transition-colors"
            >
              View All 2026 Offerings
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {featuredEvents.map((event) => (
              <div
                key={event.id}
                className="group flex flex-col overflow-hidden rounded-3xl bg-sand-50 border border-sand-200 transition-all duration-200 hover:shadow-lg hover:-translate-y-1"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    src={event.imageUrl}
                    alt={event.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-102"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-white/95 backdrop-blur-xs px-3 py-1 text-xs font-bold uppercase tracking-wider text-terracotta-600 shadow-xs">
                    {event.type === 'dance' ? 'Movement Meditation' : event.type}
                  </span>
                </div>
                <div className="flex flex-col justify-between flex-1 p-6 text-left">
                  <div>
                    <p className="text-xs font-bold text-sage-600 font-mono tracking-wide">{event.date} • {event.time}</p>
                    <h3 className="font-display text-xl font-bold text-charcoal-900 mt-2 group-hover:text-terracotta-500 transition-colors">
                      {event.title}
                    </h3>
                    <p className="mt-2.5 text-xs text-charcoal-700 leading-relaxed line-clamp-3">
                      {event.description}
                    </p>
                    <p className="mt-3 text-xs font-semibold text-charcoal-800 font-sans">
                      📍 {event.location}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-sand-200/50 flex items-center justify-between">
                    <span className="text-xs font-bold text-terracotta-600">{event.price}</span>
                    <button
                      onClick={() => setActiveTab('events')}
                      className="rounded-full bg-charcoal-800 text-white hover:bg-terracotta-500 px-4.5 py-2 text-xs font-bold tracking-wider transition-colors"
                      id={`home-event-book-${event.id}`}
                    >
                      Enquire & Book
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: NEWSLETTER SIGNUP (Elegant Sand Sanctuary) */}
      <section className="bg-sand-100 py-16 border-t border-sand-200">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="relative rounded-3xl bg-white border border-sand-200 p-8 sm:p-12 shadow-lg overflow-hidden glow-seafoam">
            
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-seafoam-100/30 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-coral-100/30 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-seafoam-50 text-seafoam-600">
                <Mail className="h-6 w-6" />
              </div>
              
              <h2 className="font-display text-2xl font-bold tracking-tight text-charcoal-900 sm:text-3xl">
                Join the Nelson Somatic Community Newsletter
              </h2>
              <p className="text-xs text-charcoal-700 leading-relaxed">
                Receive occasional beautifully composed newsletters about New Zealand conscious dance events, seasonal reflections, therapeutic arts invitations, and somatic resources. No spam. Just creative inspiration.
              </p>

              <AnimatePresence mode="wait">
                {!isSubscribed ? (
                  <motion.form
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubscribe}
                    className="mt-6 flex flex-col sm:flex-row gap-2 max-w-md mx-auto"
                    id="newsletter-form"
                  >
                    <input
                      type="email"
                      required
                      placeholder="Your email address..."
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      className="w-full rounded-full border border-sand-200 bg-sand-50/50 px-5 py-3 text-sm placeholder-charcoal-700 focus:border-seafoam-500 focus:bg-white focus:outline-hidden"
                    />
                    <button
                      type="submit"
                      id="newsletter-submit-btn"
                      className="whitespace-nowrap rounded-full bg-seafoam-600 hover:bg-seafoam-700 text-white px-7 py-3 text-sm font-bold tracking-wide transition-all duration-200"
                    >
                      Subscribe
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-2xl bg-seafoam-100/60 p-4 border border-seafoam-200 max-w-md mx-auto"
                  >
                    <p className="text-sm font-bold text-seafoam-700">
                      🌿 Thank you for connecting!
                    </p>
                    <p className="text-xs text-charcoal-700 mt-1">
                      An invitation to subscribe has been simulated successfully. Welcome to the circle!
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Subtle bottom decorative text from Vibrant Palette */}
      <div className="relative py-12 flex justify-center overflow-hidden select-none pointer-events-none">
        <span className="text-[55px] sm:text-[85px] md:text-[105px] font-serif font-black text-terracotta-500/5 tracking-wider uppercase text-center block whitespace-nowrap">
          JOYFUL EMERGENCE
        </span>
      </div>

    </div>
  );
}
