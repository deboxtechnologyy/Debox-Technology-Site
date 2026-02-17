import { Target, Users, Lightbulb, Code, Rocket, Zap, TrendingUp, Shield, BarChart, Search } from 'lucide-react';

export const aboutData = [
  {
    title: "Our Mission",
    description:
      "Our mission is to help businesses grow their visibility on Google Search and Google Maps through strategic Google Business Profile optimization. We focus on improving rankings, increasing local leads, and building strong online credibility.",
    icon: Target,
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=1000&fit=crop",
    imageAlt: "Google Business Profile strategy planning",
  },
  {
    title: "Our Team",
    description:
      "Our team of local SEO specialists and Google Listing experts works together to optimize profiles, manage reviews, and implement ranking strategies that attract real local customers.",
    icon: Users,
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=1000&fit=crop",
    imageAlt: "Local SEO and Google listing team collaboration",
  },
  {
    title: "Our Approach",
    description:
      "We follow a research-driven approach by analyzing competitors, local keywords, and customer behavior. This allows us to optimize your Google Business Profile for higher visibility, more calls, and better conversions.",
    icon: Lightbulb,
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=1000&fit=crop",
    imageAlt: "Local SEO research and planning",
  },
  {
    title: "Our Growth",
    description:
      "We help businesses scale their local presence by improving profile performance, increasing positive reviews, and continuously optimizing listings for long-term success.",
    icon: Rocket,
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=1000&fit=crop",
    imageAlt: "Business growth through Google listing optimization",
  },
];

export const cardsData = [
  {
    icon: TrendingUp,
    title: "Profile Optimization",
    subtitle: "Improve Local Visibility",
    description:
      "Complete Google Business Profile optimization to help your business rank higher on Google Search and Google Maps.",
    accentColor: "#6d79be",
    features: ["Business Info Optimization", "Category Setup", "Service Area Targeting"],
  },
  {
    icon: Shield,
    title: "Review Management",
    subtitle: "Build Customer Trust",
    description:
      "Strategic review generation and response management to improve ratings and increase customer confidence.",
    accentColor: "#6d79be",
    features: ["Review Strategy", "Response Handling", "Reputation Improvement"],
  },
  {
    icon: Zap,
    title: "Local Ranking Boost",
    subtitle: "More Calls & Leads",
    description:
      "Data-driven local SEO techniques designed to increase profile visibility, calls, website clicks, and direction requests.",
    accentColor: "#6d79be",
    features: ["Local Keyword Targeting", "Competitor Analysis", "Performance Monitoring"],
  },
];

export const keypointsData = [
  {
    icon: "Zap",
    title: "Higher Google Rankings",
    description:
      "Increase your visibility in local search results and Google Maps for targeted local keywords.",
  },
  {
    icon: "Shield",
    title: "Optimized Business Profile",
    description:
      "Complete optimization of your Google Business Profile including business details, services, and images.",
  },
  {
    icon: "Code",
    title: "Smart Listing Optimization",
    description:
      "Continuous updates and keyword improvements to maintain strong local search performance.",
  },
  {
    icon: "Gauge",
    title: "Scalable Local Growth",
    description:
      "Strategies designed to grow your local reach and attract more potential customers over time.",
  },
  {
    icon: "Users",
    title: "Dedicated Profile Support",
    description:
      "Ongoing assistance for managing, updating, and improving your Google Business presence.",
  },
  {
    icon: "Check",
    title: "Transparent Reporting",
    description:
      "Clear performance insights including profile views, calls, clicks, and customer engagement metrics.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: 30,
    period: "Monthly",
    icon: Code,
    features: [
      "Google Business Profile Setup",
      "Basic Profile Optimization",
      "Keyword Optimization (5 Keywords)",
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
      "Advanced Local SEO Optimization",
      "Review Management Support",
      "Google Posts Creation",
      "Call & Click Tracking",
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
      "Advanced Competitor Analysis",
      "Ongoing Profile Optimization",
      "Reputation Growth Strategy",
      "Dedicated Account Support",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Extended plan selected"),
  },
];

export const taxiServiceData = {
  title: {
    beforeHighlight: 'Steps to',
    highlight: 'Google Listing Success'
  },
  subtitle: 'A structured and result-driven process to improve your Google Business visibility and generate local leads',
  primaryColor: '#4795fe',
  secondaryColor: '#ffffff',
  ctaText: 'Optimize My Listing',
  steps: [
    {
      id: 1,
      title: 'Profile Audit & Setup',
      icon: Users,
      description:
        'We create or audit your existing Google Business Profile to identify missing details and ranking improvement opportunities.',
      date: 'Step 1'
    },
    {
      id: 2,
      title: 'Local Keyword & Competitor Research',
      icon: Search,
      description:
        'We analyze your competitors and identify high-impact local keywords to improve your search visibility.',
      date: 'Step 2'
    },
    {
      id: 3,
      title: 'Profile Optimization',
      icon: Lightbulb,
      description:
        'Optimizing business description, categories, services, images, and service areas for maximum discoverability.',
      date: 'Step 3'
    },
    {
      id: 4,
      title: 'Execution & Optimization',
      icon: TrendingUp,
      description:
        'Implementing review strategies, posting updates, and continuously improving your profile performance.',
      date: 'Step 4'
    },
    {
      id: 5,
      title: 'Performance Tracking & Reporting',
      icon: BarChart,
      description:
        'Monitoring profile views, calls, clicks, and direction requests with transparent reporting.',
      date: 'Step 5'
    },
    {
      id: 6,
      title: 'Scaling & Long-Term Growth',
      icon: Rocket,
      description:
        'Continuous optimization and expansion strategies to maintain strong local rankings and steady lead growth.',
      date: 'Step 6'
    }
  ]
};
