import { Target, Users, Lightbulb, Code, Rocket, Zap, TrendingUp, Shield, BarChart, Search } from 'lucide-react';

export const aboutData = [
  {
    title: "Our Mission",
    description:
      "At Debox Technology, our mission is to build high-performance, scalable, and user-friendly websites that help businesses establish a strong digital presence and drive measurable growth.",
    icon: Target,
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=1000&fit=crop",
    imageAlt: "Website development strategy planning",
  },
  {
    title: "Our Team",
    description:
      "Our team of skilled developers, UI/UX designers, and project managers work together to create responsive, secure, and visually engaging websites tailored to your business needs.",
    icon: Users,
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=1000&fit=crop",
    imageAlt: "Website development team collaboration",
  },
  {
    title: "Our Approach",
    description:
      "We follow a structured development process — from requirement analysis and wireframing to development, testing, and deployment — ensuring quality, performance, and seamless user experience.",
    icon: Lightbulb,
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=1000&fit=crop",
    imageAlt: "Website planning and wireframing process",
  },
  {
    title: "Our Growth",
    description:
      "We help businesses scale with modern, SEO-friendly, and conversion-optimized websites that support long-term digital growth and brand credibility.",
    icon: Rocket,
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=1000&fit=crop",
    imageAlt: "Business growth through website development",
  },
];

export const cardsData = [
  {
    icon: TrendingUp,
    title: "Custom Website Development",
    subtitle: "Built for Performance",
    description:
      "We develop fully customized websites designed to match your brand identity and business objectives.",
    accentColor: "#6d79be",
    features: ["Responsive Design", "Modern UI/UX", "SEO-Friendly Structure"],
  },
  {
    icon: Shield,
    title: "E-Commerce Development",
    subtitle: "Sell Online Seamlessly",
    description:
      "Secure and scalable e-commerce solutions that enhance shopping experiences and maximize conversions.",
    accentColor: "#6d79be",
    features: ["Payment Gateway Integration", "Product Management", "Secure Checkout"],
  },
  {
    icon: Zap,
    title: "Website Optimization",
    subtitle: "Fast & Secure",
    description:
      "Improve website speed, security, and performance to ensure smooth user experience across all devices.",
    accentColor: "#6d79be",
    features: ["Speed Optimization", "Security Enhancements", "Performance Monitoring"],
  },
];

export const keypointsData = [
  {
    icon: "Zap",
    title: "High-Performance Websites",
    description:
      "Fast-loading and optimized websites built for superior performance.",
  },
  {
    icon: "Shield",
    title: "Secure & Reliable",
    description:
      "Strong security measures to protect your website and customer data.",
  },
  {
    icon: "Code",
    title: "Modern Technologies",
    description:
      "Websites developed using the latest frameworks and best practices.",
  },
  {
    icon: "Gauge",
    title: "SEO-Optimized Structure",
    description:
      "Built with search engine-friendly architecture for better rankings.",
  },
  {
    icon: "Users",
    title: "User-Centric Design",
    description:
      "Intuitive and engaging user experiences that drive conversions.",
  },
  {
    icon: "Check",
    title: "Ongoing Support & Maintenance",
    description:
      "Continuous updates and technical support to keep your website running smoothly.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: 30,
    period: "Monthly",
    icon: Code,
    features: [
      "5-Page Responsive Website",
      "Basic UI/UX Design",
      "Contact Form Integration",
      "SEO Setup (Basic)",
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
      "Up to 10 Pages",
      "Advanced UI/UX Design",
      "Speed Optimization",
      "CMS Integration",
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
      "Custom Web Application",
      "E-Commerce Integration",
      "Advanced Security Setup",
      "Dedicated Project Manager",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Extended plan selected"),
  },
];

export const taxiServiceData = {
  title: {
    beforeHighlight: 'Steps to',
    highlight: 'Website Success'
  },
  subtitle: 'A structured and strategic process to design, develop, and launch high-performing websites',
  primaryColor: '#4795fe',
  secondaryColor: '#ffffff',
  ctaText: 'Build My Website',
  steps: [
    {
      id: 1,
      title: 'Requirement Analysis',
      icon: Users,
      description:
        'We understand your business goals, target audience, and technical requirements.',
      date: 'Step 1'
    },
    {
      id: 2,
      title: 'Planning & Wireframing',
      icon: Search,
      description:
        'Creating layout structures and user journey maps before development begins.',
      date: 'Step 2'
    },
    {
      id: 3,
      title: 'Design & Development',
      icon: Lightbulb,
      description:
        'Developing a responsive, modern website aligned with your brand identity.',
      date: 'Step 3'
    },
    {
      id: 4,
      title: 'Testing & Optimization',
      icon: TrendingUp,
      description:
        'Ensuring speed, security, responsiveness, and performance across devices.',
      date: 'Step 4'
    },
    {
      id: 5,
      title: 'Launch & Deployment',
      icon: BarChart,
      description:
        'Deploying your website smoothly with complete setup and configuration.',
      date: 'Step 5'
    },
    {
      id: 6,
      title: 'Maintenance & Growth',
      icon: Rocket,
      description:
        'Ongoing updates, improvements, and support to scale your digital presence.',
      date: 'Step 6'
    }
  ]
};
