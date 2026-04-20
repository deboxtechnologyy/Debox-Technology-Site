import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Home, Info, Briefcase, Mail, BookKey, TableProperties, ChevronDown, Cpu,ChartNoAxesCombined } from 'lucide-react';

export default function GlassmorphismNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const navLineRef = useRef(null);
  const navLinksRef = useRef(null);

  const navItems = [
    { name: 'Home', icon: Home, to: '/' },
    {
      name: 'About',
      icon: Info,
      to: '/about',
    },
    {
      name: 'Services',
      icon: Briefcase,
      to: '/',
      dropdown: [
        { name: 'Website Development', to: '/services/website-development' },
        { name: 'Website Maintenance', to: '/services/website-maintenance' },
        { name: 'Search Engine Optimization', to: '/services/search-engine-optimization' },
        { name: 'Social Media Marketing', to: '/services/social-media-marketing' },
        { name: 'Graphic Design', to: '/services/graphic-design' },
        { name: 'Listing Services', to: '/services/google-listing' },
        { name: 'Advertisment', to: '/services/advertisement' },
        {name:'Content Writing',to:'/services/content-writing'}
      ]
    },
    { name: 'Technology', icon: Cpu, to: '/technology' },
    { name: 'Blog', icon: BookKey, to: '/blog' },
    // { name: 'Portfolio', icon: TableProperties, to: '/portfolio' },
    { name: 'Contact Us', icon: Mail, to: '/contact' },
        { name: 'Career', icon: ChartNoAxesCombined, to: '/career-page' },

  ];

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
        setMobileDropdown(null);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close mobile menu on outside click
  useEffect(() => {
    if (!isOpen) return;
    const handleClick = (e) => {
      if (!e.target.closest('.navbar-container')) {
        setIsOpen(false);
        setMobileDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [isOpen]);

  const handleMouseEnter = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const parent = navLinksRef.current?.getBoundingClientRect();
    const navLine = navLineRef.current;
    if (navLine && parent) {
      navLine.style.left = `${rect.left - parent.left}px`;
      navLine.style.width = `${rect.width}px`;
      navLine.style.opacity = '1';
    }
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
    if (navLineRef.current) {
      navLineRef.current.style.opacity = '0';
    }
  };

  return (
    <>
      <style>{`
        .nav-links {
          display: flex;
          flex-wrap: nowrap;
          align-items: center;
          justify-content: center;
          gap: 0;
          position: relative;
          overflow: visible;
        }

        .nav-line {
          opacity: 0;
          transition: left 0.3s ease-in-out, opacity 0.2s ease, width 0.3s ease-in-out;
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 1px;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(0, 0, 0, 0.9) 20%,
            rgba(0, 0, 0, 1) 50%,
            rgba(0, 0, 0, 0.9) 80%,
            transparent
          );
          border-radius: 2px;
          pointer-events: none;
          will-change: left, opacity, width;
        }

        .dropdown-menu {
          opacity: 0;
          visibility: hidden;
          transform: translateY(-10px);
          transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          backdrop-filter: blur(40px) saturate(180%);
          -webkit-backdrop-filter: blur(40px) saturate(180%);
        }

        .dropdown-menu.active {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .dropdown-chevron {
          transition: transform 0.3s ease;
        }

        .dropdown-chevron.rotated {
          transform: rotate(180deg);
        }

        .mobile-menu {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .mobile-menu.open {
          max-height: calc(100vh - 100px);
          overflow-y: auto;
        }

        .mobile-dropdown-items {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease;
        }

        .mobile-dropdown-items.open {
          max-height: 500px;
        }

        /* Scrollbar for mobile menu */
        .mobile-menu::-webkit-scrollbar {
          width: 3px;
        }
        .mobile-menu::-webkit-scrollbar-track {
          background: rgba(255,255,255,0.05);
        }
        .mobile-menu::-webkit-scrollbar-thumb {
          background: rgba(0,0,0,0.2);
          border-radius: 10px;
        }

        /* Nav item sizing at various breakpoints */
        @media (min-width: 1024px) and (max-width: 1179px) {
          .nav-item-link {
            padding: 0.8rem 0.8rem !important;
            gap: 0.5rem !important;
          }
          .nav-link-text { font-size: 0.72rem !important; }
          .nav-link-icon { width: 14px !important; height: 14px !important; }
          .dropdown-menu { width: 11rem !important; }
        }

        @media (min-width: 1180px) and (max-width: 1350px) {
          .nav-item-link {
            padding: 0.5rem 0.65rem !important;
            gap: 0.75rem !important;
          }
          .nav-link-text { font-size: 0.8rem !important; }
          .nav-link-icon { width: 15px !important; height: 15px !important; }
          .dropdown-menu { width: 12rem !important; }
        }

        @media (min-width: 1351px) {
          .nav-item-link {
            padding: 0.655rem 0.895rem !important;
            gap: 0.9rem !important;
          }
          .nav-link-text { font-size: 0.9rem !important; }
        }

        @media (min-width: 1536px) {
          .nav-item-link {
            padding: 0.625rem 1rem !important;
          }
          .nav-link-text { font-size: 0.9375rem !important; }
        }
      `}</style>

      <nav className="fixed top-0 left-0 w-full px-3 py-3 sm:px-4 sm:py-3 lg:py-4 z-[9999]">
        <div className="max-w-7xl mx-auto">
          <div className="navbar-container backdrop-blur-xl bg-white/90 border border-white/20 rounded-2xl lg:rounded-full px-3 py-2 sm:px-4 md:px-5 lg:px-6 shadow-2xl">
            
            {/* Top row: logo + desktop nav + hamburger */}
            <div className="flex items-center justify-between gap-4">
              
              {/* Logo */}
              <Link to="/" className="flex-shrink-0">
                <img
                  src="/logo/logo.svg"
                  alt="Company_Logo"
                  className="h-8 w-auto sm:h-9 lg:h-10 xl:h-11"
                />
              </Link>

              {/* Desktop Nav */}
              <div className="hidden lg:flex flex-1 items-center justify-center min-w-0 px-5 ">
                <div className="nav-links w-full" ref={navLinksRef}>
                  {navItems.map((item) => (
                    <div
                      key={item.name}
                      className="relative nav-item flex-shrink-0"
                      onMouseEnter={(e) => {
                        if (item.dropdown) setActiveDropdown(item.name);
                        handleMouseEnter(e);
                      }}
                      onMouseLeave={handleMouseLeave}
                    >
                      <Link
                        to={item.to}
                        className="nav-item-link flex items-center justify-center gap-4 px-5 py-2.5 text-black rounded-xl transition-all duration-300 ease-in-out cursor-pointer whitespace-nowrap"
                      >
                        <item.icon className="nav-link-icon flex-shrink-0" size={16} />
                        <span className="nav-link-text font-medium">{item.name}</span>
                        {item.dropdown && (
                          <ChevronDown
                            size={14}
                            className={`dropdown-chevron flex-shrink-0 ${activeDropdown === item.name ? 'rotated' : ''}`}
                          />
                        )}
                      </Link>

                      {/* Desktop Dropdown */}
                      {item.dropdown && (
                        <div
                          className={`dropdown-menu ${activeDropdown === item.name ? 'active' : ''} absolute top-full left-1/2 -translate-x-1/2 mt-2 w-52 bg-white/15 border border-white/30 rounded-2xl shadow-2xl overflow-hidden z-50`}
                        >
                          {item.dropdown.map((dropItem, idx) => (
                            <Link
                              key={dropItem.name}
                              to={dropItem.to}
                              className={`block px-4 py-3 text-black font-medium hover:bg-white/65 bg-white/90 backdrop-blur-3xl transition-all duration-300 text-xs xl:text-sm ${
                                idx !== item.dropdown.length - 1 ? 'border-b border-white/10' : ''
                              }`}
                            >
                              {dropItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                  <div className="nav-line" ref={navLineRef}></div>
                </div>
              </div>

              {/* Hamburger — visible below lg */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden flex-shrink-0 text-black p-2 hover:bg-black/10 rounded-xl transition-all duration-300"
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>

            {/* Mobile Menu */}
            <div className={`mobile-menu lg:hidden ${isOpen ? 'open' : ''}`}>
              <div className="flex flex-col space-y-1 pt-3 pb-2 border-t border-black/10 mt-3">
                {navItems.map((item) => (
                  <div key={item.name}>
                    {/* Row: link + chevron */}
                    <div className="flex items-center rounded-xl hover:bg-black/5 transition-all duration-300">
                      <Link
                        to={item.to}
                        onClick={() => {
                          if (!item.dropdown) {
                            setIsOpen(false);
                            setMobileDropdown(null);
                          }
                        }}
                        className="flex items-center gap-3 flex-1 px-4 py-3 text-black"
                      >
                        <item.icon size={17} className="flex-shrink-0 opacity-80" />
                        <span className="font-medium text-sm sm:text-base">{item.name}</span>
                      </Link>

                      {item.dropdown && (
                        <button
                          onClick={() =>
                            setMobileDropdown(mobileDropdown === item.name ? null : item.name)
                          }
                          className="px-4 py-3 text-black"
                          aria-label={`Toggle ${item.name} submenu`}
                        >
                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-300 ${
                              mobileDropdown === item.name ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    {/* Mobile Dropdown */}
                    {item.dropdown && (
                      <div className={`mobile-dropdown-items ${mobileDropdown === item.name ? 'open' : ''}`}>
                        <div className="ml-5 sm:ml-7 mt-1 mb-2 space-y-0.5 bg-black/5 rounded-xl p-1.5 border border-black/5">
                          {item.dropdown.map((dropItem) => (
                            <Link
                              key={dropItem.name}
                              to={dropItem.to}
                              onClick={() => {
                                setIsOpen(false);
                                setMobileDropdown(null);
                              }}
                              className="flex items-center gap-2 px-3 sm:px-4 py-2.5 text-black/70 hover:text-black hover:bg-white/60 rounded-lg transition-all duration-200 text-xs sm:text-sm font-medium"
                            >
                              <span className="w-1 h-1 rounded-full bg-black/30 flex-shrink-0"></span>
                              {dropItem.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </nav>
    </>
  );
}