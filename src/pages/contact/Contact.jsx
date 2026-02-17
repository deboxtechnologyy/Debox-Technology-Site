import React, { useState,useEffect } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [openFaq, setOpenFaq] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "What are your business hours?",
      answer:
        "We operate Monday to Friday from 10:00 AM to 7:00 PM. Weekend support is available for urgent projects or scheduled consultations.",
    },
    {
      question: "What services do you offer?",
      answer:
        "We provide end-to-end digital solutions including web development, WordPress development, SEO optimization, digital marketing, website maintenance, and custom web solutions.",
    },
    {
      question: "Do you build custom websites?",
      answer:
        "Yes! We design and develop fully custom, responsive websites tailored to your business goals using modern technologies and best practices.",
    },
    {
      question: "Do you offer SEO and digital marketing services?",
      answer:
        "Absolutely. Our SEO and digital marketing services help improve your online visibility, drive organic traffic, and grow your business across search engines and social platforms.",
    },
    {
      question: "Do you provide ongoing support and maintenance?",
      answer:
        "Yes, we offer reliable website maintenance, updates, performance optimization, and technical support to keep your site secure and running smoothly.",
    },
  ];

  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="grid"
              width="50"
              height="50"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 50 0 L 0 0 0 50"
                fill="none"
                stroke="#4795fe"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        {/* Hero section with background image */}
        <div className="relative mb-8 sm:mb-12 lg:mb-16 rounded-xl sm:rounded-2xl overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=400&fit=crop"
              alt="Contact Banner"
              className="w-full h-full object-cover"
            />
            {/* Black Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60"></div>
          </div>

          {/* Content on top of image */}
          <div className="relative z-10 text-center py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-300 mb-4 sm:mb-6 "
              style={{
                fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif",
              }}
            >
              CONTACT US
            </h1>
            <p
              className="text-gray-300 max-w-3xl mx-auto leading-relaxed text-xs sm:text-sm px-2"
              style={{
                fontFamily: "'inter',sans-serif",
              }}
            >
              Have a question, idea, or project in mind? We'd love to hear from
              you. Reach out to us anytime and our team will get back to you
              with the right support, guidance, and solutions you need.
            </p>
          </div>
        </div>

        <div className="flex items-center mb-6 sm:mb-8">
          <div className="w-2 h-2 bg-[#4795fe] rounded-full mr-3"></div>
          <span className="text-gray-500 text-xs tracking-widest">
            Contact us
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
          <div className="flex items-center justify-center sm:justify-start">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight font-serif text-center sm:text-left">
              <span
                className="text-white"
                style={{
                  fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif",
                }}
              >
                GET IN
              </span>
              <br />
              <span className="text-[#4795fe]">TOUCH</span>
            </h2>
          </div>

          <div className="bg-zinc-800 p-5 sm:p-6 border border-zinc-900 hover:border-[#4795fe] transition-all duration-300 group rounded-xl">
            <div className="w-10 h-10 sm:w-12 sm:h-12 border border-[#4795fe] flex items-center justify-center mb-3 sm:mb-4  transition-all duration-300">
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 text-[#4795fe]  transition-all duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <h3 className="text-white text-sm sm:text-base font-medium mb-2 sm:mb-3 " style={{  
               fontFamily: 'inter, sans-serif',
             }}>
              Office Location
            </h3>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed mb-3">
              1529, 15Th Floor, GALAXY DIAMOND PLAZA, SECTOR 4<br />
              Greater Noida W Rd, MALL, Greater Noida, Noida, Uttar Pradesh
              201016
            </p>
          </div>

          <div className="bg-zinc-800 p-5 sm:p-6 border border-zinc-900 hover:border-[#4795fe] transition-all duration-300 group rounded-xl">
            <div className="w-10 h-10 sm:w-12 sm:h-12 border border-[#4795fe] flex items-center justify-center mb-3 sm:mb-4 transition-all duration-300">
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 text-[#4795fe]  transition-all duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-white text-sm sm:text-base font-medium mb-2 sm:mb-3 font-serif">
              Working Hours
            </h3>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed mb-3">
              Mon - Sat: 10:00am - 7:00pm
              <br />
            </p>
          </div>

          <div className="bg-zinc-800 p-5 sm:p-6 border border-zinc-900 hover:border-[#4795fe] transition-all duration-300 group rounded-xl">
            <div className="w-10 h-10 sm:w-12 sm:h-12 border border-[#4795fe] flex items-center justify-center mb-3 sm:mb-4  transition-all duration-300">
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 text-[#4795fe]  transition-all duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            </div>
            <h3 className="text-white text-sm sm:text-base font-medium mb-2 sm:mb-3 font-serif">
              Communication
            </h3>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed mb-3 break-words">
              +91 97084 55757
              <br />
              info@deboxtechnology.com
            </p>
          </div>
        </div>

        <div className="mb-12 sm:mb-16 overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Left - Form */}
            <div className="bg-zinc-800 p-6 sm:p-8 lg:p-12">
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="What's your Name?"
                    className="w-full bg-zinc-900 text-gray-300 placeholder-gray-600 px-4 sm:px-5 py-3 sm:py-4 border border-[#3a3a3a] focus:border-[#4795fe] focus:outline-none transition-all text-sm sm:text-base"
                    required
                  />
                </div>

                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your email"
                    className="w-full bg-zinc-900 text-gray-300 placeholder-gray-600 px-4 sm:px-5 py-3 sm:py-4 border border-[#3a3a3a] focus:border-[#4795fe] focus:outline-none transition-all text-sm sm:text-base"
                    required
                  />
                </div>

                <div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Message"
                    rows={5}
                    className="w-full bg-zinc-900 text-gray-300 placeholder-gray-600 px-4 sm:px-5 py-3 sm:py-4 border border-[#3a3a3a] focus:border-[#4795fe] focus:outline-none transition-all resize-none text-sm sm:text-base"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto bg-[#4795fe] text-black font-semibold px-6 sm:px-8 py-3 sm:py-4 hover:bg-[#3d84e8] transition-all text-sm sm:text-base"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Right - Image with Bottom Text Overlay */}
            <div className="relative min-h-[400px] sm:min-h-[500px] lg:min-h-full">
              {/* Background Image */}
              <img
                src="https://i.pinimg.com/1200x/86/3f/8c/863f8ced40d457c944cd49c8c3367931.jpg"
                alt="Contact Background"
                className="w-full h-full object-cover absolute inset-0"
              />

              {/* Black Gradient Overlay - stronger at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/60 to-transparent"></div>

              {/* Text Content - positioned at bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 lg:p-12 z-10">
                <div className="mb-2 sm:mb-3">
                  <span className="text-gray-300 text-xs sm:text-sm">Have any query?</span>
                </div>
                <h2
                  style={{
                    fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif",
                  }}
                  className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-white tracking-wide sm:tracking-widest mb-3 sm:mb-4"
                >
                  CONTACT <span className="text-[#4795fe]" >US</span>
                </h2>

                <p className="text-gray-300 leading-relaxed text-xs sm:text-sm max-w-md">
                  Got a question or idea? We're just a message away. Reach out
                  anytime— we'd love to hear from you.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Map and FAQ Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Left Side */}
          <div>
            <div className="flex items-center mb-6 sm:mb-8">
              <div className="w-2 h-2 bg-[#4795fe] rounded-full mr-3"></div>
              <span className="text-gray-500 text-xs tracking-widest">
                Find us
              </span>
            </div>

            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 font-serif"
              style={{
                fontFamily: "'Orbitron', 'Exo 2', sans-serif",
              }}
            >
              OUR <span className="text-[#4795fe]">LOCATION</span>
            </h2>

            <div className="bg-zinc-800overflow-hidden border border-zinc-900 h-[400px] sm:h-[500px] lg:h-[600px] relative group">
              {/* Map */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.768419336326!2d77.42913277495583!3d28.60672338525323!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce50fd161c533%3A0x8279af2259758a25!2sDebox%20Technology!5e0!3m2!1sen!2sin!4v1769691634940!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className=""
              ></iframe>

              {/* Overlay Info Card */}
              <div className="absolute bottom-4 sm:bottom-8 left-4 sm:left-8 right-4 sm:right-8 bg-zinc-800 p-4 sm:p-6 border border-[#4795fe] backdrop-blur-sm">
                <h4 className="text-white text-base sm:text-lg font-medium mb-2">
                  Visit Our Office
                </h4>
                <p className="text-gray-400 text-xs sm:text-sm mb-3">
                  1529, 15Th Floor, GALAXY DIAMOND PLAZA, SECTOR 4<br />
                  Greater Noida W Rd, MALL, Greater Noida, Noida, Uttar Pradesh
                  201016
                </p>
                <a
                  href="https://www.google.com/maps/dir//Debox+Technology,+1529,+15Th+Floor,+GALAXY+DIAMOND+PLAZA,+SECTOR+4,+Greater+Noida+W+Rd,+MALL,+Greater+Noida,+Noida,+Uttar+Pradesh+201016/@28.6095946,77.4357733,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x390ce50fd161c533:0x8279af2259758a25!2m2!1d77.4317077!2d28.6067187?entry=ttu&g_ep=EgoyMDI2MDEyNi4wIKXMDSoASAFQAw%3D%3D"
                  className="text-[#4795fe] text-xs sm:text-sm flex items-center hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Directions
                  <svg
                    className="w-3 h-3 sm:w-4 sm:h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div>
            <div className="flex items-center mb-6 sm:mb-8">
              <div className="w-2 h-2 bg-[#4795fe] rounded-full mr-3"></div>
              <span className="text-gray-500 text-xs tracking-widest">FAQ</span>
            </div>

            <h2
              className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4"
              style={{
                fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif",
              }}
            >
              FREQUENTLY <span className="text-[#4795fe]">ASKED QUESTIONS</span> 
            </h2>
        
            
            

            <div className="space-y-4 sm:space-y-6 mt-9">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-zinc-800 border border-zinc-900 overflow-hidden transition-all duration-300 "
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between"
                  >
                    <h3 className="text-white font-medium pr-4 text-xs sm:text-sm">
                      {faq.question}
                    </h3>
                    <svg
                      className={`w-4 h-4 sm:w-5 sm:h-5 text-[#ffffff] flex-shrink-0 transition-transform duration-300 ${
                        openFaq === index ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openFaq === index ? "max-h-96" : "max-h-0"
                    }`}
                  >
                    <div className="px-4 sm:px-5 pb-4 sm:pb-5">
                      <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/* CTA */}
            <div className="mt-6 sm:mt-8 bg-zinc-800 p-4 sm:p-6 border border-zinc-900 text-center">
              <h3
                className="text-lg sm:text-xl font-light text-white mb-2"
                style={{
                  fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif",
                }}
              >
                Still Have Questions?
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm mb-4">
                Can't find the answer you're looking for? Please reach out to
                our friendly team.
              </p>

              <a
                href="#"
                className="inline-flex items-center bg-[#4795fe] text-black font-semibold px-5 sm:px-6 py-2.5 sm:py-3 hover:bg-[#3d84e8] transition-all text-xs sm:text-sm"
              >
                Contact Support
                <svg
                  className="w-3 h-3 sm:w-4 sm:h-4 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
      <style jsx>{`
        @import url("https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Rajdhani:wght@400;700&family=Exo+2:wght@400;700&display=swap");
      `}</style>
    </div>
  );
}