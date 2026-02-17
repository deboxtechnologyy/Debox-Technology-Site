import React, { useEffect, useState } from 'react';
import { Search, Calendar, User, Tag, ArrowRight, TrendingUp } from 'lucide-react';

const BlogFrontend = () => {
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([{ id: 0, name: 'All Categories' }]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [page, setPage] = useState(1);
  const [limit] = useState(6);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  // Scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Fetch categories dynamically
  useEffect(() => {
    fetch('https://deboxtechnology.com/api/categories.php')
      .then(res => res.json())
      .then(data => setCategories([{ id: 0, name: 'All Categories' }, ...data]))
      .catch(err => console.error('Error fetching categories:', err));
  }, []);

  // Fetch blogs from posts.php with search, filter, and pagination
  useEffect(() => {
    const fetchBlogs = () => {
      setLoading(true);
      let url = `https://deboxtechnology.com/api/posts.php?page=${page}&limit=${limit}`;
      if (searchQuery) url += `&q=${encodeURIComponent(searchQuery)}`;
      if (selectedCategory && selectedCategory !== 0) url += `&category_id=${selectedCategory}`;

      fetch(url)
        .then(res => res.json())
        .then(data => {
          setBlogs(data.data || []);
          setTotal(data.total || 0);
          setLoading(false);
        })
        .catch(err => {
          console.error('Error fetching blogs:', err);
          setBlogs([]);
          setTotal(0);
          setLoading(false);
        });
    };

    fetchBlogs();
  }, [searchQuery, selectedCategory, page, limit]);

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="min-h-screen bg-[#000000]">
      {/* Hero Header with Gradient Overlay */}
      <div className="relative mb-0 overflow-hidden h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px]">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: 'url(/blog-img/blog-banner1.png)',
          }}
        ></div>
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black"></div>
        
   

        <div className="relative h-full flex items-center justify-center px-4 sm:px-8 md:px-16 max-w-7xl mx-auto">
          <div className="text-center">
            {/* Glowing Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4795fe]/10 border border-[#4795fe]/30 mb-6 backdrop-blur-sm">
              <TrendingUp className="w-4 h-4 text-[#4795fe]" />
              <span className="text-[#ffffff] text-sm font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
                Latest Insights & Stories
              </span>
            </div>

            <h1 
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 text-[#ffffff] tracking-tight"
              style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
            >
              OUR <span className="text-[#4795fe]">BLOGS</span>
            </h1>
            
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-[2px] w-16 bg-[#4795fe]"></div>
              <div className="h-[2px] w-8 bg-[#4795fe]/50"></div>
              <div className="h-[2px] w-4 bg-[#4795fe]/30"></div>
            </div>

            <p 
              className="text-[#ffffff]/90 text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mx-auto px-4"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
             Since 2021, we’ve been building digital solutions that drive real impact.<br className="hidden sm:block" />
Debox Technology delivers innovative, scalable, and reliable tech—<br className="hidden sm:block" />
<span className="text-[#4795fe]">crafted with precision to power your digital growth.</span>

            </p>
          </div>
        </div>

        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
      </div>

      {/* Search & Filter Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-gradient-to-br from-[#4795fe]/5 to-transparent border border-[#4795fe]/20 rounded-2xl p-6 sm:p-8 mb-12 backdrop-blur-sm">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative group">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#4795fe] w-5 h-5 transition-all group-focus-within:scale-110" />
              <input
                type="text"
                placeholder="Search for blogs, topics, insights..."
                value={searchQuery}
                onChange={e => { setSearchQuery(e.target.value); setPage(1); }}
                className="w-full pl-12 pr-4 py-4 bg-[#000000] border-2 border-[#4795fe]/30 rounded-xl focus:outline-none focus:border-[#4795fe] text-[#ffffff] placeholder-[#ffffff]/50 transition-all"
                style={{ fontFamily: "'Inter', sans-serif" }}
              />
            </div>

            {/* Category Dropdown */}
            <div className="lg:w-72">
              <select
                value={selectedCategory}
                onChange={e => { setSelectedCategory(parseInt(e.target.value)); setPage(1); }}
                className="w-full px-4 py-4 bg-[#000000] border-2 border-[#4795fe]/30 rounded-xl focus:outline-none focus:border-[#4795fe] text-[#ffffff] transition-all cursor-pointer"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id} className="bg-[#000000]">{cat.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Results Counter */}
          {!loading && (
            <div className="mt-4 flex items-center gap-2 text-[#ffffff]/70 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
              <div className="w-2 h-2 bg-[#4795fe] rounded-full animate-pulse"></div>
              <span>Found {total} blog{total !== 1 ? 's' : ''}</span>
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-[#4795fe]/20 border-t-[#4795fe] rounded-full animate-spin"></div>
            </div>
            <p 
              className="text-[#ffffff]/70 text-lg mt-6"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Loading blogs...
            </p>
          </div>
        )}

        {/* Blog Grid */}
        {!loading && blogs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog, index) => (
              <article
                key={blog.id}
                className="group bg-zinc-800 rounded-2xl overflow-hidden border-2 border-zinc-800 hover:border-[#4795fe] transition-all duration-500 hover:shadow-2xl hover:shadow-[#4795fe]/30 hover:-translate-y-3 relative"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Glow Effect on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#4795fe]/0 via-[#4795fe]/0 to-[#4795fe]/0 group-hover:from-[#4795fe]/5 group-hover:via-[#4795fe]/0 group-hover:to-[#4795fe]/5 transition-all duration-500 rounded-2xl pointer-events-none"></div>
                
                {/* Image Container */}
                <div className="relative h-56 overflow-hidden bg-zinc-800">
                  <img
                    src={blog.image_path}
                    alt={blog.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                    onError={(e) => {
                      e.target.src = '/blog-img/placeholder.png';
                    }}
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent opacity-80"></div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#4795fe] shadow-lg shadow-[#4795fe]/50 group-hover:shadow-[#4795fe]/80 transition-all duration-300">
                      <Tag className="w-3.5 h-3.5 text-[#ffffff]" />
                      <span 
                        className="text-xs font-bold text-[#ffffff] uppercase tracking-wider"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {blog.category_name || 'General'}
                      </span>
                    </div>
                  </div>

                  {/* Decorative Corner */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#4795fe]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* Content */}
                <div className="p-6 relative">
                  {/* Title */}
                  <h2 
                    className="text-2xl font-bold mb-4 text-[#ffffff] group-hover:text-[#4795fe] transition-colors duration-300 line-clamp-2 leading-tight"
                    style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
                  >
                    {blog.title}
                  </h2>

                  {/* Decorative Line */}
                  <div className="w-12 h-1 bg-gradient-to-r from-[#4795fe] to-transparent mb-4 group-hover:w-24 transition-all duration-500"></div>

                  {/* Meta Info */}
                  <div className="flex items-center justify-between text-sm text-zinc-400 mb-6 bg-zinc-800/50 rounded-lg p-3 backdrop-blur-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                    <div className="flex items-center gap-2 group-hover:text-[#ffffff] transition-colors duration-300">
                      <div className="w-8 h-8 rounded-full bg-[#4795fe]/20 flex items-center justify-center">
                        <User className="w-4 h-4 text-[#4795fe]" />
                      </div>
                      <span className="font-medium">Admin</span>
                    </div>
                    <div className="flex items-center gap-2 group-hover:text-[#ffffff] transition-colors duration-300">
                      <Calendar className="w-4 h-4 text-[#4795fe]" />
                      <span className="font-medium">{blog.published_at}</span>
                    </div>
                  </div>

                  {/* Read More Button */}
                  <button
                    className="w-full py-3.5 rounded-xl font-bold text-[#ffffff] bg-gradient-to-r from-[#4795fe] to-[#5ba5ff] hover:from-[#5ba5ff] hover:to-[#4795fe] transition-all duration-300 flex items-center justify-center gap-2 group/btn shadow-lg shadow-[#4795fe]/20 hover:shadow-[#4795fe]/40 relative overflow-hidden"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    onClick={() => window.location.href = `/blog/${blog.id}`}
                  >
                    {/* Button Shine Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700"></div>
                    <span className="relative z-10">Read Full Article</span>
                    <ArrowRight className="w-5 h-5 transition-transform group-hover/btn:translate-x-2 relative z-10" />
                  </button>
                </div>

                {/* Bottom Accent Line */}
                <div className="h-1 bg-gradient-to-r from-transparent via-[#4795fe] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </article>
            ))}
          </div>
        ) : !loading && (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#4795fe]/10 border-2 border-[#4795fe]/30 mb-6">
              <Search className="w-10 h-10 text-[#4795fe]" />
            </div>
            <h3 
              className="text-2xl font-bold text-[#ffffff] mb-3"
              style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
            >
              No Blogs Found
            </h3>
            <p 
              className="text-[#ffffff]/60 text-lg"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}

        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-16">
            <button
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="px-6 py-3 bg-[#4795fe] hover:bg-[#5ba5ff] text-[#ffffff] rounded-xl font-semibold disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-lg hover:shadow-[#4795fe]/30"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Previous
            </button>
            
            <div className="flex items-center gap-3">
              <span 
                className="px-5 py-3 bg-gradient-to-br from-[#4795fe]/20 to-[#4795fe]/10 border border-[#4795fe]/30 rounded-xl text-[#ffffff] font-bold min-w-[120px] text-center"
                style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
              >
                {page} <span className="text-[#4795fe]">/</span> {totalPages}
              </span>
            </div>

            <button
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
              className="px-6 py-3 bg-[#4795fe] hover:bg-[#5ba5ff] text-[#ffffff] rounded-xl font-semibold disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-lg hover:shadow-[#4795fe]/30"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Next
            </button>
          </div>
        )}
      </div>
      <style jsx>{`
                @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Rajdhani:wght@300;400;500;600;700&family=Exo+2:wght@100;200;300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap');
`}</style>
    </div>
  );
};

export default BlogFrontend;