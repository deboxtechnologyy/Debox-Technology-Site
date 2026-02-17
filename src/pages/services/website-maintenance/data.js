import { Target, Users, Lightbulb, Code, Rocket, Zap, TrendingUp, Shield, BarChart, Search } from 'lucide-react';

export const aboutData = [
  {
    title: "Our Mission",
    description:
      "At Debox Technology, our mission is to provide reliable and proactive website maintenance services that ensure your website remains secure, updated, and high-performing at all times.",
    icon: Target,
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=1000&fit=crop",
    imageAlt: "Website maintenance strategy planning",
  },
  {
    title: "Our Team",
    description:
      "Our team of experienced developers and support specialists continuously monitor, update, and maintain websites to prevent issues and ensure smooth performance.",
    icon: Users,
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=1000&fit=crop",
    imageAlt: "Website maintenance team collaboration",
  },
  {
    title: "Our Approach",
    description:
      "We follow a structured maintenance process — including regular updates, security patches, performance optimization, backups, and technical monitoring — to keep your website stable and secure.",
    icon: Lightbulb,
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=1000&fit=crop",
    imageAlt: "Website maintenance and monitoring process",
  },
  {
    title: "Our Growth",
    description:
      "Through consistent maintenance and technical support, we help businesses maintain website reliability, protect data, and ensure long-term digital success.",
    icon: Rocket,
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=1000&fit=crop",
    imageAlt: "Business growth through website maintenance",
  },
];

export const cardsData = [
  {
    icon: TrendingUp,
    title: "Website Performance Monitoring",
    subtitle: "Optimized & Stable",
    description:
      "Continuous monitoring and optimization to ensure your website performs smoothly across all devices.",
    accentColor: "#6d79be",
    features: ["Speed Optimization", "Uptime Monitoring", "Performance Reports"],
  },
  {
    icon: Shield,
    title: "Security & Protection",
    subtitle: "Safe & Secure",
    description:
      "Protect your website with regular security updates, malware scanning, and vulnerability protection.",
    accentColor: "#6d79be",
    features: ["Security Patches", "Malware Scanning", "Data Protection"],
  },
  {
    icon: Zap,
    title: "Technical Updates & Support",
    subtitle: "Always Updated",
    description:
      "Regular CMS, plugin, and system updates along with quick bug fixes and technical support.",
    accentColor: "#6d79be",
    features: ["System Updates", "Bug Fixing", "Technical Assistance"],
  },
];

export const keypointsData = [
  {
    icon: "Zap",
    title: "High-Performance Maintenance",
    description:
      "Regular optimization to maintain fast loading speeds and smooth functionality.",
  },
  {
    icon: "Shield",
    title: "Secure & Protected",
    description:
      "Strong security measures to safeguard your website and customer information.",
  },
  {
    icon: "Code",
    title: "Regular Technical Updates",
    description:
      "Timely updates to frameworks, plugins, and systems to avoid compatibility issues.",
  },
  {
    icon: "Gauge",
    title: "Performance Tracking",
    description:
      "Ongoing monitoring of website health, uptime, and system performance.",
  },
  {
    icon: "Users",
    title: "Dedicated Support Team",
    description:
      "Reliable technical assistance whenever you need help or troubleshooting.",
  },
  {
    icon: "Check",
    title: "Backup & Recovery",
    description:
      "Scheduled backups to ensure your website data is always secure and recoverable.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: 30,
    period: "Monthly",
    icon: Code,
    features: [
      "Monthly Website Updates",
      "Basic Security Monitoring",
      "Weekly Backups",
      "Performance Check",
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
      "Bi-Weekly Updates",
      "Advanced Security Monitoring",
      "Speed Optimization",
      "Priority Support",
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
      "24/7 Monitoring",
      "Daily Backups",
      "Advanced Performance Optimization",
      "Dedicated Technical Manager",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Extended plan selected"),
  },
];

export const taxiServiceData = {
  title: {
    beforeHighlight: 'Steps to',
    highlight: 'Reliable Website Maintenance'
  },
  subtitle: 'A structured process to monitor, protect, and optimize your website continuously',
  primaryColor: '#4795fe',
  secondaryColor: '#ffffff',
  ctaText: 'Maintain My Website',
  steps: [
    {
      id: 1,
      title: 'Website Audit',
      icon: Users,
      description:
        'We analyze your website’s current performance, security status, and technical setup.',
      date: 'Step 1'
    },
    {
      id: 2,
      title: 'Security Updates',
      icon: Search,
      description:
        'Implementing security patches and fixing vulnerabilities.',
      date: 'Step 2'
    },
    {
      id: 3,
      title: 'System Optimization',
      icon: Lightbulb,
      description:
        'Improving speed, database efficiency, and overall functionality.',
      date: 'Step 3'
    },
    {
      id: 4,
      title: 'Backup Setup',
      icon: TrendingUp,
      description:
        'Configuring regular backups to prevent data loss.',
      date: 'Step 4'
    },
    {
      id: 5,
      title: 'Monitoring & Testing',
      icon: BarChart,
      description:
        'Continuous monitoring to ensure uptime and performance stability.',
      date: 'Step 5'
    },
    {
      id: 6,
      title: 'Ongoing Support',
      icon: Rocket,
      description:
        'Providing continuous technical support and maintenance improvements.',
      date: 'Step 6'
    }
  ]
};
