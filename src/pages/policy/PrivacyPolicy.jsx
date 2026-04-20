import React, { useEffect, useState } from 'react';

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [activeSection, setActiveSection] = useState(null);

  const sections = [
    {
      id: 'terms',
      title: 'Terms',
      icon: '📄',
      content: `By accessing this web site, you agree to be bound by its Terms and Conditions of Use, applicable laws and regulations, and their compliance. If you disagree with any of the stated terms and conditions, you are prohibited from using or accessing this site. The materials contained in this site are secured by relevant copyright and trademark laws.`
    },
    {
      id: 'use-licence',
      title: 'Use Licence',
      icon: '📋',
      content: `Permission is allowed to temporarily download one duplicate of the materials (data or programming) on Debox Technology site for individual and non-business use only. This is just a permit of licence and not an exchange of title, and under this permit you may not:

• Modify or copy the materials.
• Use the materials for any commercial use or for any public presentation.
• Attempt to decompile or rebuild any product or material contained on Debox Technology.
• Remove any copyright or other restrictive documentation from the materials.
• Transfer the materials to someone else or even "mirror" the materials on another server.

This permit might consequently be terminated if you disregard any of these confinements and may be ended by Debox Technology whenever deemed necessary. After permit termination or when your viewing permit is terminated, you must destroy any downloaded materials in your ownership whether in electronic or printed form.`
    },
    {
      id: 'disclaimer',
      title: 'Disclaimer',
      icon: '⚠️',
      content: `The materials on Debox Technology site are provided "as is". Debox Technology makes no guarantees, communicated or suggested, and thus renounces and nullifies every single other warranty, including without impediment, inferred guarantees or states of merchantability, fitness for a specific reason, or non-encroachment of licenced property or other infringement of rights.

Further, Debox Technology does not warrant or make any representations concerning the precision, likely results, or unwavering quality of the utilization of the materials on its Internet site or generally identifying with such materials or on any destinations connected to this website.`
    },
    {
      id: 'constraints',
      title: 'Constraints',
      icon: '🚫',
      content: `In no occasion should Debox Technology its suppliers be subject to any harms (counting, without constraint, harms for loss of information or benefit or because of business interruption) emerging out of the utilisation or powerlessness to utilise the materials on Debox Technology Internet webpage, regardless of the possibility that Debox Technology approved agent has been told orally or in writing of the likelihood of such harm.

Since a few purviews don't permit constraints on inferred guarantees or impediments of obligation for weighty or coincidental harms, these confinements may not make a difference to you.`
    },
    {
      id: 'amendments',
      title: 'Amendments and Errata',
      icon: '✏️',
      content: `The materials showing up on Debox Technology site could incorporate typographical or photographic mistakes. Debox Technology does not warrant that any of the materials on its site are exact, finished, or current.

Debox Technology may roll out improvements to the materials contained on its site whenever and without notification. Debox Technology does not, then again, make any dedication to updating the materials.`
    },
    {
      id: 'links',
      title: 'Links',
      icon: '🔗',
      content: `Debox Technology has not checked on the majority of the websites or links connected to its website and is not in charge of the substance of any such connected webpage. The incorporation of any connection does not imply support by Debox Technology for the site. Utilisation of any such connected site is at the user's own risk.`
    },
    {
      id: 'site-terms-modifications',
      title: 'Site Terms of Use Modifications',
      icon: '🔄',
      content: `Debox Technology may update these terms of utilisation for its website whenever it wishes without notification. By utilising this site, you consent to be bound by the then-current form of these Terms and Conditions of Use.`
    },
    {
      id: 'governing-law',
      title: 'Governing Law',
      icon: '⚖️',
      content: `Any case identifying with Debox Technology site should be administered by the laws of the country of India. Debox Technology State without respect to its contention of law provisions.

General Terms and Conditions applicable to Use of a Web Site.`
    },
    {
      id: 'privacy-policy',
      title: 'Privacy Policy',
      icon: '🔐',
      content: `Your privacy is critical to us. We have built up this policy with the end goal that you should see how we gather, utilise, impart, reveal, and make utilisation of individual data. The following outlines our privacy policy:

• Before or at the time of collecting personal information, we will identify the purposes for which the information is being collected.
• We will gather and utilise individual data solely with the aim of satisfying those reasons indicated by us and for other good purposes, unless we get the assent of the individual concerned or as required by law.
• We will just hold individual data the length of essential for the satisfaction of those reasons.
• We will gather individual data by legal and reasonable means and, where fitting, with the information or assent of the individual concerned.
• Personal information ought to be important to the reasons for which it is to be utilized, and, to the degree essential for those reasons, ought to be exact, finished, and updated.
• We will protect individual data by security shields against misfortune or burglary, and also unapproved access, divulgence, duplicating, use or alteration.
• We will promptly provide customers with access to our policies and procedures for the administration of individual data.

We are focused on leading our business as per these standards with a specific end goal to guarantee that the privacy of individual data is secure and maintained.`
    },
  ];

  return (
    <div className="bg-black min-h-screen">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;900&family=Rajdhani:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');

        @keyframes slide-up {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }

        .heading-font { font-family: 'Orbitron', 'Rajdhani', sans-serif; }
        .body-font { font-family: 'Inter', sans-serif; }
        .animate-slide-up { animation: slide-up 0.8s ease-out forwards; }
        .animate-scale-in { animation: scale-in 0.6s ease-out forwards; }

        .hero-bg {
          background: radial-gradient(ellipse at top, rgba(71,149,254,0.12) 0%, transparent 60%);
        }

        .policy-card {
          transition: all 0.3s ease;
          cursor: pointer;
        }
        .policy-card:hover {
          border-color: rgba(71,149,254,0.5) !important;
          transform: translateY(-2px);
        }
        .policy-card.active {
          border-color: #4795fe !important;
          background: rgba(71,149,254,0.05) !important;
        }

        .accordion-content {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.5s ease, opacity 0.3s ease;
          opacity: 0;
        }
        .accordion-content.open {
          max-height: 800px;
          opacity: 1;
        }

        .section-pad { padding: 4rem 1rem; }
        @media (min-width: 640px) { .section-pad { padding: 5rem 2rem; } }
        @media (min-width: 1024px) { .section-pad { padding: 6rem 3rem; } }

        .heading-xl {
          font-size: clamp(2rem, 5vw, 4rem);
          line-height: 1.05;
        }

        .nav-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: #4795fe;
          opacity: 0.3;
          transition: opacity 0.3s, transform 0.3s;
          flex-shrink: 0;
          margin-top: 6px;
        }
        .nav-dot.active { opacity: 1; transform: scale(1.4); }
      `}</style>

      {/* Hero */}
      <section className="relative section-pad hero-bg overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#4795fe]/5 to-black pointer-events-none"></div>
        <div className="max-w-5xl mx-auto relative z-10 animate-slide-up">
          <span className="text-[#4795fe] text-xs sm:text-sm font-bold tracking-[0.4em] uppercase body-font mb-4 block">
            Legal
          </span>
          <h1 className="heading-xl font-bold text-white mb-6 heading-font">
            Privacy Policy
          </h1>
          <div className="w-24 sm:w-32 h-1 bg-gradient-to-r from-[#4795fe] to-transparent mb-6"></div>
          <p className="text-gray-400 text-base sm:text-lg body-font leading-relaxed max-w-3xl">
            This Privacy Policy describes how <span className="text-white font-medium">Debox Technology</span> collects, uses, shares, and protects your personal data through our website{' '}
            <a href="https://deboxtechnology.com/" className="text-[#4795fe] hover:underline">https://deboxtechnology.com/</a>.
            Your personal data will primarily be stored and processed in India.
          </p>
          <div className="mt-6 inline-flex items-center gap-3 bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3">
            <div className="w-2 h-2 rounded-full bg-[#4795fe] animate-pulse"></div>
            <span className="text-gray-400 text-sm body-font">Click each section to expand details.</span>
          </div>
        </div>
      </section>

      {/* Accordion Sections */}
      <section className="section-pad pt-0">
        <div className="max-w-5xl mx-auto space-y-3">
          {sections.map((section, index) => (
            <div
              key={section.id}
              className={`policy-card bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden animate-scale-in ${activeSection === section.id ? 'active' : ''}`}
              style={{ animationDelay: `${index * 0.05}s` }}
              onClick={() => setActiveSection(activeSection === section.id ? null : section.id)}
            >
              <div className="flex items-center justify-between p-5 sm:p-7">
                <div className="flex items-center gap-4">
                  <span className="text-xl">{section.icon}</span>
                  <h3 className="text-white font-bold text-base sm:text-lg heading-font">
                    {section.title}
                  </h3>
                </div>
                <div className={`w-6 h-6 rounded-full border border-[#4795fe]/50 flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${activeSection === section.id ? 'rotate-45' : ''}`}>
                  <span className="text-[#4795fe] text-lg leading-none">+</span>
                </div>
              </div>
              <div className={`accordion-content ${activeSection === section.id ? 'open' : ''}`}>
                <div className="px-5 sm:px-7 pb-6 border-t border-zinc-800">
                  <div className="pt-4">
                    {section.content.split('\n\n').map((para, i) => (
                      <p key={i} className="text-gray-400 text-sm sm:text-base body-font leading-relaxed mb-3 last:mb-0">
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Grievance Officer */}
        <div className="max-w-5xl mx-auto mt-10">
          <div className="p-5 sm:p-8 border border-[#4795fe]/30 rounded-2xl bg-[#4795fe]/5">
            <h3 className="text-white font-bold text-lg sm:text-xl heading-font mb-4">
              Grievance Officer
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wider body-font mb-1">Company</p>
                <p className="text-gray-300 text-sm body-font">Debox Technology</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wider body-font mb-1">Address</p>
                <p className="text-gray-300 text-sm body-font">Office No. 1529, 15th Floor, Galaxy Diamond Plaza, Sector 4, Greater Noida, UP 201016</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wider body-font mb-1">Phone</p>
                <p className="text-gray-300 text-sm body-font">+91 9708455757<br/> +911206502774</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wider body-font mb-1">Working Hours</p>
                <p className="text-gray-300 text-sm body-font">Monday – Saturday (10:00 AM – 7:00 PM)</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;