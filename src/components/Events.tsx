import { useState } from 'react';
import { Sparkles, Calendar, MapPin, Clock, BadgeDollarSign, Compass, ArrowRight } from 'lucide-react';
import { EventItem, ActiveTab } from '../types';
import { UPCOMING_EVENTS } from '../data';

interface EventsProps {
  setActiveTab: (tab: ActiveTab) => void;
  setSelectedEventTitle: (title: string | undefined) => void;
}

export default function Events({ setActiveTab, setSelectedEventTitle }: EventsProps) {
  const [filter, setFilter] = useState<'all' | 'dance' | 'retreat' | 'workshop' | 'celebration'>('all');

  const filteredEvents = filter === 'all' 
    ? UPCOMING_EVENTS 
    : UPCOMING_EVENTS.filter(ev => ev.type === filter);

  const handleBookEvent = (event: EventItem) => {
    setSelectedEventTitle(event.title);
    setActiveTab('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categories = [
    { id: 'all', label: 'All Offerings' },
    { id: 'dance', label: 'Sunday Dances' },
    { id: 'retreat', label: 'Retreats' },
    { id: 'workshop', label: 'Workshops & Circles' },
    { id: 'celebration', label: 'Seasonal Celebrations' },
  ] as const;

  return (
    <div className="bg-sand-50 py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-terracotta-500">
            Nelson & Nationwide Aotearoa
          </span>
          <h1 className="font-display text-4xl font-bold tracking-tight text-charcoal-900 sm:text-5xl mt-2">
            Seasonal Offerings & Circles
          </h1>
          <p className="mt-4 text-base text-charcoal-700 leading-relaxed max-w-2xl mx-auto">
            Vibrant dances, deep-immersion art therapy circles, weekend retreats, and seasonal sound celebrations. Gather with us to breathe, paint, dance, and connect.
          </p>
        </div>

        {/* Dynamic Category Filtering */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`rounded-full px-5 py-2 text-sm font-medium tracking-wide transition-all duration-200 focus:outline-hidden ${
                filter === cat.id 
                  ? 'bg-terracotta-500 text-white shadow-xs' 
                  : 'bg-white border border-sand-200 text-charcoal-700 hover:border-coral-300 hover:bg-coral-50/55'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="group flex flex-col overflow-hidden rounded-3xl bg-white border border-sand-200 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 text-left"
            >
              {/* Event Image Banner */}
              <div className="relative h-60 w-full overflow-hidden">
                <img
                  src={event.imageUrl}
                  alt={event.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-102"
                  referrerPolicy="no-referrer"
                />
                
                {/* Event Type Ribbon */}
                <span className="absolute top-4 left-4 rounded-full bg-white/95 backdrop-blur-xs px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-terracotta-600 shadow-xs">
                  {event.type === 'dance' ? 'Movement Meditation' : event.type}
                </span>

                {event.featured && (
                  <span className="absolute top-4 right-4 rounded-full bg-coral-500 text-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider shadow-xs flex items-center gap-1">
                    <Sparkles className="h-3.5 w-3.5 fill-white/10" />
                    Featured
                  </span>
                )}
              </div>

              {/* Event Content Details */}
              <div className="flex flex-col justify-between flex-1 p-6">
                <div className="space-y-4">
                  
                  {/* Title */}
                  <h3 className="font-display text-xl font-bold text-charcoal-900 group-hover:text-terracotta-500 transition-colors">
                    {event.title}
                  </h3>

                  {/* Practical Row Badges */}
                  <div className="grid grid-cols-2 gap-y-3 gap-x-2 pt-1.5 text-xs text-charcoal-700 font-sans border-b border-sand-100 pb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-terracotta-500 shrink-0" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-seafoam-600 shrink-0" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 col-span-2">
                      <MapPin className="h-4 w-4 text-sage-500 shrink-0" />
                      <span className="truncate">{event.location}</span>
                    </div>
                  </div>

                  {/* Description text */}
                  <p className="text-xs text-charcoal-700 leading-relaxed">
                    {event.description}
                  </p>

                  {/* Detail details */}
                  {event.capacity && (
                    <p className="text-[11px] font-medium text-sage-600 font-mono">
                      🔒 Intake limit: {event.capacity} (Intimate group size for psychological safety)
                    </p>
                  )}

                </div>

                {/* Card CTA Footer */}
                <div className="mt-8 pt-4 border-t border-sand-100 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono uppercase text-sage-600 tracking-wider">Exchange</span>
                    <span className="text-xs font-bold text-terracotta-600 font-sans">{event.price}</span>
                  </div>
                  
                  <button
                    onClick={() => handleBookEvent(event)}
                    id={`events-list-book-${event.id}`}
                    className="flex items-center gap-1.5 rounded-full bg-charcoal-800 text-white hover:bg-terracotta-500 px-5 py-2.5 text-xs font-bold tracking-wider transition-colors focus:outline-hidden"
                  >
                    Enquire & Register
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Private Clinical / Online notice */}
        <section className="bg-sand-100 rounded-3xl border border-sand-200 p-8 sm:p-12 text-left">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-3">
              <span className="rounded-full bg-coral-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-terracotta-700">
                Nationwide Virtual Circle
              </span>
              <h3 className="font-display text-2xl font-bold text-charcoal-900 mt-2">
                Prefer Individual Therapy or Online consultation?
              </h3>
              <p className="text-xs text-charcoal-700 leading-relaxed max-w-2xl">
                Besides local group circles in Nelson, I offer tailored, private Creative Arts Therapy sessions online via a secure, confidential Zoom setup. I work with clients nationwide across Te Ika-a-Māui (North Island) and Te Waipounamu (South Island), and provide secure shipping of clinical material parcels if needed.
              </p>
            </div>
            <div className="md:col-span-4 flex justify-end">
              <button
                onClick={() => {
                  setSelectedEventTitle("Individual Private Therapy (Nelson / Zoom)");
                  setActiveTab('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                id="events-online-consult-btn"
                className="w-full sm:w-auto text-center rounded-full bg-white border border-sand-200 text-charcoal-800 hover:border-coral-300 px-6 py-3 text-sm font-bold tracking-wide transition-colors"
              >
                Book Private Session
              </button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
