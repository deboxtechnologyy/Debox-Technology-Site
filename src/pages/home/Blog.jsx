import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const blogPosts = [
  {
    id: 1,
    title: "The Future of AI in Digital Marketing",
    excerpt: "Discover how artificial intelligence is revolutionizing marketing strategies and customer engagement in 2025.",
    date: "Feb 5, 2025",
    author: "Sarah Chen",
    category: "AI & Technology",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop",
    readTime: "5 min read"
  },

  {
    id: 3,
    title: "Social Media Trends to Watch",
    excerpt: "Stay ahead of the curve with the emerging social media trends that will dominate this year.",
    date: "Jan 30, 2025",
    author: "Ammy Chaubey",
    category: "Social Media",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=500&fit=crop",
    readTime: "6 min read"
  },
  {
    id: 4,
    title: "Content Marketing Best Practices",
    excerpt: "Master the art of creating compelling content that resonates with your audience and drives conversions.",
    date: "Jan 28, 2025",
    author: "Danish Patel",
    category: "Content Strategy",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop",
    readTime: "8 min read"
  },
  {
    id: 5,
    title: "PPC Advertising ROI Optimization",
    excerpt: "Maximize your return on investment with proven pay-per-click advertising strategies and techniques.",
    date: "Jan 25, 2025",
    author: "Lovely Singh",
    category: "PPC",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
    readTime: "6 min read"
  },
  {
    id: 6,
    title: "Email Marketing in the Modern Age",
    excerpt: "Explore innovative email marketing tactics that break through the noise and engage subscribers effectively.",
    date: "Jan 22, 2025",
    author: "Jay Singh",
    category: "Email Marketing",
    image: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=800&h=500&fit=crop",
    readTime: "5 min read"
  },
  {
    id: 7,
    title: "Google Ads vs Meta Ads: Which Wins?",
    excerpt: "A deep dive comparison of Google and Meta advertising platforms to help you allocate your budget smartly.",
    date: "Jan 20, 2025",
    author: "Riya Sharma",
    category: "Paid Ads",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    readTime: "9 min read"
  },
 
];

const FEATURED_INTERVAL = 4000;

export default function DigitalMarketingBlog() {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [visibleCount, setVisibleCount] = useState(6);

  // Auto-rotate featured post
  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setFeaturedIndex(prev => (prev + 1) % blogPosts.length);
        setIsAnimating(false);
      }, 400);
    }, FEATURED_INTERVAL);
    return () => clearInterval(timer);
  }, []);

  const featured = blogPosts[featuredIndex];
  const gridPosts = blogPosts.filter((_, i) => i !== featuredIndex).slice(0, visibleCount);

  const goToFeatured = (index) => {
    if (index === featuredIndex) return;
    setIsAnimating(true);
    setTimeout(() => {
      setFeaturedIndex(index);
      setIsAnimating(false);
    }, 300);
  };

  return (
    <div className="min-h-screen text-white relative" style={{ background: '#000000' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Inter:wght@400;500;600;700&display=swap');

        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes cardIn {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .featured-content {
          transition: opacity 0.4s ease, transform 0.4s ease;
        }
        .featured-content.animating {
          opacity: 0;
          transform: translateY(12px);
        }
        .blog-card {
          animation: cardIn 0.5s ease backwards;
        }
        .card-img {
          transition: transform 0.5s ease;
        }
        .blog-card:hover .card-img {
          transform: scale(1.05);
        }
        .progress-bar {
          animation: progressFill ${FEATURED_INTERVAL}ms linear infinite;
        }
        @keyframes progressFill {
          from { width: 0%; }
          to   { width: 100%; }
        }
        .dot-btn {
          transition: all 0.3s ease;
        }
      `}</style>

      {/* ── Hero / Header ── */}
      <div className="relative overflow-hidden " >
    
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 relative text-center">
          <div
            className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase"
            style={{ background: 'rgba(71,149,254,0.1)', color: '#4795fe', fontFamily: "'Inter', sans-serif" }}
          >
            Our Blog
          </div>
          <h1
            className="font-bold mb-4 leading-tight"
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 'clamp(2.2rem, 7vw, 5rem)',
            }}
          >
            DIGITAL <span style={{ color: '#4795fe' }}>INSIGHTS</span>
          </h1>
          <p
            className="max-w-3xl mx-auto leading-relaxed"
            style={{
              fontFamily: "'Inter', sans-serif",
              color: 'rgb(156,163,175)',
              fontSize: 'clamp(0.95rem, 2.5vw, 1.2rem)',
            }}
          >
            Stay updated with the latest trends, strategies, and insights in digital marketing
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">

        {/* ── Featured Post (Auto-rotating) ── */}
        <div className="mb-4 flex items-center justify-between">
          <span
            className="text-xs font-bold tracking-widest uppercase"
            style={{ fontFamily: "'Inter', sans-serif", color: '#4795fe' }}
          >
            ✦ Featured Article
          </span>
          <span
            className="text-xs"
            style={{ fontFamily: "'Inter', sans-serif", color: 'rgb(113,113,122)' }}
          >
            {featuredIndex + 1} / {blogPosts.length}
          </span>
        </div>

       

        {/* Featured card */}
        <div
          className="grid lg:grid-cols-2 gap-6 sm:gap-10 items-center mb-6 sm:mb-10 rounded-2xl sm:rounded-3xl overflow-hidden"
          style={{ border: '1px solid rgba(71,149,254,0.2)', background: 'rgba(255,255,255,0.02)' }}
        >
          {/* Image */}
          <div className="relative overflow-hidden" style={{ height: 'clamp(220px, 40vw, 420px)' }}>
            <img
              key={featured.id}
              src={featured.image}
              alt={featured.title}
              className="w-full h-full object-cover"
              style={{
                transition: 'opacity 0.4s ease',
                opacity: isAnimating ? 0 : 1,
              }}
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to right, transparent 60%, rgba(0,0,0,0.6))' }}
            />
            {/* Category badge on image */}
            <div
              className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-bold"
              style={{ background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(71,149,254,0.5)', color: '#4795fe', fontFamily: "'Inter', sans-serif" }}
            >
              {featured.category}
            </div>
          </div>

          {/* Text */}
          <div
            className={`p-6 sm:p-8 lg:p-10 featured-content ${isAnimating ? 'animating' : ''}`}
          >
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span style={{ color: '#4795fe', fontFamily: "'Inter', sans-serif", fontSize: '0.8rem', fontWeight: 600 }}>
                {featured.category}
              </span>
              <span style={{ color: 'rgb(82,82,91)' }}>•</span>
              <span style={{ color: 'rgb(113,113,122)', fontFamily: "'Inter', sans-serif", fontSize: '0.8rem' }}>
                {featured.date}
              </span>
              <span style={{ color: 'rgb(82,82,91)' }}>•</span>
              <span style={{ color: 'rgb(113,113,122)', fontFamily: "'Inter', sans-serif", fontSize: '0.8rem' }}>
                {featured.readTime}
              </span>
            </div>

            <h2
              className="font-bold mb-4 leading-tight"
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: 'clamp(1.4rem, 3.5vw, 2.4rem)',
                color: '#ffffff',
              }}
            >
              {featured.title}
            </h2>

            <p
              className="mb-6 leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif", color: 'rgb(156,163,175)', fontSize: 'clamp(0.875rem, 2vw, 1rem)' }}
            >
              {featured.excerpt}
            </p>

            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                style={{ background: 'rgba(71,149,254,0.2)', border: '1px solid rgba(71,149,254,0.4)', color: '#4795fe', fontFamily: "'Inter', sans-serif" }}
              >
                {featured.author.split(' ').map(n => n[0]).join('')}
              </div>
              <span style={{ fontFamily: "'Inter', sans-serif", color: 'rgb(209,213,219)', fontSize: '0.875rem' }}>
                {featured.author}
              </span>
            </div>

<Link to="/blog">
            <button
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 hover:scale-105 active:scale-95"
              style={{
                fontFamily: "'Inter', sans-serif",
                background: '#4795fe',
                color: '#000',
                boxShadow: '0 0 20px rgba(71,149,254,0.35)',
              }}
            >
              Read Article
              <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            </Link>
          </div>
        </div>

     

     

 

   
      </div>
    </div>
  );
}