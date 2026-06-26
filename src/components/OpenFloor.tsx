import { motion } from 'motion/react';
import { Heart, Compass, Users, Sparkles, Footprints, Music, Sun, ArrowRight } from 'lucide-react';
import { IMAGES, OPEN_FLOOR_CONCEPTS } from '../data';

export default function OpenFloor() {
  const guidelines = [
    {
      title: "No Steps, No Choreography",
      detail: "There are no steps to memorize and no way to do it wrong. You are invited to move exactly as you are—whether that means dancing dynamically, shaking, or sitting in gentle stillness."
    },
    {
      title: "Barefoot or Indoor Shoes",
      detail: "We dance barefoot to feel the direct contact with the earth, building grounding. If you require foot support, soft-soled clean indoor-only shoes are welcome."
    },
    {
      title: "Mindful Silence",
      detail: "The dance floor is a space of non-verbal exploration. We leave conversation outside the room, letting our bodies do the talking and reserving voices for the opening and closing circles."
    },
    {
      title: "All Bodies & Levels are Welcome",
      detail: "No previous dance experience is required. Every age, physical ability, fitness level, and background is held with respect and safety in our community container."
    }
  ];

  return (
    <div className="bg-sand-50 py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-seafoam-600">
            Somatic Movement Meditation • Conscious Dance
          </span>
          <h1 className="font-display text-4xl font-bold tracking-tight text-charcoal-900 sm:text-5xl mt-2">
            Open Floor Movement Meditation
          </h1>
          <p className="mt-4 text-base text-charcoal-700 leading-relaxed max-w-2xl mx-auto">
            A lively, mindful, and restorative conscious dance practice designed to release stress, settle the busy mind, and awaken your physical, emotional, and soulful vitality.
          </p>
        </div>

        {/* Studio Image & Somatic Context */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 mb-20">
          
          {/* Asymmetric Studio Frame */}
          <div className="lg:col-span-5 relative order-last lg:order-first">
            <div className="absolute inset-0 bg-seafoam-200/40 rounded-3xl transform rotate-2 -z-10 blur-md" />
            <div className="overflow-hidden rounded-3xl border-4 border-white bg-white shadow-xl p-2.5">
              <img
                src={IMAGES.openFloorStudio}
                alt="Mindful dancers moving expressively in Open Floor studio with warm sunlit wooden floor"
                className="w-full aspect-4/3 object-cover rounded-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 rounded-xl bg-charcoal-800 p-4 text-white shadow-md text-left flex items-center gap-3 max-w-xs">
              <Footprints className="h-6 w-6 text-seafoam-500 shrink-0" />
              <p className="text-xs leading-relaxed font-sans">
                <strong>The Wisdom of the Bones:</strong> Awakening physical resources to anchor the mind and express the soul.
              </p>
            </div>
          </div>

          {/* Somatic Movement Philosophy */}
          <div className="lg:col-span-7 text-left flex flex-col space-y-6">
            <h2 className="font-display text-2xl font-bold text-charcoal-900 sm:text-3xl">
              Moving What is Stuck, Celebrating What is Whole
            </h2>
            <p className="text-sm text-charcoal-700 leading-relaxed">
              Open Floor is an international school of somatic movement and meditation. It is an inquiry-based practice, meaning we use our physical movement to ask: <em>How can we stay grounded when life is turbulent? How do we open our hearts when we feel guarded? How do we move with grief and invite joy?</em>
            </p>
            <p className="text-sm text-charcoal-700 leading-relaxed font-semibold text-seafoam-600">
              In a typical class, we move to a beautifully composed, eclectic wave of global music—from ambient soundscapes and acoustic folk to deep electronic beats. I offer gentle, evocative verbal prompts to focus your awareness on somatic resources.
            </p>
            <p className="text-sm text-charcoal-700 leading-relaxed">
              By moving what is present in our bodies, we discharge stress, quiet the default mode network of the brain, build emotional resilience, and access the nourishing current of our creative life force.
            </p>

            <div className="flex items-center gap-3 bg-seafoam-50 rounded-2xl border border-seafoam-100 p-4">
              <Sun className="h-6 w-6 text-seafoam-600 shrink-0 animate-spin-slow" />
              <p className="text-xs text-charcoal-700 leading-relaxed font-medium">
                <strong>Conscious Dance Aotearoa:</strong> As co-founder, I integrate the deep elementals of our New Zealand landscapes into our dance—drawing grounding from the ancient hills of Whakatū (Nelson).
              </p>
            </div>
          </div>

        </div>

        {/* Dimensions & Core Resources Grid */}
        <section className="bg-white rounded-3xl border border-sand-200 p-8 sm:p-12 shadow-xs mb-20 text-left">
          <div className="border-b border-sand-100 pb-5 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl font-bold text-charcoal-900">
                Foundations of Open Floor
              </h3>
              <p className="text-xs text-charcoal-700 mt-1">
                The framework we explore through dance, mapping our movement to psychological well-being.
              </p>
            </div>
            <span className="flex items-center gap-1.5 rounded-full bg-seafoam-50 border border-seafoam-100 px-3.5 py-1 text-xs font-semibold text-seafoam-700 font-mono">
              <Music className="h-4.5 w-4.5 text-seafoam-600" />
              Mindfulness in Motion
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {OPEN_FLOOR_CONCEPTS.map((concept, idx) => (
              <div key={idx} className="flex flex-col space-y-3 p-4 rounded-2xl bg-sand-50 border border-sand-100">
                <div className="h-10 w-10 rounded-full bg-seafoam-100 text-seafoam-700 flex items-center justify-center font-bold text-sm">
                  {idx + 1}
                </div>
                <h4 className="font-display text-base font-bold text-charcoal-900">{concept.title}</h4>
                <p className="text-xs text-charcoal-700 leading-relaxed">{concept.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Focus Offerings: Sunday Mornings & Solstice */}
        <section className="bg-white border border-sand-200 rounded-3xl p-8 sm:p-12 mb-20 text-left glow-seafoam">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <span className="rounded-full bg-seafoam-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-seafoam-700">
                Weekly Community Dance
              </span>
              <h3 className="font-display text-2xl font-bold text-charcoal-900 mt-2">
                Sunday Morning Open Floor: Embodied Radiance
              </h3>
              <p className="text-xs text-charcoal-700 leading-relaxed">
                Our main weekly sanctuary in Nelson. The school hall fills with sunshine, warm timber, and high-vibrancy music. Guided with trauma-informed sensitivity, this session is designed to wash away the week, gather in supportive community, and move into deep, soulful vitality.
              </p>
              <div className="space-y-2 pt-2 text-xs font-medium text-charcoal-700 font-sans">
                <p>📍 <strong>Location:</strong> Clifton Terrace School Hall, Clifton, Nelson</p>
                <p>⏰ <strong>Time:</strong> Weekly on Sundays, 10:00 AM – 12:00 PM</p>
                <p>🎟️ <strong>Investment:</strong> $20 standard / $15 concession sliding scale</p>
              </div>
            </div>
            
            {/* Beginner Guidelines Box */}
            <div className="rounded-2xl bg-sand-100/60 p-6 border border-sand-200">
              <h4 className="font-display text-sm font-bold text-charcoal-800 uppercase tracking-wider mb-4 border-b border-sand-200 pb-2">
                🌱 New to Conscious Dance?
              </h4>
              <ul className="space-y-4">
                {guidelines.map((guide, idx) => (
                  <li key={idx} className="flex gap-2.5 items-start">
                    <span className="text-seafoam-600 font-bold text-xs mt-0.5">•</span>
                    <div>
                      <h5 className="font-bold text-xs text-charcoal-900 leading-none">{guide.title}</h5>
                      <p className="text-[11px] text-charcoal-700 mt-1 leading-relaxed">{guide.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
