import { Target, Users, Lightbulb, Code, Rocket, Zap, TrendingUp, Shield, BarChart, Search } from 'lucide-react';

export const aboutData = [
  {
    title: "Our Mission",
    description:
      "At Debox Technology, our mission is to help brands grow and thrive on social media through creative content, strategic campaigns, and data-driven marketing that builds strong digital presence.",
    icon: Target,
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=1000&fit=crop",
    imageAlt: "Social media marketing strategy planning",
  },
  {
    title: "Our Team",
    description:
      "Our team of social media strategists, content creators, designers, and ad specialists collaborate to create impactful campaigns that engage audiences and drive real business growth.",
    icon: Users,
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=1000&fit=crop",
    imageAlt: "Social media marketing team collaboration",
  },
  {
    title: "Our Approach",
    description:
      "We combine creativity with analytics. From content planning and audience targeting to paid advertising and performance tracking, every strategy is designed for engagement and conversions.",
    icon: Lightbulb,
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=1000&fit=crop",
    imageAlt: "Content strategy and campaign planning",
  },
  {
    title: "Our Growth",
    description:
      "We help businesses scale their brand visibility, grow followers, increase engagement, and turn social media interactions into measurable sales and leads.",
    icon: Rocket,
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=1000&fit=crop",
    imageAlt: "Brand growth through social media marketing",
  },
];

export const cardsData = [
  {
    icon: TrendingUp,
    title: "Social Media Strategy",
    subtitle: "Plan for Consistent Growth",
    description:
      "We develop customized content calendars and growth strategies tailored to your brand and audience.",
    accentColor: "#6d79be",
    features: ["Content Planning", "Audience Research", "Growth Strategy"],
  },
  {
    icon: Shield,
    title: "Content Creation",
    subtitle: "Engage & Inspire",
    description:
      "Creative posts, reels, stories, and visuals designed to increase engagement and brand awareness.",
    accentColor: "#6d79be",
    features: ["Post Designs", "Reels & Short Videos", "Captions & Hashtags"],
  },
  {
    icon: Zap,
    title: "Paid Social Advertising",
    subtitle: "Convert Followers into Customers",
    description:
      "High-performing ad campaigns on Instagram, Facebook, and other platforms to drive leads and sales.",
    accentColor: "#6d79be",
    features: ["Ad Campaign Setup", "Audience Targeting", "Performance Optimization"],
  },
];

export const keypointsData = [
  {
    icon: "Zap",
    title: "Increased Brand Awareness",
    description:
      "Expand your reach and make your brand visible to the right audience.",
  },
  {
    icon: "Shield",
    title: "Stronger Online Presence",
    description:
      "Build credibility and authority through consistent social media activity.",
  },
  {
    icon: "Code",
    title: "Creative & Engaging Content",
    description:
      "High-quality visuals and content that connect with your audience.",
  },
  {
    icon: "Gauge",
    title: "Performance Analytics",
    description:
      "Track engagement, reach, conversions, and campaign performance.",
  },
  {
    icon: "Users",
    title: "Targeted Audience Growth",
    description:
      "Attract and engage users who are genuinely interested in your brand.",
  },
  {
    icon: "Check",
    title: "Transparent Reporting",
    description:
      "Clear insights and reports to measure social media ROI.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: 30,
    period: "Monthly",
    icon: Code,
    features: [
      "8 Social Media Posts per Month",
      "Content Calendar Planning",
      "Basic Hashtag Strategy",
      "Monthly Performance Report",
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
      "15 Posts + 4 Reels per Month",
      "Paid Ad Campaign Setup",
      "Advanced Audience Targeting",
      "Engagement Monitoring",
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
      "Unlimited Content Strategy",
      "Full Ad Campaign Management",
      "Influencer Collaboration Strategy",
      "Dedicated Social Media Manager",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Extended plan selected"),
  },
];

export const taxiServiceData = {
  title: {
    beforeHighlight: 'Steps to',
    highlight: 'Social Media Success'
  },
  subtitle: 'A strategic and creative process to grow your brand across social platforms',
  primaryColor: '#4795fe',
  secondaryColor: '#ffffff',
  ctaText: 'Grow My Social Presence',
  steps: [
    {
      id: 1,
      title: 'Brand & Audience Analysis',
      icon: Users,
      description:
        'We understand your brand voice, target audience, and competitors before planning content.',
      date: 'Step 1'
    },
    {
      id: 2,
      title: 'Content Strategy & Planning',
      icon: Search,
      description:
        'Creating a monthly content calendar aligned with trends and business goals.',
      date: 'Step 2'
    },
    {
      id: 3,
      title: 'Creative Content Production',
      icon: Lightbulb,
      description:
        'Designing engaging posts, reels, and visuals tailored for each platform.',
      date: 'Step 3'
    },
    {
      id: 4,
      title: 'Campaign Execution',
      icon: TrendingUp,
      description:
        'Launching organic and paid campaigns to maximize reach and engagement.',
      date: 'Step 4'
    },
    {
      id: 5,
      title: 'Performance Monitoring',
      icon: BarChart,
      description:
        'Tracking analytics and optimizing campaigns for better results.',
      date: 'Step 5'
    },
    {
      id: 6,
      title: 'Scaling & Growth',
      icon: Rocket,
      description:
        'Continuous optimization to increase followers, engagement, and conversions.',
      date: 'Step 6'
    }
  ]
};
