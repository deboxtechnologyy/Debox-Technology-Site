import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Calendar, User, Tag, ArrowLeft, Clock, Share2, Bookmark, Heart, Eye } from "lucide-react";

const BlogDetail = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    fetch(`https://blukingsdistillers.com/api/post_detail.php?id=${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch blog details");
        return res.json();
      })
      .then((data) => {
        setBlog(data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching blog:", err);
        setError("Unable to load blog details.");
        setLoading(false);
      });
  }, [id]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#4795fe] mb-4"></div>
          <p className="text-white text-lg font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
            Loading amazing content...
          </p>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-center bg-zinc-900 p-8 rounded-2xl shadow-2xl border border-zinc-800">
          <div className="text-[#4795fe] text-6xl mb-4">⚠️</div>
          <p className="text-white text-xl font-semibold mb-2" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            {error}
          </p>
          <Link
            to="/blog"
            className="inline-block mt-6 px-6 py-3 bg-[#4795fe] text-white rounded-lg hover:bg-[#3a7dd9] transition-all font-medium"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Return to Blogs
          </Link>
        </div>
      </div>
    );

  if (!blog)
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-center">
          <p className="text-white text-xl" style={{ fontFamily: "'Inter', sans-serif" }}>
            Blog not found.
          </p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-black">
      {/* Animated Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#4795fe] rounded-full mix-blend-multiply filter blur-[128px] opacity-10 animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#4795fe] rounded-full mix-blend-multiply filter blur-[128px] opacity-10 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Sleek Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-black/80 border-b border-zinc-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link
              to="/blog"
              className="flex items-center gap-2 text-[#4795fe] hover:text-white font-medium transition-all group"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Blogs</span>
            </Link>
        
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`p-2 rounded-lg transition-all ${
                  isBookmarked
                    ? "bg-[#4795fe] text-white shadow-lg shadow-[#4795fe]/50"
                    : "bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800"
                }`}
              >
                <Bookmark className={`w-5 h-5 ${isBookmarked ? "fill-current" : ""}`} />
              </button>
              <button className="p-2 rounded-lg bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Image Section with Modern Frame */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="relative rounded-3xl overflow-hidden group">
          {/* Glowing border effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#4795fe] via-white to-[#4795fe] opacity-20 blur-xl"></div>
          
          <div className="relative bg-zinc-900 p-1 rounded-3xl">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src={blog.image_path}
                alt={blog.title}
                className="w-full h-[500px] object-cover transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
              
              {/* Category Badge */}
              <div className="absolute top-6 left-6">
                <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#4795fe] backdrop-blur-sm shadow-2xl shadow-[#4795fe]/50 text-white font-semibold text-sm border border-[#4795fe]/50"
                  style={{ fontFamily: "'Inter', sans-serif" }}>
                  <Tag className="w-4 h-4" />
                  {blog.category_name || "General"}
                </span>
              </div>

              {/* Reading Stats */}
              <div className="absolute bottom-6 right-6 flex items-center gap-3">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 backdrop-blur-md border border-zinc-800">
                  <Clock className="w-4 h-4 text-[#4795fe]" />
                  <span className="text-white text-sm font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
                    5 min read
                  </span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 backdrop-blur-md border border-zinc-800">
                  <Eye className="w-4 h-4 text-[#4795fe]" />
                  <span className="text-white text-sm font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
                    1.2k views
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <article className="bg-zinc-900 rounded-3xl shadow-2xl border border-zinc-800 overflow-hidden">
          {/* Content Header */}
          <div className="p-8 md:p-12 border-b border-zinc-800 bg-gradient-to-br from-zinc-900 to-black">
            {/* Title */}
            <h1 
              className="text-4xl md:text-6xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-white via-[#4795fe] to-white leading-tight tracking-tight"
              style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
            >
              {blog.title}
            </h1>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-[#4795fe]/10 rounded-lg border border-[#4795fe]/30">
                  <User className="w-5 h-5 text-[#4795fe]" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500 uppercase tracking-wider" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Author
                  </p>
                  <span className="text-white font-semibold" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Admin
                  </span>
                </div>
              </div>
              
              <div className="h-8 w-px bg-zinc-800"></div>
              
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-[#4795fe]/10 rounded-lg border border-[#4795fe]/30">
                  <Calendar className="w-5 h-5 text-[#4795fe]" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500 uppercase tracking-wider" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Published
                  </p>
                  <span className="text-white font-semibold" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {blog.published_at}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Excerpt */}
          {blog.body && (
            <div className="p-8 md:p-12 bg-gradient-to-r from-zinc-900 via-zinc-900 to-black border-b border-zinc-800">
              <div className="relative pl-6 border-l-4 border-[#4795fe]">
                <p 
                  className="text-xl text-zinc-300 leading-relaxed italic"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {blog.body}
                </p>
              </div>
            </div>
          )}

          {/* Main Content */}
          <div className="p-8 md:p-12">
            <div
              className="prose prose-lg prose-invert max-w-none
                prose-headings:text-white prose-headings:font-bold
                prose-h1:text-4xl prose-h2:text-3xl prose-h3:text-2xl
                prose-p:text-zinc-300 prose-p:leading-relaxed
                prose-a:text-[#4795fe] prose-a:no-underline hover:prose-a:underline
                prose-strong:text-white prose-strong:font-semibold
                prose-img:rounded-2xl prose-img:shadow-2xl prose-img:border prose-img:border-zinc-800
                prose-code:text-[#4795fe] prose-code:bg-zinc-800 prose-code:px-2 prose-code:py-1 prose-code:rounded
                prose-blockquote:border-l-[#4795fe] prose-blockquote:text-zinc-400
                prose-ul:text-zinc-300 prose-ol:text-zinc-300"
              style={{ fontFamily: "'Inter', sans-serif" }}
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />
          </div>

          {/* Engagement Section */}
          <div className="p-8 md:p-12 border-t border-zinc-800 bg-black">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <button
                onClick={() => setIsLiked(!isLiked)}
                className={`flex items-center gap-3 px-8 py-4 rounded-xl font-semibold transition-all shadow-lg ${
                  isLiked
                    ? "bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-red-500/50 scale-105"
                    : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white border border-zinc-700"
                }`}
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <Heart className={`w-6 h-6 ${isLiked ? "fill-current animate-pulse" : ""}`} />
                <span>{isLiked ? "Liked!" : "Like this post"}</span>
              </button>
              
              <div className="flex gap-4">
                <button 
                  className="group p-4 rounded-xl bg-zinc-800 text-zinc-400 hover:bg-[#4795fe] hover:text-white transition-all border border-zinc-700 hover:border-[#4795fe] hover:shadow-lg hover:shadow-[#4795fe]/50"
                  title="Share"
                >
                  <Share2 className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </button>
                <button
                  onClick={() => setIsBookmarked(!isBookmarked)}
                  className={`group p-4 rounded-xl transition-all border ${
                    isBookmarked
                      ? "bg-[#4795fe] text-white border-[#4795fe] shadow-lg shadow-[#4795fe]/50"
                      : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white border-zinc-700"
                  }`}
                  title="Bookmark"
                >
                  <Bookmark className={`w-6 h-6 ${isBookmarked ? "fill-current" : ""} group-hover:scale-110 transition-transform`} />
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* Navigation */}
        <div className="mt-16 text-center">
          <Link
            to="/blog"
            className="group inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-[#4795fe] to-[#3a7dd9] text-white rounded-2xl font-bold shadow-2xl shadow-[#4795fe]/50 hover:shadow-[#4795fe]/70 hover:scale-105 transition-all duration-300 border border-[#4795fe]/50"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            <ArrowLeft className="w-6 h-6 group-hover:-translate-x-2 transition-transform" />
            <span className="text-lg tracking-wide">EXPLORE MORE ARTICLES</span>
          </Link>
        </div>

        {/* Tech Footer Line */}
        <div className="mt-12 pt-8 border-t border-zinc-800">
          <div className="flex items-center justify-center gap-2 text-zinc-600">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-zinc-700"></div>
            <span className="text-sm font-mono">POWERED BY INNOVATION</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-zinc-700"></div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BlogDetail;