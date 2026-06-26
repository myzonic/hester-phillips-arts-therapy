import { motion } from 'motion/react';
import { Quote, Sparkles, Heart, Users, MessageSquare } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  return (
    <div className="bg-sand-50 py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-seafoam-600">
            Voices from the Circle • Nelson
          </span>
          <h1 className="font-display text-4xl font-bold tracking-tight text-charcoal-900 sm:text-5xl mt-2">
            Shared Journeys
          </h1>
          <p className="mt-4 text-base text-charcoal-700 leading-relaxed max-w-2xl mx-auto">
            Read the heartfelt stories of individuals who have entered my clinical studio, moved on our dance floors, and reclaimed their somatic healing and creative power.
          </p>
        </div>

        {/* Testimonials Grid (Masonry-like layout using standard CSS Columns or asymmetric grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {TESTIMONIALS.map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={item.id}
                className={`relative rounded-3xl p-8 text-left transition-all duration-200 hover:-translate-y-1 shadow-sm border ${
                  isEven 
                    ? 'bg-white border-sand-200 glow-coral' 
                    : 'bg-seafoam-50/70 border-seafoam-100 glow-seafoam'
                }`}
              >
                {/* Large decorative quote mark in background */}
                <Quote className={`absolute top-6 right-6 h-12 w-12 opacity-10 pointer-events-none ${
                  isEven ? 'text-coral-500' : 'text-seafoam-600'
                }`} />

                <div className="space-y-4">
                  {/* Decorative stars indicating safety */}
                  <div className="flex gap-1 text-coral-500">
                    <Heart className="h-4.5 w-4.5 fill-coral-100" />
                    <Heart className="h-4.5 w-4.5 fill-coral-100 animate-pulse" />
                    <Heart className="h-4.5 w-4.5 fill-coral-100" />
                  </div>

                  {/* Quote Text */}
                  <p className="font-serif text-sm sm:text-base text-charcoal-800 italic leading-relaxed">
                    &quot;{item.quote}&quot;
                  </p>

                  {/* Author and Role footer */}
                  <div className="pt-4 border-t border-sand-100/60 flex items-center justify-between">
                    <div>
                      <h4 className="font-display text-sm font-bold text-charcoal-900">
                        {item.author}
                      </h4>
                      {item.location && (
                        <p className="text-[10px] font-mono text-sage-600 uppercase tracking-widest mt-0.5">
                          📍 {item.location}, NZ
                        </p>
                      )}
                    </div>

                    {item.context && (
                      <span className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                        isEven 
                          ? 'bg-coral-100/50 text-terracotta-600' 
                          : 'bg-seafoam-100/60 text-seafoam-700'
                      }`}>
                        {item.context}
                      </span>
                    )}
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Closing trust block */}
        <section className="bg-white rounded-3xl border border-sand-200 p-8 sm:p-12 text-center max-w-4xl mx-auto relative overflow-hidden">
          {/* Subtle backgrounds */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-apricot-100/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-coral-100/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-4">
            <div className="flex justify-center">
              <MessageSquare className="h-8 w-8 text-coral-500" />
            </div>
            <h3 className="font-display text-xl font-bold text-charcoal-900">
              Your Safety and Anonymity Are Respected
            </h3>
            <p className="text-xs text-charcoal-700 leading-relaxed max-w-2xl mx-auto">
              Testimonials are shared with the explicit informed consent of clients, with names altered where necessary to preserve confidentiality. In my clinical Arts Therapy practice, keeping your identity, history, and therapeutic process private is an absolute professional mandate.
            </p>
          </div>
        </section>

      </div>
    </div>
  );
}
