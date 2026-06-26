export type ActiveTab = 'home' | 'about' | 'open-floor' | 'arts-therapy' | 'events' | 'testimonials' | 'contact';

export interface EventItem {
  id: string;
  title: string;
  type: 'workshop' | 'retreat' | 'celebration' | 'dance';
  date: string;
  time: string;
  location: string;
  price: string;
  description: string;
  imageUrl?: string;
  capacity?: string;
  featured?: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  location?: string;
  role?: string;
  context?: string; // e.g. "Open Floor Participant", "Individual Therapy Client"
}

export interface EnquirySubmission {
  name: string;
  email: string;
  phone?: string;
  serviceInterest: 'arts-therapy' | 'open-floor' | 'event-booking' | 'general';
  message: string;
  submittedAt: string;
}

export interface NewsletterSignup {
  email: string;
  subscribedAt: string;
}
