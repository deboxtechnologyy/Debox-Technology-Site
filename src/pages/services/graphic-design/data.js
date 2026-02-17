import { Target, Users, Lightbulb, Code, Rocket, Zap, TrendingUp, Shield, BarChart, Search } from 'lucide-react';

export const aboutData = [
  {
    title: "Our Mission",
    description:
      "At Debox Technology, our mission is to create visually compelling designs that communicate brand stories effectively. We craft creative graphics that build strong brand identity and leave a lasting impression.",
    icon: Target,
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=1000&fit=crop",
    imageAlt: "Graphic design brainstorming session",
  },
  {
    title: "Our Team",
    description:
      "Our creative team of graphic designers, brand strategists, and visual artists collaborate to deliver stunning and meaningful designs tailored to your business goals.",
    icon: Users,
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=1000&fit=crop",
    imageAlt: "Creative design team collaboration",
  },
  {
    title: "Our Approach",
    description:
      "We follow a research-driven creative process — understanding your brand, audience, and industry before transforming ideas into impactful visual designs.",
    icon: Lightbulb,
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=1000&fit=crop",
    imageAlt: "Design planning and creative process",
  },
  {
    title: "Our Growth",
    description:
      "From startups to established brands, we help businesses grow through consistent branding, high-quality visuals, and creative campaigns that capture attention.",
    icon: Rocket,
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=1000&fit=crop",
    imageAlt: "Brand growth through creative design",
  },
];

export const cardsData = [
  {
    icon: TrendingUp,
    title: "Brand Identity Design",
    subtitle: "Build a Strong Visual Presence",
    description:
      "We design logos, brand guidelines, and visual identities that reflect your brand values and stand out in competitive markets.",
    accentColor: "#6d79be",
    features: ["Logo Design", "Brand Guidelines", "Color & Typography Systems"],
  },
  {
    icon: Shield,
    title: "Marketing Creatives",
    subtitle: "Designs That Drive Engagement",
    description:
      "Eye-catching social media posts, banners, brochures, and promotional materials designed to boost brand visibility.",
    accentColor: "#6d79be",
    features: ["Social Media Graphics", "Ad Creatives", "Print Designs"],
  },
  {
    icon: Zap,
    title: "UI & Visual Assets",
    subtitle: "Modern & Clean Interfaces",
    description:
      "We create visually appealing UI elements and digital assets that enhance user experience and brand consistency.",
    accentColor: "#6d79be",
    features: ["Website Graphics", "App UI Elements", "Custom Illustrations"],
  },
];

export const keypointsData = [
  {
    icon: "Zap",
    title: "Creative & Unique Designs",
    description:
      "Original concepts tailored specifically to your brand identity and target audience.",
  },
  {
    icon: "Shield",
    title: "Consistent Branding",
    description:
      "Maintain uniform design language across all platforms for strong brand recognition.",
  },
  {
    icon: "Code",
    title: "Digital-Ready Assets",
    description:
      "Optimized design files ready for web, social media, print, and marketing campaigns.",
  },
  {
    icon: "Gauge",
    title: "Scalable Design Solutions",
    description:
      "Design systems that grow with your business and adapt to future marketing needs.",
  },
  {
    icon: "Users",
    title: "Client-Centric Process",
    description:
      "Collaborative approach ensuring your feedback is included at every stage of design.",
  },
  {
    icon: "Check",
    title: "High-Quality Deliverables",
    description:
      "Professional-grade graphics delivered in multiple formats for versatile usage.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: 30,
    period: "Monthly",
    icon: Code,
    features: [
      "Logo Design (1 Concept)",
      "Basic Brand Color & Typography",
      "3 Social Media Post Designs",
      "2 Revisions",
      "Email Support",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Starter plan selected"),
  },
  {
    name: "Standard",
    price: 60,
    period: "Monthly",
    icon: Zap,
    features: [
      "All Starter Features Plus...",
      "Logo Design (3 Concepts)",
      "Complete Brand Guidelines",
      "10 Social Media Designs",
      "Unlimited Minor Revisions",
    ],
    popular: true,
    badge: "POPULAR",
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Standard plan selected"),
  },
  {
    name: "Extended",
    price: 100,
    period: "Monthly",
    icon: Shield,
    features: [
      "All Standard Features Plus...",
      "UI/UX Visual Assets",
      "Marketing & Print Materials",
      "Custom Illustrations",
      "Dedicated Design Manager",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Extended plan selected"),
  },
];

export const taxiServiceData = {
  title: {
    beforeHighlight: 'Steps to',
    highlight: 'Creative Success'
  },
  subtitle: 'Our structured process to deliver impactful and visually compelling graphic designs',
  primaryColor: '#4795fe',
  secondaryColor: '#ffffff',
  ctaText: 'Start Your Design Project',
  steps: [
    {
      id: 1,
      title: 'Understanding Your Brand',
      icon: Users,
      description:
        'We begin by understanding your business goals, audience, and brand personality.',
      date: 'Step 1'
    },
    {
      id: 2,
      title: 'Research & Concept Development',
      icon: Search,
      description:
        'Our team researches trends and competitors to create strong creative concepts.',
      date: 'Step 2'
    },
    {
      id: 3,
      title: 'Design Creation',
      icon: Lightbulb,
      description:
        'We transform ideas into visually appealing graphics aligned with your brand.',
      date: 'Step 3'
    },
    {
      id: 4,
      title: 'Feedback & Refinement',
      icon: TrendingUp,
      description:
        'We refine designs based on your feedback to ensure perfection and satisfaction.',
      date: 'Step 4'
    },
    {
      id: 5,
      title: 'Final Delivery',
      icon: BarChart,
      description:
        'High-quality final files delivered in multiple formats ready for use.',
      date: 'Step 5'
    },
    {
      id: 6,
      title: 'Ongoing Creative Support',
      icon: Rocket,
      description:
        'Continuous design support to maintain consistent branding and creative growth.',
      date: 'Step 6'
    }
  ]
};
