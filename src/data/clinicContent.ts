import aboutSuiteImage from '../assets/about-suite.jpg';
import dentistDemoImage from '../assets/dentist-demo.jpg';
import heroStudioImage from '../assets/hero-studio.jpg';

export interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly sectionId: string;
}

export interface TrustPillar {
  readonly title: string;
  readonly description: string;
}

export interface DentalService {
  readonly id: string;
  readonly number: string;
  readonly name: string;
  readonly summary: string;
  readonly focus: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly imagePosition: string;
  readonly iconName:
    | 'layers'
    | 'sparkles'
    | 'smile'
    | 'heartPulse'
    | 'shieldCheck'
    | 'compass';
}

export interface WhyChooseUsItem {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface GalleryItem {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly caption: string;
  readonly image: string;
  readonly alt: string;
  readonly aspectClass: string;
}

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export const WHATSAPP_DEFAULT_ENQUIRY =
  'Hello Ivory Dental Studio, I would like to enquire about booking a dental appointment.';

export const navItems: readonly NavItem[] = [
  { label: 'Home', href: '#home', sectionId: 'home' },
  { label: 'Services', href: '#services', sectionId: 'services' },
  { label: 'About', href: '#about', sectionId: 'about' },
  { label: 'Gallery', href: '#gallery', sectionId: 'gallery' },
  { label: 'FAQ', href: '#faq', sectionId: 'faq' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
];

export const trustPillars: readonly TrustPillar[] = [
  {
    title: 'Unhurried Consultations',
    description:
      'Appointments are scheduled with breathing room so your clinician can listen carefully, explain findings clearly, and answer questions without rush.',
  },
  {
    title: 'Clear Treatment Planning',
    description:
      'Every recommended path is walked through step by step—covering clinical options, sequencing, and expected aftercare—before any decision is made.',
  },
  {
    title: 'Composed Clinical Setting',
    description:
      'Natural daylight, acoustic calm, and warm architectural finishes help replace clinical tension with a quiet sense of ease.',
  },
];

export const dentalServices: readonly DentalService[] = [
  {
    id: 'dental-implants',
    number: '01',
    name: 'Dental Implants',
    summary:
      'Thoughtfully planned tooth replacement designed to restore natural biting function, stability, and balanced facial support following comprehensive clinical assessment.',
    focus: 'Restorative planning & long-term oral stability',
    image: aboutSuiteImage,
    imageAlt: 'Illustrative private dental treatment suite for restorative implant planning',
    imagePosition: 'object-center',
    iconName: 'layers',
  },
  {
    id: 'teeth-whitening',
    number: '02',
    name: 'Teeth Whitening',
    summary:
      'Clinically supervised shade brightening tailored to enamel sensitivity and natural tooth tone, aimed at lifting everyday staining safely and predictably.',
    focus: 'Custom-fitted shade assessment & enamel care',
    image: heroStudioImage,
    imageAlt: 'Illustrative sunlit Ivory Dental Studio lounge and consultation backdrop',
    imagePosition: 'object-[20%_50%]',
    iconName: 'sparkles',
  },
  {
    id: 'orthodontics',
    number: '03',
    name: 'Orthodontics',
    summary:
      'Discreet alignment and bite-balancing care planned around jaw harmony, cleanability, and comfortable progression for teens and adults.',
    focus: 'Measured alignment & functional bite balance',
    image: heroStudioImage,
    imageAlt: 'Illustrative glass-walled consultation room inside Ivory Dental Studio',
    imagePosition: 'object-[42%_42%]',
    iconName: 'compass',
  },
  {
    id: 'root-canal-treatment',
    number: '04',
    name: 'Root Canal Treatment',
    summary:
      'Gentle endodontic care focused on relieving discomfort, addressing internal tooth infection, and preserving your natural tooth structure wherever clinically viable.',
    focus: 'Comfort-led preservation of natural teeth',
    image: aboutSuiteImage,
    imageAlt: 'Illustrative calm dental suite with ergonomic patient seating',
    imagePosition: 'object-[55%_65%]',
    iconName: 'heartPulse',
  },
  {
    id: 'preventive-dentistry',
    number: '05',
    name: 'Preventive Dentistry',
    summary:
      'Thorough routine examinations, periodontal hygiene maintenance, and early-stage monitoring designed to protect enamel and gum health over time.',
    focus: 'Proactive check-ups & gum health maintenance',
    image: dentistDemoImage,
    imageAlt: 'Illustrative demonstration clinician portrait representing preventive consultations',
    imagePosition: 'object-[50%_20%]',
    iconName: 'shieldCheck',
  },
  {
    id: 'cosmetic-dentistry',
    number: '06',
    name: 'Cosmetic Dentistry',
    summary:
      'Conservative aesthetic refinements—from subtle bonding to balanced ceramic restorations—crafted to complement your natural smile proportions.',
    focus: 'Conservative aesthetic harmony & detail',
    image: heroStudioImage,
    imageAlt: 'Illustrative warm architectural interior of Ivory Dental Studio',
    imagePosition: 'object-[80%_60%]',
    iconName: 'smile',
  },
];

export const whyChooseUsItems: readonly WhyChooseUsItem[] = [
  {
    number: '01',
    title: 'Patient-Focused Approach',
    description:
      'Your comfort, pace, and personal priorities guide every conversation from initial check-in through follow-up.',
  },
  {
    number: '02',
    title: 'Comfortable Treatment Environment',
    description:
      'Quiet suites, natural materials, and thoughtful ergonomics create a calm atmosphere for routine and restorative visits alike.',
  },
  {
    number: '03',
    title: 'Clear Communication',
    description:
      'Plain-language explanations replace clinical jargon so you always understand what is happening and why.',
  },
  {
    number: '04',
    title: 'Modern Dental Care Approach',
    description:
      'Contemporary, conservative clinical methods aimed at preserving healthy natural tooth structure whenever possible.',
  },
  {
    number: '05',
    title: 'Personalised Treatment Planning',
    description:
      'Care recommendations are tailored to your individual oral health needs, timeline, and comfort preferences—never one-size-fits-all.',
  },
];

export const galleryItems: readonly GalleryItem[] = [
  {
    id: 'studio-lounge',
    title: 'Arrival Lounge & Consultation Atrium',
    category: 'Illustrative Studio Environment',
    caption:
      'Warm lime-wash plaster, honed stone reception plinth, and natural linen drapery designed to ease arrival anxiety.',
    image: heroStudioImage,
    alt: 'Illustrative photograph of the Ivory Dental Studio reception lounge and glass-walled consultation area',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'treatment-suite',
    title: 'Private Daylight Treatment Suite',
    category: 'Illustrative Clinical Suite',
    caption:
      'A calm clinical suite pairing ergonomic patient seating, warm oak joinery, and natural garden daylight.',
    image: aboutSuiteImage,
    alt: 'Illustrative photograph of a private dental treatment suite with forest green cabinetry and garden view',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'consultation-concept',
    title: 'Approachable Clinical Presence',
    category: 'Illustrative Demo Persona',
    caption:
      'Portfolio concept portrait illustrating the warm, unhurried tone of Ivory Dental Studio consultations.',
    image: dentistDemoImage,
    alt: 'Illustrative demonstration portrait of a fictional clinician in deep forest green attire',
    aspectClass: 'aspect-[4/3]',
  },
];

export const faqItems: readonly FaqItem[] = [
  {
    id: 'book-appointment',
    question: 'How can I book an appointment?',
    answer:
      'You can submit an enquiry directly through the appointment form on this page—simply enter your name, phone number, and preferred service. Once clinic contact channels are configured, enquiries route through the configured form endpoint or open a prefilled WhatsApp message.',
  },
  {
    id: 'first-visit',
    question: 'What should I expect at my first visit?',
    answer:
      'Your initial appointment begins with a calm conversation about your dental history, comfort preferences, and goals, followed by a thorough clinical examination and plain-language discussion of any recommended next steps before treatment begins.',
  },
  {
    id: 'available-services',
    question: 'Which dental services are available?',
    answer:
      'Ivory Dental Studio showcases six core service areas: Dental Implants, Teeth Whitening, Orthodontics, Root Canal Treatment, Preventive Dentistry, and Cosmetic Dentistry, alongside general dental consultations.',
  },
  {
    id: 'contact-clinic',
    question: 'How can I contact the clinic?',
    answer:
      'Use the appointment enquiry form or any active WhatsApp, phone, or email channel displayed in the Contact section. Note that Ivory Dental Studio is a fictional portfolio demonstration brand by BUILDAREIA, so direct contact details appear only once real clinic credentials are configured.',
  },
  {
    id: 'preferred-date',
    question: 'Can I request a preferred appointment date?',
    answer:
      'Yes. The appointment enquiry form includes an optional Preferred Date selector so you can share the day that suits you best. Our team confirms exact slot availability upon reviewing your enquiry.',
  },
];

export const demoDentistProfile = {
  badge: 'Fictional Demonstration Profile',
  name: 'Dr. Clara Vance',
  role: 'Lead Restorative & Preventive Clinician (Demo Concept)',
  summary:
    'This illustrative profile demonstrates how Ivory Dental Studio presents clinician introductions with warmth and clarity. Care philosophy focuses on attentive listening, conservative treatment planning, and calm chairside communication.',
  approachPoints: [
    'Dedicated time for patient questions prior to any clinical procedure',
    'Focus on conservative care that respects natural tooth structure',
    'Calm, structured follow-up communication after appointments',
  ],
  disclaimer:
    'Portfolio Notice: Dr. Clara Vance is a fictional demonstration persona created by BUILDAREIA for Ivory Dental Studio. No real clinical qualifications, professional registrations, or historical practice credentials are claimed.',
} as const;
