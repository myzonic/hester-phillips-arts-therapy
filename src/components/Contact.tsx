import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Compass, Shield, Sparkles, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { EnquirySubmission } from '../types';

interface ContactProps {
  selectedEventTitle?: string;
  setSelectedEventTitle: (title: string | undefined) => void;
}

export default function Contact({ selectedEventTitle, setSelectedEventTitle }: ContactProps) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<'arts-therapy' | 'open-floor' | 'event-booking' | 'general'>('general');
  const [message, setMessage] = useState('');

  // If a selected event was passed down, adjust the service choice automatically
  useEffect(() => {
    if (selectedEventTitle) {
      setService('event-booking');
      setMessage(`Hello Hester, I would like to register/enquire about "${selectedEventTitle}". Please send me details on how to book.`);
    }
  }, [selectedEventTitle]);

  const handleClearEvent = () => {
    setSelectedEventTitle(undefined);
    setMessage('');
    setService('general');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);
    
    // Simulate API delay
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      
      // Save submission to localStorage for persistence
      const submission: EnquirySubmission = {
        name,
        email,
        phone,
        serviceInterest: service,
        message,
        submittedAt: new Date().toISOString()
      };
      
      const existing = JSON.parse(localStorage.getItem('hester_enquiries') || '[]');
      existing.push(submission);
      localStorage.setItem('hester_enquiries', JSON.stringify(existing));

      // Reset form fields
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setSelectedEventTitle(undefined);
    }, 1500);
  };

  return (
    <div className="bg-sand-50 py-12 md:py-20 text-left">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-terracotta-500">
            Nelson Sanctuary & Online Nationwide
          </span>
          <h1 className="font-display text-4xl font-bold tracking-tight text-charcoal-900 sm:text-5xl mt-2">
            Connect with Hester
          </h1>
          <p className="mt-4 text-base text-charcoal-700 leading-relaxed max-w-xl mx-auto">
            Ready to explore? Submit an enquiry for clinical Arts Therapy, Open Floor dances, event registrations, or a free initial chat.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Practice Info */}
          <div className="lg:col-span-5 flex flex-col space-y-8">
            
            <div className="rounded-3xl bg-white border border-sand-200 p-8 shadow-sm space-y-6">
              <h3 className="font-display text-lg font-bold text-charcoal-900 border-b border-sand-100 pb-2">
                Sanctuary Context
              </h3>
              
              <ul className="space-y-5 text-sm text-charcoal-700">
                <li className="flex items-start gap-3.5">
                  <MapPin className="h-5 w-5 text-terracotta-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-charcoal-900 leading-tight">Nelson Clinic Location</h4>
                    <p className="mt-1">Private studio clinic based in Nelson South (near central city). Fully stocked with tactile arts media.</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Mail className="h-5 w-5 text-seafoam-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-charcoal-900 leading-tight">Email Correspondence</h4>
                    <p className="mt-1">hester@hesterphillips.nz</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Phone className="h-5 w-5 text-apricot-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-charcoal-900 leading-tight">Phone & Mobile</h4>
                    <p className="mt-1">+64 21 024 5893</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Practice Info Badge */}
            <div className="rounded-3xl bg-coral-50/70 border border-coral-100 p-8 space-y-5">
              <h4 className="font-display text-sm font-bold text-terracotta-600 uppercase tracking-wider flex items-center gap-1.5">
                <Compass className="h-4.5 w-4.5 text-coral-500" />
                Individual Consultation Rates
              </h4>
              <p className="text-xs text-charcoal-700 leading-relaxed">
                Standard private Arts Therapy sessions are priced at <strong>$120 per hour</strong>. All quality clinical arts supplies (clay, paint, mixed media) are fully provided.
              </p>
              <div className="flex gap-2.5 items-start text-xs text-charcoal-700 font-sans">
                <Shield className="h-4.5 w-4.5 text-coral-500 shrink-0 mt-0.5" />
                <p>
                  <strong>Sliding Scale:</strong> Limited subsidized spaces are kept open for trauma survivors, community workers, and students. Please let me know in your message if you require a sliding scale.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Contact/Booking Form */}
          <div className="lg:col-span-7">
            
            <div className="rounded-3xl bg-white border border-sand-200 p-8 sm:p-10 shadow-lg relative overflow-hidden">
              <AnimatePresence mode="wait">
                {!formSubmitted ? (
                  <motion.div
                    key="form-entry"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <h3 className="font-display text-xl font-bold text-charcoal-900 mb-6 flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-coral-500" />
                      Send an Enquiry
                    </h3>

                    {/* Preselected Event Notice Banner */}
                    {selectedEventTitle && (
                      <div className="mb-6 rounded-2xl bg-coral-50 border border-coral-200 p-4 flex items-start justify-between gap-3 animate-fade-in">
                        <div className="flex items-start gap-2 text-xs">
                          <AlertCircle className="h-4.5 w-4.5 text-terracotta-500 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-bold text-charcoal-900">Enquiring for specific event:</p>
                            <p className="text-charcoal-700 font-medium mt-0.5 italic">&quot;{selectedEventTitle}&quot;</p>
                          </div>
                        </div>
                        <button
                          onClick={handleClearEvent}
                          className="text-[10px] font-bold uppercase tracking-wider text-terracotta-600 hover:text-terracotta-700 hover:underline bg-white/70 border border-coral-200 rounded-md px-2 py-0.5"
                        >
                          Clear
                        </button>
                      </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5" id="enquiry-form">
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Name */}
                        <div>
                          <label className="block text-xs font-bold text-charcoal-800 uppercase tracking-wider mb-2">
                            Your Name *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Hester Phillips..."
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full rounded-xl border border-sand-200 bg-sand-50/50 px-4 py-3 text-sm focus:border-coral-500 focus:bg-white focus:outline-hidden"
                          />
                        </div>

                        {/* Phone */}
                        <div>
                          <label className="block text-xs font-bold text-charcoal-800 uppercase tracking-wider mb-2">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            placeholder="e.g. +64 21 000 000"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full rounded-xl border border-sand-200 bg-sand-50/50 px-4 py-3 text-sm focus:border-coral-500 focus:bg-white focus:outline-hidden"
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-xs font-bold text-charcoal-800 uppercase tracking-wider mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="your.email@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full rounded-xl border border-sand-200 bg-sand-50/50 px-4 py-3 text-sm focus:border-coral-500 focus:bg-white focus:outline-hidden"
                        />
                      </div>

                      {/* Service Dropdown */}
                      <div>
                        <label className="block text-xs font-bold text-charcoal-800 uppercase tracking-wider mb-2">
                          Service of Interest
                        </label>
                        <select
                          value={service}
                          onChange={(e) => setService(e.target.value as any)}
                          className="w-full rounded-xl border border-sand-200 bg-sand-50/50 px-4 py-3 text-sm focus:border-coral-500 focus:bg-white focus:outline-hidden"
                        >
                          <option value="general">General Consultation Enquiry</option>
                          <option value="arts-therapy">Individual Arts Therapy (1:1)</option>
                          <option value="open-floor">Sunday Open Floor Movement Meditation</option>
                          <option value="event-booking">Workshop, Circle, or Retreat Booking</option>
                        </select>
                      </div>

                      {/* Message */}
                      <div>
                        <label className="block text-xs font-bold text-charcoal-800 uppercase tracking-wider mb-2">
                          Your Message / Intentions *
                        </label>
                        <textarea
                          required
                          rows={4}
                          placeholder="Tell me a bit about what you are seeking or carrying, or list any specific questions..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="w-full rounded-xl border border-sand-200 bg-sand-50/50 px-4 py-3 text-sm focus:border-coral-500 focus:bg-white focus:outline-hidden"
                        />
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        id="contact-form-submit-btn"
                        className="w-full flex items-center justify-center gap-2 rounded-full bg-terracotta-500 hover:bg-terracotta-600 disabled:bg-sand-300 text-white py-3.5 font-display text-sm font-bold tracking-wider uppercase transition-colors"
                      >
                        {isSubmitting ? (
                          <span>Sending Enquiry...</span>
                        ) : (
                          <>
                            <span>Send Secure Enquiry</span>
                            <Send className="h-4 w-4" />
                          </>
                        )}
                      </button>

                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success-card"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8 space-y-6"
                  >
                    <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-seafoam-100 text-seafoam-600 shadow-xs">
                      <CheckCircle2 className="h-10 w-10" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-2xl font-bold text-charcoal-900">
                        🌿 Enquiry Received Warmly
                      </h3>
                      <p className="text-xs text-charcoal-700 max-w-md mx-auto leading-relaxed">
                        Thank you for reaching out, your message has been safely saved locally. Hester reviews enquiries with complete clinical confidentiality and will respond to your email shortly.
                      </p>
                    </div>

                    <button
                      onClick={() => setFormSubmitted(false)}
                      id="contact-success-reset-btn"
                      className="rounded-full bg-sand-200 hover:bg-sand-300 px-6 py-2.5 text-xs font-bold tracking-wide text-charcoal-800 transition-colors"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
