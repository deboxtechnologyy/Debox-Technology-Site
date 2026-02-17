import React from 'react';

export default function DigitalMarketingBlog() {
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
      id: 2,
      title: "SEO Strategies That Actually Work",
      excerpt: "Learn the latest search engine optimization techniques that drive real results and organic traffic growth.",
      date: "Feb 3, 2025",
      author: "Mike Rodriguez",
      category: "SEO",
      image: "https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?w=800&h=500&fit=crop",
      readTime: "7 min read"
    },
    {
      id: 3,
      title: "Social Media Trends to Watch",
      excerpt: "Stay ahead of the curve with the emerging social media trends that will dominate this year.",
      date: "Jan 30, 2025",
      author: "Emma Thompson",
      category: "Social Media",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=500&fit=crop",
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "Content Marketing Best Practices",
      excerpt: "Master the art of creating compelling content that resonates with your audience and drives conversions.",
      date: "Jan 28, 2025",
      author: "David Park",
      category: "Content Strategy",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop",
      readTime: "8 min read"
    },
    {
      id: 5,
      title: "PPC Advertising ROI Optimization",
      excerpt: "Maximize your return on investment with proven pay-per-click advertising strategies and techniques.",
      date: "Jan 25, 2025",
      author: "Lisa Anderson",
      category: "PPC",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
      readTime: "6 min read"
    },
    {
      id: 6,
      title: "Email Marketing in the Modern Age",
      excerpt: "Explore innovative email marketing tactics that break through the noise and engage subscribers.",
      date: "Jan 22, 2025",
      author: "James Wilson",
      category: "Email Marketing",
      image: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=800&h=500&fit=crop",
      readTime: "5 min read"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white relative">
      {/* Hero Section */}
      <div className="relative overflow-hidden ">
  
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
          <div className="text-center">
            <h1 
              className="text-5xl md:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-white"
              style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
            >
              DIGITAL <span className='text-[#4795fe]'>INSIGHTS</span>
            </h1>
            <p 
              className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Stay updated with the latest trends, strategies, and insights in digital marketing
            </p>
          </div>
        </div>
      </div>

      {/* Featured Post */}
      <div className="max-w-7xl mx-auto  py-10">
        <div className="grid lg:grid-cols-2 gap-8 items-center mb-20">
          <div className="relative group">
            <div className="absolute -inset-1  rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
            <img 
              src={blogPosts[0].image}
              alt={blogPosts[0].title}
              className="relative rounded-lg w-full h-[400px] object-cover"
            />
          
          </div>
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-[#4795fe] text-sm font-semibold" style={{ fontFamily: "'Inter', sans-serif" }}>
                {blogPosts[0].category}
              </span>
              <span className="text-gray-500">•</span>
              <span className="text-gray-400 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                {blogPosts[0].date}
              </span>
            </div>
            <h2 
              className="text-4xl md:text-5xl font-bold mb-4 text-white"
              style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
            >
              {blogPosts[0].title}
            </h2>
            <p 
              className="text-gray-300 text-lg mb-6 leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {blogPosts[0].excerpt}
            </p>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#4795fe] to-[#4795fe] rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {blogPosts[0].author.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <span className="text-gray-300" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {blogPosts[0].author}
                </span>
              </div>
              <span className="text-gray-500">•</span>
              <span className="text-gray-400" style={{ fontFamily: "'Inter', sans-serif" }}>
                {blogPosts[0].readTime}
              </span>
            </div>
            <button className="group relative px-8 py-3 bg-[#4795fe] rounded-lg font-semibold hover:bg-[#4795fe] transition-all duration-300" style={{ fontFamily: "'Inter', sans-serif" }}>
              Read Article
              <span className="absolute inset-0 rounded-lg bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></span>
            </button>
          </div>
        </div>



      </div>

     
    </div>
  );
}