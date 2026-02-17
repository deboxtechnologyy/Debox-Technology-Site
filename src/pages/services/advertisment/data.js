import { Target, Users, Lightbulb, Code, Rocket, Zap, TrendingUp, Shield,BarChart,Search} from 'lucide-react';

export const aboutData = [
  {
    title: "Our Mission",
    description:
      "At Debox Technology, our mission is to empower businesses with cutting-edge digital solutions. We focus on building scalable, high-performance products that help brands grow, innovate, and lead in the digital world.",
    icon: Target,
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=1000&fit=crop",
    imageAlt: "Debox Technology team planning digital solutions",
  },
  {
    title: "Our Team",
    description:
      "Our team of skilled developers, designers, and digital strategists collaborates to deliver impactful solutions. From full-stack development to UI/UX and marketing experts, we blend creativity with technology to drive real results.",
    icon: Users,
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=1000&fit=crop",
    imageAlt: "Debox Technology team collaboration",
  },
  {
    title: "Our Approach",
    description:
      "We follow a client-first, data-driven approach backed by modern technologies. By understanding your goals, we craft tailored web, mobile, and digital solutions that deliver performance, usability, and long-term value.",
    icon: Lightbulb,
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=1000&fit=crop",
    imageAlt: "Strategic planning and innovation at Debox Technology",
  },
  {
    title: "Our Growth",
    description:
      "From a growing startup to a trusted technology partner, Debox Technology has evolved by helping businesses succeed. Our growth is driven by innovation, transparency, and a commitment to delivering quality-driven digital experiences.",
    icon: Rocket,
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=1000&fit=crop",
    imageAlt: "Growth journey of Debox Technology",
  },
];


export const cardsData = [
  {
    icon: TrendingUp,
    title: "Good Marketing",
    subtitle: "Maximize Your ROI",
    description:
      "Boost your conversions with our data-driven advertising strategies designed to get the most out of every click and impression.",
    accentColor: "#6d79be",
    features: ["ROI-Focused Ads", "Conversion Tracking", "Smart Budgeting"],
  },
  {
    icon: Shield,
    title: "Brand Reputation",
    subtitle: "Trust That Converts",
    description:
      "Protect and enhance your brand image online with strategic reputation management and authentic audience engagement.",
    accentColor: "#6d79be",
    features: ["Brand Monitoring", "Crisis Management", "Customer Feedback Loop"],
  },
  {
    icon: Zap,
    title: "Creative Campaigns",
    subtitle: "Ideas That Spark Results",
    description:
      "Our creative ads and visuals are crafted to capture attention, build connections, and inspire action across every digital channel.",
    accentColor: "#6d79be",
    features: ["Ad Design", "Copywriting", "Video & Motion Ads"],
  },
];

export const keypointsData = [
  {
    icon: "Zap",
    title: "High-Impact Advertising",
    description:
      "Delivering powerful ad campaigns that drive engagement and conversions across all digital platforms.",
  },
  {
    icon: "Shield",
    title: "Brand Safety & Authenticity",
    description:
      "Your brand integrity is our top priority — every campaign is designed to build genuine trust and credibility.",
  },
  {
    icon: "Code",
    title: "Smart Ad Automation",
    description:
      "Leverage AI-powered tools and automation to optimize ad delivery, audience targeting, and performance tracking.",
  },
  {
    icon: "Gauge",
    title: "Scalable Marketing Infrastructure",
    description:
      "From startups to enterprises, our digital solutions scale with your brand’s growth and advertising needs.",
  },
  {
    icon: "Users",
    title: "Dedicated Account Management",
    description:
      "Our experts are available 24/7 to help plan, monitor, and refine your marketing campaigns for consistent success.",
  },
  {
    icon: "Check",
    title: "Guaranteed Results & Reporting",
    description:
      "Transparent performance metrics and ROI tracking so you always know the impact of your ad spend.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: 30,
    period: "Monthly",
    icon: Code,
    features: [
      "Basic Social Media Ad Setup & Management",
      "Monthly Performance Report",
      "Ad Copywriting & Graphic Design",
      "Email Support",
      "Google Workspace Setup (Optional, $73/year per email)",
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
      "Targeted Ad Campaigns on Google & Meta",
      "30-Minute Strategy Consultation",
      "Brand Awareness Boosting",
      "Email + WhatsApp Support",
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
      "Advanced Campaign Optimization",
      "60-Minute Consultation or Creative Review",
      "Cross-Platform Retargeting Ads",
      "Dedicated Account Manager",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Extended plan selected"),
  },
];

export const taxiServiceData = {
  title: {
    beforeHighlight: 'Steps to',
    highlight: 'Digital Growth'
  },
  subtitle: 'A simple, transparent, and result-driven process to scale your brand online',
  primaryColor: '#4795fe',
  secondaryColor: '#ffffff',
  ctaText: 'Start Your Growth Journey',
  steps: [
    {
      id: 1,
      title: 'Connect & Share Your Goals',
      icon: Users,
      description:
        'Start by connecting with Debox Technology and sharing your business vision, target audience, current challenges, and growth expectations. We take time to deeply understand your brand so every decision is aligned with your long-term goals.',
      date: 'Step 1'
    },
    {
      id: 2,
      title: 'Market Research & Brand Analysis',
      icon: Search,
      description:
        'We conduct in-depth research on your industry, competitors, and audience behavior. This helps us identify opportunities, gaps, and positioning strategies that give your brand a competitive edge in the digital space.',
      date: 'Step 2'
    },
    {
      id: 3,
      title: 'Strategy & Planning',
      icon: Lightbulb,
      description:
        'Based on insights and data, our experts design a customized digital marketing roadmap. From SEO, social media, and content marketing to paid ads and branding, every move is planned for measurable and scalable growth.',
      date: 'Step 3'
    },
    {
      id: 4,
      title: 'Execution & Optimization',
      icon: TrendingUp,
      description:
        'We execute high-impact campaigns across relevant digital platforms. Continuous monitoring, A/B testing, and performance optimization ensure maximum reach, engagement, and conversion at every stage.',
      date: 'Step 4'
    },
    {
      id: 5,
      title: 'Performance Tracking & Reporting',
      icon: BarChart,
      description:
        'You receive detailed and transparent reports with insights on traffic, leads, conversions, and ROI. Our data-driven reports help you clearly understand what’s working and where improvements are needed.',
      date: 'Step 5'
    },
    {
      id: 6,
      title: 'Scaling & Long-Term Growth',
      icon: Rocket,
      description:
        'After identifying successful strategies, we scale campaigns, explore new channels, and refine approaches to ensure sustainable long-term digital growth for your brand.',
      date: 'Step 6'
    }
  ]
};
