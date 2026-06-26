import { motion } from 'motion/react';
import { Award, BookOpen, Heart, Users, MapPin, CheckCircle, Quote, Shield } from 'lucide-react';
import { IMAGES } from '../data';

export default function About() {
  const qualifications = [
    {
      title: "Master of Arts in Arts Therapy (First Class Honours)",
      institution: "Whitecliffe College of Arts & Design, Auckland",
      detail: "Clinical qualification focusing on neuro-somatic regulation, trauma recovery, and creative expression as non-verbal therapeutic interventions."
    },
    {
      title: "Accredited Open Floor Movement Teacher",
      institution: "Open Floor International",
      detail: "Certified somatic movement meditation practitioner. Trained directly under the founders in mindfulness-in-motion."
    },
    {
      title: "ANZACATA Registered Creative Arts Therapist",
      institution: "Australian, New Zealand and Asian Creative Arts Therapies Association",
      detail: "Professional registration (AThR) maintaining strict ethical codes, continuous clinical supervision, and ongoing professional development."
    },
    {
      title: "Co-founder & Director",
      institution: "Conscious Dance Aotearoa",
      detail: "Leading national conscious dance initiatives and seasonal retreats supporting healthy community culture and embodied leadership since 2005."
    }
  ];

  return (
    <div className="bg-sand-50 py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-terracotta-500">
            Nelson, New Zealand • Established 2005
          </span>
          <h1 className="font-display text-4xl font-bold tracking-tight text-charcoal-900 sm:text-5xl mt-2">
            Meet Hester Phillips
          </h1>
          <p className="mt-4 text-base text-charcoal-700 leading-relaxed italic">
            &quot;My passion is to walk with people as they turn toward the medicine of their own bodies, reclaiming the joyful, messy, transformative landscape of authentic creativity.&quot;
          </p>
        </div>

        {/* Hero Bio Asymmetric Grid */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 mb-20">
          
          {/* Portrait Column */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-md">
              <div className="absolute inset-0 bg-gradient-to-tr from-coral-200 to-sage-200 rounded-3xl transform rotate-2 -z-10" />
              <div className="overflow-hidden rounded-3xl border-4 border-white bg-white shadow-xl p-2.5">
                <img
                  src={IMAGES.hesterPortrait}
                  alt="Hester Phillips - Arts Therapist & Movement Teacher"
                  className="w-full aspect-square object-cover rounded-2xl"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* Overlay Location Badge */}
              <div className="absolute -bottom-4 -right-4 rounded-2xl bg-white px-4 py-2 shadow-md border border-sand-100 flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-terracotta-500" />
                <span className="text-xs font-bold text-charcoal-900">Nelson Sanctuary, NZ</span>
              </div>
            </div>

            {/* Quick Accreditation Box */}
            <div className="mt-10 w-full max-w-md rounded-2xl bg-white border border-sand-200 p-6 shadow-sm">
              <h3 className="font-display text-sm font-bold text-charcoal-800 uppercase tracking-wider mb-4 border-b border-sand-100 pb-2 flex items-center gap-2">
                <Award className="h-4.5 w-4.5 text-coral-500" />
                Professional Affiliations
              </h3>
              <ul className="space-y-3 text-xs text-charcoal-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="h-4 w-4 text-seafoam-500 shrink-0 mt-0.5" />
                  <span><strong>ANZACATA</strong> Registered Clinical Member (AThR)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="h-4 w-4 text-seafoam-500 shrink-0 mt-0.5" />
                  <span><strong>Open Floor International</strong> Registered Teacher</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="h-4 w-4 text-seafoam-500 shrink-0 mt-0.5" />
                  <span><strong>Wild Grace</strong> Somatic Dance Association NZ</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Biography Text Column */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
            <h2 className="font-display text-2xl font-bold text-charcoal-900 sm:text-3xl">
              Bridging Clinical Mastery with Somatic Liberation
            </h2>
            
            <p className="text-sm text-charcoal-700 leading-relaxed">
              My journey with conscious movement began in the early 2000s, but my fascination with how the human body processes emotional experience is lifelong. I have been active as a movement facilitator and community organiser in Nelson since 2005. During this time, I co-founded and continue to serve as a director of <strong>Conscious Dance Aotearoa</strong>, helping establish the vibrant, trauma-aware dance culture of New Zealand.
            </p>

            <p className="text-sm text-charcoal-700 leading-relaxed">
              Recognising that verbal therapy alone can sometimes struggle to untangle deeply embedded trauma, I pursued rigorous academic training. I completed my <strong>Master of Arts in Arts Therapy with First Class Honours</strong>. This clinical background allows me to merge the latest neuroscience, developmental psychology, and somatic regulation with the expressive freedom of watercolor, clay, sandplay, and free movement.
            </p>

            <p className="text-sm text-charcoal-700 leading-relaxed font-semibold text-terracotta-600">
              My specialization lies in supporting trauma survivors, people experiencing severe anxiety, and those navigating life transitions. I work with a gentle, slow pace that respects the wisdom of your nervous system.
            </p>

            <div className="bg-coral-50/50 rounded-2xl border border-coral-100 p-5 mt-4">
              <p className="font-serif text-sm italic text-charcoal-800 leading-relaxed">
                &quot;I do not view clinical therapy and free movement as separate paths. One builds the internal safety and self-compassion required to explore our depths; the other provides the celebration, wild joy, and communal support needed to integrate those insights back into life.&quot;
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-apricot-100 p-2 text-apricot-600">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-charcoal-900">Trauma-Informed</h4>
                  <p className="text-xs text-charcoal-700 mt-1">Grounding and safety boundaries based in somatic science.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-seafoam-100 p-2 text-seafoam-600">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-charcoal-900">Whānau & Community</h4>
                  <p className="text-xs text-charcoal-700 mt-1">Believing that healing is relational and blossoms in community.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Credentials / Experience Grid */}
        <section className="bg-white rounded-3xl border border-sand-200 p-8 sm:p-12 shadow-xs">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-sand-100 pb-6 mb-8 gap-4">
            <div className="text-left">
              <h3 className="font-display text-2xl font-bold text-charcoal-900">
                Credentials & Frameworks
              </h3>
              <p className="text-xs text-charcoal-700 mt-1">
                The solid ground of education and practice that supports our work together.
              </p>
            </div>
            <span className="flex items-center gap-1.5 rounded-full bg-sage-50 px-3 py-1 text-xs font-mono font-semibold text-sage-600">
              <BookOpen className="h-4 w-4" />
              Clinical & Somatic Foundations
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            {qualifications.map((qual, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl bg-sand-50/50 hover:bg-sand-50 border border-sand-200 p-6 transition-all"
              >
                <div className="absolute top-6 left-6 h-8 w-8 rounded-full bg-coral-100 text-terracotta-600 flex items-center justify-center font-bold text-sm">
                  {idx + 1}
                </div>
                <div className="pl-11">
                  <h4 className="font-display text-base font-bold text-charcoal-900">
                    {qual.title}
                  </h4>
                  <p className="text-xs font-semibold text-sage-600 mt-1">
                    {qual.institution}
                  </p>
                  <p className="text-xs text-charcoal-700 mt-2.5 leading-relaxed">
                    {qual.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
