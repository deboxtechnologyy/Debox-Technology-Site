import { Target, Users, Lightbulb, Code, Rocket, Zap, TrendingUp, Shield, BarChart, Search } from 'lucide-react';

export const aboutData = [
  {
    title: "Our Mission",
    description:
      "At Debox Technology, our mission is to help businesses rank higher on search engines through strategic and data-driven SEO solutions. We focus on increasing organic traffic, improving visibility, and generating qualified leads.",
    icon: Target,
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=1000&fit=crop",
    imageAlt: "SEO strategy planning session",
  },
  {
    title: "Our Team",
    description:
      "Our team of SEO specialists, content strategists, and technical experts work together to optimize websites, improve rankings, and deliver measurable organic growth.",
    icon: Users,
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=1000&fit=crop",
    imageAlt: "SEO experts collaborating on strategy",
  },
  {
    title: "Our Approach",
    description:
      "We follow a research-driven SEO process including keyword analysis, competitor research, on-page optimization, and technical improvements to ensure long-term search engine success.",
    icon: Lightbulb,
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=1000&fit=crop",
    imageAlt: "SEO research and analytics review",
  },
  {
    title: "Our Growth",
    description:
      "From startups to established brands, we help businesses grow sustainably through consistent optimization, quality backlinks, and performance-focused SEO strategies.",
    icon: Rocket,
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=1000&fit=crop",
    imageAlt: "Organic growth through SEO optimization",
  },
];

export const cardsData = [
  {
    icon: TrendingUp,
    title: "On-Page SEO",
    subtitle: "Optimize for Better Rankings",
    description:
      "We optimize website structure, meta tags, content, and internal linking to improve search engine visibility.",
    accentColor: "#6d79be",
    features: ["Keyword Optimization", "Meta Tags & Content SEO", "Internal Linking Strategy"],
  },
  {
    icon: Shield,
    title: "Technical SEO",
    subtitle: "Strong Website Foundation",
    description:
      "Improve website speed, mobile-friendliness, indexing, and overall performance for better search engine crawling.",
    accentColor: "#6d79be",
    features: ["Site Speed Optimization", "Schema Markup", "Error & Crawl Fixes"],
  },
  {
    icon: Zap,
    title: "Off-Page SEO",
    subtitle: "Build Authority & Trust",
    description:
      "Strategic backlink building and authority enhancement to strengthen domain credibility and ranking power.",
    accentColor: "#6d79be",
    features: ["High-Quality Backlinks", "Competitor Analysis", "Authority Building"],
  },
];

export const keypointsData = [
  {
    icon: "Zap",
    title: "Higher Search Rankings",
    description:
      "Improve your website position on Google for targeted keywords.",
  },
  {
    icon: "Shield",
    title: "Long-Term Organic Growth",
    description:
      "Sustainable SEO strategies designed for consistent traffic growth.",
  },
  {
    icon: "Code",
    title: "Technical Optimization",
    description:
      "Fix technical issues that impact website performance and indexing.",
  },
  {
    icon: "Gauge",
    title: "Performance Tracking",
    description:
      "Monitor keyword rankings, traffic, and conversions with detailed reports.",
  },
  {
    icon: "Users",
    title: "Targeted Traffic",
    description:
      "Attract the right audience actively searching for your products or services.",
  },
  {
    icon: "Check",
    title: "Transparent Reporting",
    description:
      "Clear monthly reports with measurable SEO performance metrics.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: 30,
    period: "Monthly",
    icon: Code,
    features: [
      "Keyword Research (10 Keywords)",
      "Basic On-Page Optimization",
      "Technical SEO Audit",
      "Monthly SEO Report",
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
      "Advanced On-Page Optimization",
      "Off-Page SEO & Link Building",
      "Competitor Analysis",
      "Content Optimization",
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
      "Technical SEO Improvements",
      "High Authority Backlinks",
      "Conversion Rate Optimization",
      "Dedicated SEO Manager",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Extended plan selected"),
  },
];

export const taxiServiceData = {
  title: {
    beforeHighlight: 'Steps to',
    highlight: 'SEO Success'
  },
  subtitle: 'A structured and performance-driven process to improve rankings and increase organic traffic',
  primaryColor: '#4795fe',
  secondaryColor: '#ffffff',
  ctaText: 'Start SEO Growth',
  steps: [
    {
      id: 1,
      title: 'Website SEO Audit',
      icon: Users,
      description:
        'We analyze your website to identify technical issues, keyword gaps, and ranking opportunities.',
      date: 'Step 1'
    },
    {
      id: 2,
      title: 'Keyword & Competitor Research',
      icon: Search,
      description:
        'In-depth research to find high-converting keywords and analyze competitor strategies.',
      date: 'Step 2'
    },
    {
      id: 3,
      title: 'On-Page Optimization',
      icon: Lightbulb,
      description:
        'Optimizing content, meta tags, headings, and internal structure for better rankings.',
      date: 'Step 3'
    },
    {
      id: 4,
      title: 'Technical & Off-Page SEO',
      icon: TrendingUp,
      description:
        'Improving website performance and building high-quality backlinks for authority growth.',
      date: 'Step 4'
    },
    {
      id: 5,
      title: 'Performance Tracking',
      icon: BarChart,
      description:
        'Monitoring rankings, traffic, and conversions with transparent reporting.',
      date: 'Step 5'
    },
    {
      id: 6,
      title: 'Scaling & Continuous Optimization',
      icon: Rocket,
      description:
        'Ongoing improvements to maintain rankings and drive sustainable organic growth.',
      date: 'Step 6'
    }
  ]
};
