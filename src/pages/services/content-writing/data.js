import { Target, Users, Lightbulb, Code, Rocket, Zap, TrendingUp, Shield, BarChart, Search } from 'lucide-react';

export const aboutData = [
  {
    title: "Our Mission",
    description:
      "Our mission is to help businesses grow through powerful and engaging content. We focus on creating high-quality, SEO-friendly content that attracts, informs, and converts your audience.",
    icon: Target,
    image:
      "https://i.pinimg.com/736x/05/56/c6/0556c64ce70b1888a11260c0d63b847a.jpg",
    imageAlt: "Content writing strategy planning",
  },
  {
    title: "Our Team",
    description:
      "Our team of skilled content writers, editors, and SEO experts works together to craft compelling content tailored to your brand voice and audience needs.",
    icon: Users,
    image:
      "https://i.pinimg.com/1200x/22/19/11/221911e521f752260dfa32c2665c7258.jpg",
    imageAlt: "Content writers team collaboration",
  },
  {
    title: "Our Approach",
    description:
      "We follow a research-based approach by understanding your audience, analyzing competitors, and targeting the right keywords to create impactful and result-driven content.",
    icon: Lightbulb,
    image:
      "https://i.pinimg.com/736x/ba/a3/42/baa342afe72ec4c3261f71bc3d6174d7.jpg",
    imageAlt: "Content research and planning",
  },
  {
    title: "Our Growth",
    description:
      "We help brands grow by consistently delivering high-quality content that improves engagement, boosts SEO rankings, and drives long-term success.",
    icon: Rocket,
    image:
      "https://i.pinimg.com/1200x/79/9f/3f/799f3f82b49be1d7b484dd9e919707df.jpg",
    imageAlt: "Business growth through content writing",
  },
];

export const cardsData = [
  {
    icon: TrendingUp,
    title: "SEO Content Writing",
    subtitle: "Rank Higher on Google",
    description:
      "SEO-optimized content designed to improve your website rankings and attract organic traffic.",
    accentColor: "#6d79be",
    features: ["Keyword Research", "On-page SEO", "Search Optimized Blogs"],
  },
  {
    icon: Shield,
    title: "Website Content",
    subtitle: "Build Brand Trust",
    description:
      "Professional website content that clearly communicates your services and builds credibility.",
    accentColor: "#6d79be",
    features: ["Homepage Content", "Service Pages", "About Us Writing"],
  },
  {
    icon: Zap,
    title: "Blog & Article Writing",
    subtitle: "Engage Your Audience",
    description:
      "High-quality blogs and articles that educate, engage, and convert your readers into customers.",
    accentColor: "#6d79be",
    features: ["Informative Blogs", "Long-form Articles", "Content Strategy"],
  },
];

export const keypointsData = [
  {
    icon: "Zap",
    title: "High-Quality Content",
    description:
      "Well-researched and engaging content tailored to your business and audience.",
  },
  {
    icon: "Shield",
    title: "SEO Optimized",
    description:
      "Content designed with targeted keywords to improve search engine rankings.",
  },
  {
    icon: "Code",
    title: "Creative & Unique",
    description:
      "100% original and plagiarism-free content with a strong brand voice.",
  },
  {
    icon: "Gauge",
    title: "Consistent Growth",
    description:
      "Regular content updates to keep your audience engaged and boost visibility.",
  },
  {
    icon: "Users",
    title: "Audience-Focused",
    description:
      "Content written to connect with your target audience and drive engagement.",
  },
  {
    icon: "Check",
    title: "Performance Driven",
    description:
      "Content strategies focused on traffic, engagement, and conversions.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: 9999,
    period: "Monthly",
    icon: Code,
    features: [
      "4 Blog Articles (500 words each)",
      "Basic SEO Optimization",
      "Keyword Research",
      "Monthly Report",
      "Email Support",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Starter plan selected"),
  },
  {
    name: "Standard",
    price: 19999,
    period: "Monthly",
    icon: Zap,
    features: [
      "8 Blog Articles (800 words each)",
      "Advanced SEO Optimization",
      "Content Strategy",
      "Website Content Support",
      "Priority Support",
    ],
    popular: true,
    badge: "POPULAR",
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Standard plan selected"),
  },
  {
    name: "Extended",
    price: 29999,
    period: "Monthly",
    icon: Shield,
    features: [
      "15 Articles (1000+ words)",
      "Full SEO Content Strategy",
      "Website + Blog Content",
      "Content Calendar Planning",
      "Dedicated Writer Support",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Extended plan selected"),
  },
];

export const taxiServiceData = {
  title: {
    beforeHighlight: 'Steps to',
    highlight: 'Content Success'
  },
  subtitle: 'A structured process to create engaging, SEO-friendly, and high-converting content for your business',
  primaryColor: '#4795fe',
  secondaryColor: '#ffffff',
  ctaText: 'Get Content Now',
  steps: [
    {
      id: 1,
      title: 'Content Research',
      icon: Users,
      description:
        'Understanding your business, target audience, and competitors to plan effective content.',
      date: 'Step 1'
    },
    {
      id: 2,
      title: 'Keyword Strategy',
      icon: Search,
      description:
        'Finding the right keywords to improve your visibility and drive organic traffic.',
      date: 'Step 2'
    },
    {
      id: 3,
      title: 'Content Creation',
      icon: Lightbulb,
      description:
        'Writing high-quality, engaging, and SEO-friendly content tailored to your brand.',
      date: 'Step 3'
    },
    {
      id: 4,
      title: 'Editing & Optimization',
      icon: TrendingUp,
      description:
        'Proofreading, formatting, and optimizing content for better readability and SEO.',
      date: 'Step 4'
    },
    {
      id: 5,
      title: 'Publishing & Promotion',
      icon: BarChart,
      description:
        'Publishing content and promoting it across platforms to reach a wider audience.',
      date: 'Step 5'
    },
    {
      id: 6,
      title: 'Performance Tracking',
      icon: Rocket,
      description:
        'Monitoring traffic, engagement, and conversions to improve future content strategies.',
      date: 'Step 6'
    }
  ]
};