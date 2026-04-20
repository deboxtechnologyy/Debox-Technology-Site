import React from "react";
import { Link } from "react-router-dom";


const Footer = () => {
  const footerSections = [
    {
      title: "WEBSITE SERVICES",
      links: [
        { name: "Website Development", path: "/services/website-development" },
        { name: "Website Maintenance", path: "/services/website-maintenance" },
        { name: "Search Engine Optimization", path: "/services/search-engine-optimization" },
         { name: "Advertisment", path:"/services/advertisement"},
      
      ],
    },
    {
      title: "COMPANY",
      links: [
          { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Careers", path: "/career-page" },
        { name: "Our Team", path: "/our-team" },
        
      
      ],
    },
    {
      title: "RESOURCES",
      links: [
        { name: "Technology", path: "/technology" },
        { name: "Blog", path: "/blog" },
          { name: "Contact", path: "/contact" },
        
       
      ],
    },
    {
      title: "OTHER SERVICES",
      links: [
        { name: "Social Media Marketing", path: "/services/social-media-marketing" },
        { name: "Graphic Design", path: "/services/graphic-design" },
        { name: "Google Listing", path: "/services/google-listing" },
       
      ],
    },
  ];

  return (
    <footer className="relative bg-black text-white overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 xl:py-28">

        {/* Top Section */}
        <div className="mb-12 sm:mb-16 lg:mb-24">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-12">

            {/* Left Side */}
            <div className="w-full lg:w-1/2 -mt-15">
              <div className="mb-8">
                <img
                  src="/logo/footer-logo.png"
                  alt="Logo"
                  className="w-40 sm:w-48 lg:w-56 object-contain"
                />

                <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 leading-relaxed  max-w-xl -mt-6">
                  Building the future of digital innovation, one solution at a time.
                </p>
              </div>

              {/* Contact */}
              <div className="space-y-3 mb-8 text-gray-400">
                <p>info@deboxtechnology.com</p>
                <p>+91-97084 55757<br/>+91-12065 02774</p>
              </div>

              {/* CTA */}
            
            </div>

            {/* Right Side Links */}
            <div className="w-full lg:w-1/2 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-6">
              {footerSections.map((section, idx) => (
                <div key={idx} className="p-6 bg-zinc-800">
                  <h3 className="text-[#4795fe] text-sm font-bold mb-4 tracking-widest">
                    {section.title}
                  </h3>

                  <ul className="space-y-2">
                    {section.links.map((link, linkIdx) => (
                      <li key={linkIdx}>
                        <Link
                          to={link.path}
                          className="text-gray-400 hover:text-white transition-colors text-sm"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-8 border-t border-gray-800">

          {/* Social Links (External → keep <a>) */}
          <div className="flex gap-4">
            <a href="https://www.facebook.com/share/1HwsQpAfbm/" target="_blank" rel="noopener noreferrer">
             Facebook
            </a>
            <a href="https://www.instagram.com/debox_technology?igsh=N3g2eXZ6eWZxNDg%3D" target="_blank" rel="noopener noreferrer">
             Instagram
            </a>
            <a href="https://www.linkedin.com/company/debox-technology/" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="https://github.com/deboxtechnologyy" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
               <a href="https://www.youtube.com/@deboxtechnology" target="_blank" rel="noopener noreferrer">
              Youtube
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-gray-500 text-sm">
              © 2020 Debox Technology. ALL RIGHTS RESERVED.
            </p>

            <div className="flex gap-6 mt-2 justify-center">
              {/* <Link to="/policy/termcondition" className="text-xs text-gray-600 hover:text-[#4795fe]">
            Terms and Conditions
              </Link> */}
              {/* <Link to="/policy/returnPolicy" className="text-xs text-gray-600 hover:text-[#4795fe]">
               Refund & Return policy
              </Link> */}
              <Link to="/policy/privacyPolicy" className="text-xs text-gray-600 hover:text-[#4795fe]">
              Privacy policy 
              </Link>
            </div>
          </div>

          {/* Status */}
          <div className="flex items-center gap-2 px-4 py-2 border border-gray-800">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-xs text-gray-400">
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;