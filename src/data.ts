import { EventItem, TestimonialItem } from './types';
import heroDance from './assets/images/hero_dance_1782270434019.jpg';
import artsTherapyStudio from './assets/images/arts_therapy_studio_1782270452550.jpg';
import openFloorStudio from './assets/images/open_floor_studio_1782270470478.jpg';
import hesterPortrait from './assets/images/hester_portrait_1782270489913.jpg';

// Image references
export const IMAGES = {
  heroDance,
  artsTherapyStudio,
  openFloorStudio,
  hesterPortrait,
};

// Poetic quotes matching Hester's style
export const QUOTES = [
  {
    text: "The body knows the way. When we invite movement and creative art to speak, we open the door to a deeper knowing, a spacious sanctuary where healing, play, and liberation coexist.",
    author: "Hester Phillips"
  },
  {
    text: "We dance to move what is stuck, to hold what is tender, to express what is silent, and to celebrate the wild, beautiful landscape of being alive.",
    author: "Open Floor Core Principle"
  },
  {
    text: "Art making is an act of soulful survival. It gives form to the formless, language to the unspeakable, and transforms our deepest struggles into creative medicine.",
    author: "Shaun McNiff"
  }
];

// Events tailored for Nelson, New Zealand
export const UPCOMING_EVENTS: EventItem[] = [
  {
    id: 'ev-1',
    title: 'Sunday Morning Open Floor: Embodied Radiance',
    type: 'dance',
    date: 'Weekly on Sundays',
    time: '10:00 AM - 12:00 PM',
    location: 'Clifton Terrace School Hall, Nelson',
    price: '$20 / $15 concession (slide scale)',
    description: 'A vibrant, trauma-informed conscious dance space. No steps to learn, no judgment, just the wild wisdom of your body moving with the seasonal transition of late winter. Open to all bodies and levels of experience.',
    imageUrl: IMAGES.openFloorStudio,
    capacity: '40 dancers',
    featured: true
  },
  {
    id: 'ev-2',
    title: 'Seasonal Day Retreat: Autumn Harvest & Clay',
    type: 'retreat',
    date: 'Saturday, May 16, 2026',
    time: '9:30 AM - 4:30 PM',
    location: 'The Suter Art Gallery & Fairfield House, Nelson',
    price: '$135 (includes high-quality art supplies & organic lunch)',
    description: 'A nourishing immersion combining Open Floor movement with clay sculpting and watercolor arts therapy. Inspired by the natural cycles of letting go and harvesting inner gold, we will move through somatic exploration and tactile creation.',
    imageUrl: IMAGES.artsTherapyStudio,
    capacity: '14 participants',
    featured: true
  },
  {
    id: 'ev-3',
    title: 'Trauma-Informed Art Therapy: 6-Week Therapeutic Circle',
    type: 'workshop',
    date: 'Tuesdays starting Oct 20, 2026',
    time: '6:00 PM - 8:30 PM',
    location: 'Hester\'s Private Sanctuary, Nelson South',
    price: '$340 (subsidies & payment plans available)',
    description: 'An intimate, closed group supporting deep nervous system regulation, self-compassion, and creative integration. We use gentle movement, sandplay, painting, and reflective writing. No prior art experience is needed.',
    imageUrl: IMAGES.artsTherapyStudio,
    capacity: '8 participants',
    featured: false
  },
  {
    id: 'ev-4',
    title: 'Solstice Dance & Sound Celebration',
    type: 'celebration',
    date: 'Sunday, June 21, 2026',
    time: '7:00 PM - 9:30 PM',
    location: 'Fairfield House Ballroom, Nelson',
    price: '$25 pre-sales / $30 at the door',
    description: 'Co-presented with Conscious Dance Aotearoa. An expansive mid-winter solstice dance celebration. Open Floor movement guided by Hester, followed by an immersive acoustic sound bath featuring local Nelson musicians.',
    imageUrl: IMAGES.heroDance,
    capacity: '60 dancers',
    featured: true
  }
];

// Authentic and soulful testimonials
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote: "Hester creates a container of safety like nothing I have experienced. Her clinical depth as an arts therapist combined with her free, earthy joy as a dance teacher allowed me to access grief I had held for ten years and move it into absolute celebration.",
    author: "Sarah M.",
    location: "Nelson",
    context: "Individual Therapy & Open Floor Dancer"
  },
  {
    id: 'test-2',
    quote: "As a survivor of complex PTSD, finding an embodied, trauma-informed approach was crucial. Hester doesn't push; she invites. Through clay and movement, I have reconnected with my body, found my voice, and rediscovered my creative joy.",
    author: "Michael T.",
    location: "Mapua",
    context: "Trauma-Informed Therapy Circle"
  },
  {
    id: 'test-3',
    quote: "Sunday mornings with Hester are my weekly sanctuary. The Clifton Terrace hall fills with sun, Hester’s music takes us on an extraordinary journey, and by noon I feel completely alive, re-centered, and connected to the beautiful Nelson community.",
    author: "Elena R.",
    location: "Nelson",
    context: "Sunday Open Floor Regular"
  },
  {
    id: 'test-4',
    quote: "Hester’s facilitation is clean, grounded, deeply compassionate, and completely free of clinical coldness or performance. She holds space with the wisdom of a master practitioner and the playfulness of an artist.",
    author: "David H.",
    location: "Richmond",
    context: "Day Retreat Participant"
  }
];

// Open Floor Core Principles definitions
export const OPEN_FLOOR_CONCEPTS = [
  {
    title: "The 4 Dimensions of Embodied Being",
    description: "Open Floor maps physical movement to four dimensions of human experience: the Physical body, the Emotional landscape, the Mind (thoughts, stories), and the Soul/Spirit (connection to the vast unknown)."
  },
  {
    title: "The Core Movement Resources",
    description: "We practice specific resources—such as Grounding, Centering, Pausing, Spatial Awareness, and Vectoring—to build a resilient nervous system, both on the dance floor and in daily life."
  },
  {
    title: "Conscious Dance Aotearoa",
    description: "As co-founder and director, Hester weaves local community connection, celebrating the natural elements of New Zealand—mountains (Maunga), rivers (Awa), and oceans (Moana)—into our collective somatic dance."
  }
];

// Arts Therapy details
export const ARTS_THERAPY_APPROACHES = [
  {
    title: "Nervous System Regulation",
    description: "Using safe, somatic touchpoints and tactile materials like clay to soothe hyper-aroused or frozen trauma responses in a secure, non-judgmental environment."
  },
  {
    title: "Multi-Modal Creative Expression",
    description: "We fluidly transition between movement, charcoal drawing, watercolor, sandplay, and poetic reflection, letting the creative material decide what needs to be expressed."
  },
  {
    title: "Clinical & Scholarly Foundation",
    description: "Supported by Hester's first-class clinical Master's degree in Arts Therapy, combining psychotherapeutic theories with contemporary neuroscience and creative wisdom."
  }
];
