import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Home, Info, Briefcase, Mail, BookKey, TableProperties, ChevronDown, Cpu } from 'lucide-react';

export default function GlassmorphismNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);

  const navItems = [
    { name: 'Home', icon: Home, to: '/' },
    { 
      name: 'About', 
      icon: Info, 
      to: '/about',
      dropdown: [
        { name: 'Our Team', to: '/our-team' },
           { name: 'Career', to: '/career-page' },
      ]
    },
    { 
      name: 'Services', 
      icon: Briefcase,
      to:'/', 
    
      dropdown: [
        { name: 'Website Development', to: '/services/website-development' },
        { name: 'Website Maintenance', to: '/services/website-maintenance' },
        { name: 'Search Engine Optimization', to: '/services/search-engine-optimization' },
        { name: 'Social Media Marketing', to: '/services/social-media-marketing' },
        { name: 'Graphic Design', to: '/services/graphic-design' },
        { name: 'Listing Services', to: '/services/google-listing' },
        { name: 'Advertisment', to: '/services/advertisement' },
        // { name: 'IT Recuritment', to: '/services/it-recuritment' },
      ]
    },
    { name: 'Technology', icon: Cpu, to: '/technology' },
    { name: 'Blog', icon: BookKey, to: '/blog' },
    { name: 'Portfolio', icon: TableProperties, to: '/portfolio' },
    { name: 'Contact Us', icon: Mail, to: '/contact' },
  ];

  return (
    <>
      <style>{`
        .nav-links {
          display: grid;
          grid-template-columns: repeat(${navItems.length}, auto);
          justify-content: center;
          gap: 0.5rem;
          position: relative;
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
        
        ${navItems.map((_, idx) => `
          .nav-links > div:nth-of-type(${idx + 1}):hover ~ .nav-line {
            opacity: 1;
          }
        `).join('\n')}

        /* Responsive Adjustments */
        @media (min-width: 1281px) and (max-width: 1440px) {
          .nav-links {
            gap: 0.75rem;
          }
        }
        @media (min-width: 1025px) and (max-width: 1280px) {
          .nav-links {
            gap: 0.5rem;
          }
        }
        @media (max-width: 1024px) {
          .nav-link-text { font-size: 0.8125rem; }
          .nav-link-icon { width: 16px; height: 16px; }
          .nav-links { gap: 0.25rem; }
          .get-started-btn { padding: 0.5rem 1rem !important; font-size: 0.8125rem !important; }
          .dropdown-menu { width: 11rem; }
        }
        @media (min-width: 768px) and (max-width: 900px) {
          .nav-link-text { font-size: 0.75rem; }
          .nav-link-icon { width: 14px; height: 14px; }
          .get-started-btn { padding: 0.5rem 0.75rem !important; font-size: 0.75rem !important; }
          .nav-links { gap: 0.125rem; margin: 0 0.5rem; }
          .dropdown-menu { width: 10rem; }
          .dropdown-menu a { padding: 0.625rem 0.75rem !important; font-size: 0.6875rem !important; }
        }
        @media (max-width: 768px) {
          .mobile-menu { max-height: calc(100vh - 120px); overflow-y: auto; }
        }
        @media (max-width: 640px) { .nav-container { padding: 1rem; } }
      `}</style>

      <nav className="fixed top-0 left-0 w-full px-3 py-3 sm:px-4 sm:py-4 md:px-6 md:py-6 z-[9999]">
        <div className="max-w-7xl mx-auto">
          <div className="backdrop-blur-xl bg-white/90 border border-white/20 rounded-2xl sm:rounded-3xl md:rounded-full px-3 py-2 sm:px-4 md:px-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <Link to="/">
              <img 
                src="/logo/logo.svg" 
                alt="Company_Logo" 
                className='h-8 w-auto sm:h-9 md:h-10 lg:h-11 flex-shrink-0'
              />
              </Link>

              {/* Desktop Menu */}
              <div className="hidden md:block relative flex-1 mx-1 lg:mx-3">
                <div className="nav-links">
                  {navItems.map((item, idx) => (
                    <div
                      key={item.name}
                      className="relative nav-item"
                      data-index={idx}
                      onMouseEnter={(e) => {
                        if (item.dropdown) setActiveDropdown(item.name);
                        const rect = e.currentTarget.getBoundingClientRect();
                        const parent = e.currentTarget.parentElement.getBoundingClientRect();
                        const navLine = document.querySelector('.nav-line');
                        if (navLine) {
                          navLine.style.left = `${rect.left - parent.left}px`;
                          navLine.style.width = `${rect.width}px`;
                          navLine.style.opacity = '1';
                        }
                      }}
                      onMouseLeave={() => {
                        setActiveDropdown(null);
                        const navLine = document.querySelector('.nav-line');
                        if (navLine) {
                          navLine.style.opacity = '0';
                        }
                      }}
                    >
                      <Link
                        to={item.to}
                        className="flex items-center justify-center gap-1.5 px-3 lg:px-4 py-2.5 text-[#000000] rounded-xl transition-all duration-300 ease-in-out cursor-pointer"
                      >
                        <item.icon className="nav-link-icon" size={18} />
                        <span className="nav-link-text font-medium text-sm lg:text-base whitespace-nowrap">{item.name}</span>
                        {item.dropdown && (
                          <ChevronDown 
                            size={16} 
                            className={`dropdown-chevron ${activeDropdown === item.name ? 'rotated' : ''}`}
                          />
                        )}
                      </Link>
                      
                      {/* Dropdown Menu */}
                      {item.dropdown && (
                        <div className={`dropdown-menu ${activeDropdown === item.name ? 'active' : ''} absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 lg:w-56 bg-white/15 border border-white/30 rounded-2xl shadow-2xl overflow-hidden z-50`}>
                          {item.dropdown.map((dropItem, idx) => (
                            <Link
                              key={dropItem.name}
                              to={dropItem.to}
                              className={`block px-4 lg:px-5 py-3 lg:py-3.5 text-black font-medium hover:bg-white/65 bg-white/90 backdrop-blur-3xl transition-all duration-300 text-xs lg:text-sm ${idx !== item.dropdown.length - 1 ? 'border-b border-white/10' : ''}`}
                            >
                              {dropItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                  <div className="nav-line"></div>
                </div>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden text-white p-2 hover:bg-white/20 rounded-xl transition-all duration-300"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
              <div className="mobile-menu md:hidden mt-4 pt-4 border-t border-white/30">
                <div className="flex flex-col space-y-2">
                  {navItems.map((item) => (
                    <div key={item.name}>
                      <div className="flex items-center justify-between px-4 py-3 text-white hover:bg-white/20 rounded-xl transition-all duration-300 cursor-pointer">
                        <Link
                          to={item.to}
                          onClick={() => setIsOpen(false)}
                          className="flex items-center space-x-3 w-full"
                        >
                          <item.icon size={18} />
                          <span className="font-medium text-sm sm:text-base">{item.name}</span>
                        </Link>

                        {item.dropdown && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setMobileDropdown(mobileDropdown === item.name ? null : item.name);
                            }}
                            className="ml-auto"
                          >
                            <ChevronDown 
                              size={16} 
                              className={`transition-transform duration-300 ${mobileDropdown === item.name ? 'rotate-180' : ''}`} 
                            />
                          </button>
                        )}
                      </div>

                      {/* Mobile Dropdown */}
                      {item.dropdown && mobileDropdown === item.name && (
                        <div className="ml-4 sm:ml-6 mt-1 space-y-1 backdrop-blur-md bg-white/5 rounded-xl p-2 border border-white/10">
                          {item.dropdown.map((dropItem) => (
                            <Link
                              key={dropItem.name}
                              to={dropItem.to}
                              onClick={() => {
                                setIsOpen(false);
                                setMobileDropdown(null);
                              }}
                              className="block px-3 sm:px-4 py-2.5 text-white/80 hover:text-white hover:bg-white/15 rounded-lg transition-all duration-300 text-xs sm:text-sm"
                            >
                              {dropItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}