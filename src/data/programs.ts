export interface Program {
  id: string;
  name: string;
  description: string;
  price: string;
  popular?: boolean;
}

export const programs: Program[] = [
  {
    id: "jee-advanced",
    name: "JEE Advanced Mastery",
    description: "Complete preparation with IITian mentors covering Physics, Chemistry & Mathematics with weekly tests and doubt sessions.",
    price: "₹4,999/month",
    popular: true,
  },
  {
    id: "neet-pro",
    name: "NEET Pro Program",
    description: "Guided by AIIMS toppers — Biology, Physics & Chemistry with NCERT-focused strategy and mock tests.",
    price: "₹3,999/month",
  },
  {
    id: "foundation",
    name: "Foundation (Class 9-10)",
    description: "Build strong fundamentals early. Conceptual clarity in Science & Maths with Olympiad-level problem solving.",
    price: "₹2,499/month",
  },
  {
    id: "crash-course",
    name: "Crash Course (60 Days)",
    description: "Intensive last-minute revision with previous year analysis, formula sheets, and daily live sessions.",
    price: "₹6,999",
  },
];
