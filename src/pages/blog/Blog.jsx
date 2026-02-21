import React, { useState, useEffect } from "react";
import { Search } from "lucide-react";

const BlogFrontend = () => {
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(false);

  const fetchCategories = async () => {
    try {
      const res = await fetch("https://deboxtechnology.com/api/categories.php");
      const data = await res.json();
      setCategories([{ id: "all", name: "All Categories" }, ...data.data]);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      let url = "https://deboxtechnology.com/api/posts.php";
      const params = [];
      if (selectedCategory !== "all") params.push(`category_id=${selectedCategory}`);
      if (searchQuery.trim()) params.push(`q=${encodeURIComponent(searchQuery.trim())}`);
      if (params.length > 0) url += `?${params.join("&")}`;
      const res = await fetch(url);
      const data = await res.json();
      setBlogs(data.data || []);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching blogs:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchBlogs();
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSearch = () => fetchBlogs();
  const handleKeyDown = (e) => { if (e.key === "Enter") handleSearch(); };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Rajdhani:wght@400;500;600;700&family=Exo+2:wght@300;400;600;700&family=Inter:wght@300;400;500;600&display=swap');

        // * { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --accent: #4795fe;
          --accent-glow: rgba(71,149,254,0.35);
          --accent-dim: rgba(71,149,254,0.12);
          --bg: #000000;
          --bg-card: #27272a;
          --bg-card2: #27272a;
          --border: rgba(71,149,254,0.25);
          --text: #ffffff;
          --muted: rgba(255,255,255,0.5);
          --font-title: 'Orbitron', 'Rajdhani', 'Exo 2', sans-serif;
          --font-body: 'Inter', sans-serif;
        }

        .blog-root {
          min-height: 100vh;
          background: var(--bg);
          color: var(--text);
          font-family: var(--font-body);
          padding: 0;
          overflow-x: hidden;
        }

        /* ── Hero Header ── */
        .blog-hero {
          position: relative;
          text-align: center;
          padding: 72px 24px 56px;
          overflow: hidden;
        }
        .blog-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 70% 50% at 50% -10%, rgba(71,149,254,0.18) 0%, transparent 70%),
            linear-gradient(180deg, #050a14 0%, #000 100%);
          z-index: 0;
        }
        .blog-hero-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(71,149,254,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(71,149,254,0.06) 1px, transparent 1px);
          background-size: 40px 40px;
          mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%);
          z-index: 0;
        }
        .blog-hero-content {
          position: relative;
          z-index: 1;
        }
        .blog-eyebrow {
          font-family: var(--font-title);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--accent);
          margin-bottom: 16px;
          display: inline-block;
        }
        .blog-title {
          font-family: var(--font-title);
          font-size: clamp(28px, 5vw, 52px);
          font-weight: 900;
          letter-spacing: -0.5px;
          line-height: 1.1;
          color: #ffffff;
          margin-bottom: 16px;
        }
        .blog-title span {
          color: var(--accent);
          text-shadow: 0 0 40px rgba(71,149,254,0.5);
        }
        .blog-subtitle {
          font-family: var(--font-body);
          font-size: 16px;
          font-weight: 300;
          color: var(--muted);
          max-width: 480px;
          margin: 0 auto;
          line-height: 1.7;
          letter-spacing: 0.2px;
        }

        /* ── Controls ── */
        .blog-controls {
          max-width: 900px;
          margin: 0 auto 52px;
          padding: 0 24px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        @media (min-width: 640px) {
          .blog-controls { flex-direction: row; align-items: center; }
        }

        .search-wrap {
          flex: 1;
          display: flex;
          align-items: center;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 8px;
          overflow: hidden;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .search-wrap:focus-within {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px var(--accent-dim), 0 0 20px var(--accent-glow);
        }
        .search-wrap input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: #fff;
          font-family: var(--font-body);
          font-size: 14px;
          padding: 13px 16px;
          letter-spacing: 0.2px;
        }
        .search-wrap input::placeholder { color: var(--muted); }
        .search-btn {
          background: var(--accent);
          border: none;
          color: #fff;
          padding: 13px 22px;
          cursor: pointer;
          font-family: var(--font-title);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: background 0.2s, box-shadow 0.2s;
        }
        .search-btn:hover {
          background: #5ea8ff;
          box-shadow: 0 0 20px rgba(71,149,254,0.5);
        }

        .cat-select {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 8px;
          color: #fff;
          font-family: var(--font-title);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 1px;
          padding: 13px 18px;
          outline: none;
          cursor: pointer;
          transition: border-color 0.2s;
          white-space: nowrap;
        }
        .cat-select:focus, .cat-select:hover {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px var(--accent-dim);
        }
        .cat-select option { background: #111; }

        /* ── Grid ── */
        .blog-grid {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 24px 80px;
          display: grid;
          grid-template-columns: 1fr;
          gap: 28px;
        }
        @media (min-width: 640px) { .blog-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1024px) { .blog-grid { grid-template-columns: repeat(3, 1fr); } }

        /* ── Card ── */
        .blog-card {
          background: var(--bg-card);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 12px;
          overflow: hidden;
          transition: transform 0.25s ease, border-color 0.25s, box-shadow 0.25s;
          position: relative;
        }
        .blog-card::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 12px;
          background: linear-gradient(135deg, rgba(71,149,254,0.06) 0%, transparent 60%);
          opacity: 0;
          transition: opacity 0.3s;
          pointer-events: none;
          z-index: 0;
        }
        .blog-card:hover {
          transform: translateY(-5px);
          border-color: var(--border);
          box-shadow: 0 12px 40px rgba(0,0,0,0.6), 0 0 30px rgba(71,149,254,0.12);
        }
        .blog-card:hover::before { opacity: 1; }

        .card-img-wrap {
          position: relative;
          overflow: hidden;
        }
        .card-img-wrap img {
          width: 100%;
          height: 210px;
          object-fit: cover;
          display: block;
          transition: transform 0.4s ease;
        }
        .blog-card:hover .card-img-wrap img { transform: scale(1.04); }
        .card-img-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.7) 100%);
        }

        .card-body {
          padding: 20px 20px 22px;
          position: relative;
          z-index: 1;
        }
        .card-meta {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 10px;
          font-family: var(--font-body);
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.5px;
        }
        .card-category {
          background: var(--accent-dim);
          color: var(--accent);
          border: 1px solid rgba(71,149,254,0.3);
          border-radius: 4px;
          padding: 2px 8px;
          font-family: var(--font-title);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.2px;
          text-transform: uppercase;
        }
        .card-dot { color: rgba(255,255,255,0.2); }
        .card-date { color: var(--muted); }

        .card-title {
          font-family: var(--font-title);
          font-size: 16px;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 10px;
          line-height: 1.4;
          letter-spacing: 0.3px;
        }
        .card-excerpt {
          font-family: var(--font-body);
          font-size: 13px;
          color: var(--muted);
          line-height: 1.7;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          font-weight: 300;
          letter-spacing: 0.2px;
        }
        .card-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-top: 16px;
          color: var(--accent);
          font-family: var(--font-title);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          text-decoration: none;
          transition: gap 0.2s, opacity 0.2s;
        }
        .card-link:hover { gap: 10px; opacity: 0.85; }
        .card-link-arrow {
          font-size: 14px;
          transition: transform 0.2s;
        }
        .card-link:hover .card-link-arrow { transform: translateX(3px); }

        /* ── States ── */
        .state-msg {
          grid-column: 1 / -1;
          text-align: center;
          padding: 60px 20px;
        }
        .state-msg-icon {
          font-size: 40px;
          margin-bottom: 16px;
          opacity: 0.4;
        }
        .state-msg-text {
          font-family: var(--font-title);
          font-size: 14px;
          letter-spacing: 2px;
          color: var(--muted);
          text-transform: uppercase;
        }

        /* Loading shimmer */
        .shimmer-card {
          background: var(--bg-card);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 12px;
          overflow: hidden;
        }
        .shimmer-img {
          width: 100%; height: 210px;
          background: linear-gradient(90deg, #27272a 25%, #323236 50%, #27272a 75%);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
        }
        .shimmer-body { padding: 20px; }
        .shimmer-line {
          height: 12px; border-radius: 6px; margin-bottom: 10px;
          background: linear-gradient(90deg, #27272a 25%, #323236 50%, #27272a 75%);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
        }
        .shimmer-line.short { width: 55%; }
        .shimmer-line.medium { width: 80%; }
        .shimmer-line.full { width: 100%; }
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        /* Divider */
        .accent-divider {
          width: 60px; height: 2px;
          background: linear-gradient(90deg, var(--accent), transparent);
          margin: 18px auto 0;
        }
      `}</style>

      <div className="blog-root">
    

        {/* Controls */}
        <div className="blog-controls">
          <div className="search-wrap">
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button className="search-btn" onClick={handleSearch}>
              <Search size={15} />
              Search
            </button>
          </div>
          <select
            className="cat-select"
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setTimeout(fetchBlogs, 100);
            }}
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        {/* Grid */}
        <div className="blog-grid">
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="shimmer-card">
                <div className="shimmer-img" />
                <div className="shimmer-body">
                  <div className="shimmer-line short" />
                  <div className="shimmer-line medium" />
                  <div className="shimmer-line full" />
                  <div className="shimmer-line full" />
                  <div className="shimmer-line short" style={{ marginTop: 16 }} />
                </div>
              </div>
            ))
          ) : blogs.length === 0 ? (
            <div className="state-msg">
              <div className="state-msg-icon">◈</div>
              <p className="state-msg-text">No articles found</p>
            </div>
          ) : (
            blogs.map((blog) => (
              <div key={blog.id} className="blog-card">
                <div className="card-img-wrap">
                  <img src={blog.image_path} alt={blog.title} />
                  <div className="card-img-overlay" />
                </div>
                <div className="card-body">
                  <div className="card-meta">
                    <span className="card-category">{blog.category_name}</span>
                    <span className="card-dot">•</span>
                    <span className="card-date">{blog.created_at}</span>
                  </div>
                  <h2 className="card-title">{blog.title}</h2>
                  <p className="card-excerpt">{blog.content}</p>
                  <a href={`/blog/${blog.id}`} className="card-link">
                    Read Article
                    <span className="card-link-arrow">→</span>
                  </a>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default BlogFrontend;