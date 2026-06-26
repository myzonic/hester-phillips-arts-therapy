import { motion } from 'motion/react';
import { Heart, Compass, CheckCircle, ShieldAlert, Sparkles, Paintbrush, ArrowRight, HelpCircle } from 'lucide-react';
import { IMAGES, ARTS_THERAPY_APPROACHES } from '../data';

export default function ArtsTherapy() {
  const faqList = [
    {
      q: "Do I need to be good at art or drawing?",
      a: "Absolutely not. Arts Therapy is focused entirely on the creative process, expression, and sensory experience, rather than producing a piece of art for exhibition. If you can squeeze clay, splash color, or scribble on paper, you can do arts therapy."
    },
    {
      q: "What actually happens in an Arts Therapy session?",
      a: "We start with a gentle check-in and grounding. Depending on what you are carrying, we might choose a sensory material—like soft clay to touch and squeeze, watercolor paint to express a fluid feeling, or sandplay to arrange small figures. We then explore the art together with curiosity and compassion, looking for the messages your subconscious has left."
    },
    {
      q: "How does it help with trauma and anxiety?",
      a: "Trauma and severe anxiety are stored in the subcortical, sensory parts of our brain and nervous system, which don't speak in verbal words. Through tactile materials like clay and fluid mediums like paint, we speak directly to these sensory levels, allowing stuck trauma or hyper-vigilance to release safely, bypassing logical filters."
    },
    {
      q: "Are the sessions confidential?",
      a: "Yes, completely. As a registered clinical member of ANZACATA, my practice is bound by strict confidentiality, ethical codes, secure note-keeping, and clinical supervision."
    }
  ];

  return (
    <div className="bg-sand-50 py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-terracotta-500">
            Registered Creative Arts Therapist • AThR
          </span>
          <h1 className="font-display text-4xl font-bold tracking-tight text-charcoal-900 sm:text-5xl mt-2">
            Clinical Creative Arts Therapy
          </h1>
          <p className="mt-4 text-base text-charcoal-700 leading-relaxed max-w-2xl mx-auto">
            Giving form to the unsaid, restoring calm to the nervous system, and transforming struggle into creative medicine through safe, sensory materials.
          </p>
        </div>

        {/* Studio Image & Therapeutic Context */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 mb-20">
          
          {/* Asymmetric Studio Frame */}
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 bg-coral-200/45 rounded-3xl transform -rotate-2 -z-10 blur-md" />
            <div className="overflow-hidden rounded-3xl border-4 border-white bg-white shadow-xl p-2.5">
              <img
                src={IMAGES.artsTherapyStudio}
                alt="Hester's comforting Arts Therapy studio with watercolor, clay and soft lighting"
                className="w-full aspect-4/3 object-cover rounded-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 rounded-xl bg-charcoal-800 p-4 text-white shadow-md text-left flex items-center gap-3 max-w-xs">
              <Paintbrush className="h-6 w-6 text-coral-500 shrink-0" />
              <p className="text-xs leading-relaxed font-sans">
                <strong>Expression over Exhibition:</strong> Letting the materials hold and speak what is too tender for verbal words.
              </p>
            </div>
          </div>

          {/* Core Philosophy & Practical Details */}
          <div className="lg:col-span-7 text-left flex flex-col space-y-6">
            <h2 className="font-display text-2xl font-bold text-charcoal-900 sm:text-3xl">
              Why Choose Creative Therapy?
            </h2>
            <p className="text-sm text-charcoal-700 leading-relaxed">
              When we experience emotional trauma, chronic stress, or grief, our logical minds can become overwhelmed or shut down. We might find ourselves &quot;stuck in our heads,&quot; repeating the same circles without relief.
            </p>
            <p className="text-sm text-charcoal-700 leading-relaxed font-semibold text-terracotta-600">
              Creative Arts Therapy uses sensory, expressive tools—clay, watercolor paint, sandplay, charcoal drawing, collage, and simple music—to bypass our rational armor and communicate directly with our nervous systems.
            </p>
            <p className="text-sm text-charcoal-700 leading-relaxed">
              This gentle, non-verbal approach creates an emotionally safe container. It allows hard memories or complicated feelings to be projected outward into the artwork, where we can inspect, hold, and gently re-organise them without being re-traumatised.
            </p>

            <div className="flex flex-col space-y-3 pt-2">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-sage-600">
                Clinical Specialisations:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-medium text-charcoal-700">
                <span className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-seafoam-500" /> Complex & developmental trauma
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-seafoam-500" /> Chronic anxiety & overwhelm
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-seafoam-500" /> Life transitions & grief
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-seafoam-500" /> Somatic boundary-building
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Pillars / Approaches Grid */}
        <section className="bg-white rounded-3xl border border-sand-200 p-8 sm:p-12 shadow-xs mb-20 text-left">
          <div className="border-b border-sand-100 pb-5 mb-8">
            <h3 className="font-display text-2xl font-bold text-charcoal-900">
              My Clinical Approaches
            </h3>
            <p className="text-xs text-charcoal-700 mt-1">
              Grounded in safe therapeutic relationships, neuroscience, and physical awareness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ARTS_THERAPY_APPROACHES.map((app, idx) => (
              <div key={idx} className="flex flex-col space-y-3 p-4 rounded-2xl bg-sand-50 border border-sand-100">
                <div className="h-10 w-10 rounded-full bg-coral-100 text-terracotta-600 flex items-center justify-center font-bold text-sm">
                  {idx + 1}
                </div>
                <h4 className="font-display text-base font-bold text-charcoal-900">{app.title}</h4>
                <p className="text-xs text-charcoal-700 leading-relaxed">{app.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Offerings: Individual & Small Circles */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 text-left">
          
          {/* Individual Sessions */}
          <div className="rounded-3xl border border-sand-200 bg-white p-8 shadow-xs hover:border-coral-200 transition-all flex flex-col justify-between">
            <div>
              <span className="rounded-full bg-coral-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-terracotta-700">
                Private Consultation
              </span>
              <h3 className="font-display text-xl font-bold text-charcoal-900 mt-4">
                Individual Clinical Sessions
              </h3>
              <p className="text-xs text-charcoal-700 mt-2.5 leading-relaxed">
                One-on-one sessions tailored specifically to your history, pace, and current therapeutic needs. Together, we co-create a safe physical container. We work in my private clinic space in Nelson, or via Zoom online for clients nationwide across New Zealand.
              </p>
              <ul className="mt-5 space-y-2 text-xs text-charcoal-700 font-medium">
                <li className="flex items-center gap-2">🌱 60 or 90-minute private sessions</li>
                <li className="flex items-center gap-2">🎨 Fully supplied clinical-grade art materials</li>
                <li className="flex items-center gap-2">💻 Zoom setup for secure remote sessions</li>
                <li className="flex items-center gap-2">🛡️ ANZACATA-approved clinical standards</li>
              </ul>
            </div>
            <div className="mt-8 pt-4 border-t border-sand-100">
              <p className="text-xs font-mono text-sage-600 mb-2">📍 Nelson Clinic / Remote Zoom</p>
              <p className="text-xs text-charcoal-700 font-semibold">Fees: $120 per 60 mins • Sliding scale available for hardships</p>
            </div>
          </div>

          {/* Therapeutic Circles */}
          <div className="rounded-3xl border border-sand-200 bg-white p-8 shadow-xs hover:border-seafoam-200 transition-all flex flex-col justify-between">
            <div>
              <span className="rounded-full bg-seafoam-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-seafoam-700">
                Closed Group Circles
              </span>
              <h3 className="font-display text-xl font-bold text-charcoal-900 mt-4">
                Therapeutic Art Circles
              </h3>
              <p className="text-xs text-charcoal-700 mt-2.5 leading-relaxed">
                Intimate closed groups of 6 to 8 participants. We journey over 6 to 8 weeks, creating a shared field of trust and validation. These sessions combine slow somatic movement with group art-making, exploring themes like boundaries, seasonal grief, and nervous system nourishment.
              </p>
              <ul className="mt-5 space-y-2 text-xs text-charcoal-700 font-medium">
                <li className="flex items-center gap-2">👥 Maximum 8 people for psychological safety</li>
                <li className="flex items-center gap-2">🍂 Seasonal day retreats in Nelson historic halls</li>
                <li className="flex items-center gap-2">🕊️ Guided non-judgmental group reflection</li>
                <li className="flex items-center gap-2">🏺 Focused clay and mixed media series</li>
              </ul>
            </div>
            <div className="mt-8 pt-4 border-t border-sand-100">
              <p className="text-xs font-mono text-sage-600 mb-2">📍 Clifton Terrace Hall / Fairfield House</p>
              <p className="text-xs text-charcoal-700 font-semibold">See &apos;Events&apos; page for active circles & dates</p>
            </div>
          </div>

        </section>

        {/* FAQs */}
        <section className="bg-sand-100 rounded-3xl border border-sand-200 p-8 sm:p-12 text-left mb-16">
          <h3 className="font-display text-2xl font-bold text-charcoal-900 mb-8 flex items-center gap-2.5">
            <HelpCircle className="h-6 w-6 text-coral-500" />
            Arts Therapy FAQs
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {faqList.map((faq, idx) => (
              <div key={idx} className="space-y-2">
                <h4 className="font-display text-base font-bold text-charcoal-900 flex items-start gap-2">
                  <span className="text-terracotta-500 font-mono">Q.</span>
                  {faq.q}
                </h4>
                <p className="text-xs text-charcoal-700 leading-relaxed pl-5">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
