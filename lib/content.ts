export type Service = {
  slug: string;
  title: string;
  description: string;
  duration: string;
  priceInr: number;
  featured: boolean;
  bullets: string[];
};

export const siteConfig = {
  name: "Mayank Vashishtha Astrology",
  title: "Astrology guidance for clarity, timing, and life decisions",
  description:
    "Personal astrology consultations for career, marriage, family, finance, and spiritual guidance with Mayank Vashishtha.",
  phone: "+91 98765 43210",
  email: "nityaastrology@gmail.com",
  location: "India",
};

export const services: Service[] = [
  {
    slug: "janam-kundli-reading",
    title: "Janam Kundli Reading",
    description:
      "A foundational reading covering strengths, challenges, life themes, and important planetary influences.",
    duration: "60 min",
    priceInr: 1499,
    featured: true,
    bullets: [
      "Birth chart overview",
      "Career and relationship guidance",
      "Actionable remedies and timing advice",
    ],
  },
  {
    slug: "career-business-consultation",
    title: "Career & Business Consultation",
    description:
      "Focused session for job change, entrepreneurship, business growth, and decision-making timing.",
    duration: "45 min",
    priceInr: 1999,
    featured: false,
    bullets: [
      "Career timing analysis",
      "Business growth insight",
      "Decision support for major moves",
    ],
  },
  {
    slug: "marriage-relationship-guidance",
    title: "Marriage & Relationship Guidance",
    description:
      "A session for compatibility, marriage timing, emotional harmony, and relationship concerns.",
    duration: "45 min",
    priceInr: 1799,
    featured: false,
    bullets: [
      "Compatibility perspective",
      "Marriage timing insight",
      "Practical remedies and advice",
    ],
  },
];

export const testimonials = [
  {
    name: "Ritika Sharma",
    quote:
      "The consultation was clear and grounded. I got practical guidance for my career and confidence about my next step.",
  },
  {
    name: "Aman Gupta",
    quote:
      "The session explained my situation in a way that truly connected. The remedies felt simple and realistic.",
  },
  {
    name: "Neha Verma",
    quote:
      "Very calm, detailed, and respectful consultation. It helped me make a family decision at the right time.",
  },
];

export const faqs = [
  {
    question: "What details are needed before a consultation?",
    answer:
      "We usually need your name, phone, email, date of birth, time of birth, and place of birth so the chart can be prepared correctly.",
  },
  {
    question: "How does the booking process work?",
    answer:
      "Choose a service, fill your details, select an available time slot, and complete payment. Your booking and payment status are saved automatically.",
  },
  {
    question: "Can sessions be done online?",
    answer:
      "Yes. This website is designed for online consultations using scheduled appointments and a confirmation flow after payment.",
  },
  {
    question: "Do you offer remedies?",
    answer:
      "Yes. When relevant, the consultation includes practical remedies, guidance, and next steps based on the reading.",
  },
];
