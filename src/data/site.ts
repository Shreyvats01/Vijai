/**
 * Single source of truth for business details (NAP: Name, Address, Phone).
 * Keep these identical to the Google Business Profile — consistent NAP is a core local-SEO signal.
 * Every value here was taken from the existing vijai.info website; see README "Content to verify".
 */
export const site = {
  name: 'VijAI Robotics',
  shortName: 'VijAI',
  legalName: 'VijAI Robotics Pvt. Ltd.',
  tagline: 'Empowering the World with AI',
  url: 'https://vijai.info',
  locale: 'en_IN',
  lang: 'en-IN',
  description:
    'VijAI Robotics is a career-focused AI & Data Science institute in Haldwani, Uttarakhand. Mentor-led online and offline courses in Data Science, Data Analytics, Machine Learning, Python and Big Data, with hands-on projects and placement assistance.',
  foundingYear: '2023',

  phone: '+91 96823 95400',
  phoneHref: 'tel:+919682395400',
  email: 'education@vijai.info',
  /** WhatsApp number in international format without "+" or spaces, e.g. '919682395400'. Empty = no WhatsApp link. */
  whatsapp: '',

  address: {
    street: 'Chaudhary Complex, Canal Road, Mukhani',
    locality: 'Haldwani',
    region: 'Uttarakhand',
    postalCode: '263139',
    country: 'IN',
    countryName: 'India',
  },
  // Google Maps links built from the street address (no API key needed).
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=VijAI+Robotics+Chaudhary+Complex+Canal+Road+Mukhani+Haldwani',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Chaudhary+Complex,+Canal+Road,+Mukhani,+Haldwani,+Uttarakhand+263139&output=embed',

  hours: {
    label: 'Mon – Sat · 10:00 AM – 6:00 PM',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '10:00',
    closes: '18:00',
    closed: 'Sunday closed',
  },

  rating: { value: '5.0', count: 73, source: 'Google' },
  learnersTrained: '200+',

  social: {
    x: 'https://x.com/VijaiAi48381',
    // Add the official profile URLs here; they are rendered in the footer and added to schema "sameAs".
    instagram: '',
    linkedin: '',
    youtube: '',
    facebook: '',
  },

  /**
   * Enquiry form endpoint (e.g. Formspree, Getform, Basin, a Netlify form or your own API).
   * Leave empty and the form falls back to opening a pre-filled email to `email`.
   */
  formEndpoint: '',

  /** Optional integrations, all off until filled in. */
  googleSiteVerification: '',
  bingSiteVerification: '',
  ga4Id: '',
} as const;

export const nav = [
  { label: 'Courses', href: '/courses/' },
  { label: 'Data Science', href: '/data-scientist-masters-program/' },
  { label: 'Data Analytics', href: '/data-analyst-masters-program/' },
  { label: 'About', href: '/about-us/' },
  { label: 'Contact', href: '/contact-us/' },
] as const;

export const leadership = [
  {
    name: 'Parthsathi Joshi',
    role: 'Chief Executive Officer',
    bio: 'Leads VijAI’s academic direction and has guided 40+ capstone projects, many focused on Generative AI and AGI.',
  },
  { name: 'Mrs. Babita Lohani', role: 'Leadership Team', bio: '' },
  { name: 'Col. Rajeev Lohani (Retd.)', role: 'Leadership Team', bio: '' },
  { name: 'Aayushi Mathpal', role: 'Vice President, General Administration', bio: '' },
] as const;

/** Recurring themes in VijAI's public Google reviews (paraphrased, not quotes). */
export const reviewThemes = [
  { title: 'Complex topics, made simple', text: 'Learners consistently mention instructors who break difficult concepts into clear, practical steps.' },
  { title: 'Hands-on from day one', text: 'Project-based sessions mean you build real analyses and models instead of just watching slides.' },
  { title: 'Welcoming to non-tech backgrounds', text: 'Students from commerce, arts and other fields describe being able to keep pace with personal attention.' },
  { title: 'Career guidance that continues', text: 'Resume reviews, interview preparation and placement assistance are a recurring highlight.' },
] as const;

/**
 * Real student testimonials. Paste verbatim reviews (with the student's permission) to show the
 * testimonial carousel on the home page. The section is hidden while this list is empty —
 * never publish invented reviews.
 */
export const testimonials: { quote: string; name: string; course?: string }[] = [];

export const siteFaqs = [
  {
    q: 'Do you offer both online and offline classes?',
    a: 'Yes. Every VijAI course runs in real time, either offline at our Haldwani centre in Mukhani or live online, and you can have one-to-one discussions with your mentors in both formats.',
  },
  {
    q: 'How are the courses structured?',
    a: 'Each course combines instructor-led lectures, hands-on exercises and real-world projects. Master’s programs end with capstone projects so you graduate with a portfolio you can show employers.',
  },
  {
    q: 'What career support do you provide?',
    a: 'Career support includes resume reviews, interview preparation and job placement assistance. Our Data Analyst program also includes a dedicated career launchpad strategy module and an industry master class.',
  },
  {
    q: 'Do I need a technical or coding background?',
    a: 'No. Our programs start from fundamentals such as Python basics, and many of our learners come from non-technical backgrounds. Mentors and small batches make sure no one is left behind.',
  },
  {
    q: 'Will I receive a certificate?',
    a: 'Yes. Learners who complete a course receive a VijAI Robotics certificate of completion.',
  },
  {
    q: 'Where is VijAI located and what are the timings?',
    a: 'Our institute is at Chaudhary Complex, Canal Road, Mukhani, Haldwani, Uttarakhand 263139. We are open Monday to Saturday, 10:00 AM to 6:00 PM.',
  },
] as const;
