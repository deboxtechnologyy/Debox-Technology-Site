import React, { useEffect } from 'react';

const TermsAndConditions = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const terms = [
    {
      id: '01',
      title: 'Account & Registration',
      content: 'To access and use the Services, you agree to provide true, accurate and complete information to us during and after registration, and you shall be responsible for all acts done through the use of your registered account on the Platform.'
    },
    {
      id: '02',
      title: 'No Warranty',
      content: 'Neither we nor any third parties provide any warranty or guarantee as to the accuracy, timeliness, performance, completeness or suitability of the information and materials offered on this website or through the Services, for any specific purpose. You acknowledge that such information and materials may contain inaccuracies or errors and we expressly exclude liability for any such inaccuracies or errors to the fullest extent permitted by law.'
    },
    {
      id: '03',
      title: 'Use at Your Own Risk',
      content: 'Your use of our Services and the Platform is solely and entirely at your own risk and discretion for which we shall not be liable to you in any manner. You are required to independently assess and ensure that the Services meet your requirements.'
    },
    {
      id: '04',
      title: 'Intellectual Property',
      content: 'The contents of the Platform and the Services are proprietary to us and are licensed to us. You will not have any authority to claim any intellectual property rights, title, or interest in its contents. The contents includes and is not limited to the design, layout, look and graphics.'
    },
    {
      id: '05',
      title: 'Unauthorized Use',
      content: 'You acknowledge that unauthorized use of the Platform and/or the Services may lead to action against you as per these Terms of Use and/or applicable laws.'
    },
    {
      id: '06',
      title: 'Payment',
      content: 'You agree to pay us the charges associated with availing the Services.'
    },
    {
      id: '07',
      title: 'Lawful Use Only',
      content: 'You agree not to use the Platform and/or Services for any purpose that is unlawful, illegal or forbidden by these Terms, or Indian or local laws that might apply to you.'
    },
    {
      id: '08',
      title: 'Third-Party Links',
      content: 'You agree and acknowledge that website and the Services may contain links to other third party websites. On accessing these links, you will be governed by the terms of use, privacy policy and such other policies of such third party websites. These links are provided for your convenience to provide further information.'
    },
    {
      id: '09',
      title: 'Binding Contract',
      content: 'You understand that upon initiating a transaction for availing the Services you are entering into a legally binding and enforceable contract with the Platform Owner for the Services.'
    },
    {
      id: '10',
      title: 'Indemnification',
      content: 'You shall indemnify and hold harmless Platform Owner, its affiliates, group companies (as applicable) and their respective officers, directors, agents, and employees, from any claim or demand, or actions including reasonable attorney\'s fees, made by any third party or penalty imposed due to or arising out of Your breach of this Terms of Use, privacy Policy and other Policies, or Your violation of any law, rules or regulations or the rights (including infringement of intellectual property rights) of a third party.'
    },
    {
      id: '11',
      title: 'Force Majeure',
      content: 'Notwithstanding anything contained in these Terms of Use, the parties shall not be liable for any failure to perform an obligation under these Terms if performance is prevented or delayed by a force majeure event.'
    },
    {
      id: '12',
      title: 'Governing Law',
      content: 'These Terms and any dispute or claim relating to it, or its enforceability, shall be governed by and construed in accordance with the laws of India.'
    },
    {
      id: '13',
      title: 'Jurisdiction',
      content: 'All disputes arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts in India.'
    },
    {
      id: '14',
      title: 'Contact',
      content: 'All concerns or communications relating to these Terms must be communicated to us using the contact information provided on this website.'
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
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }

        .heading-font { font-family: 'Orbitron', 'Rajdhani', sans-serif; }
        .body-font { font-family: 'Inter', sans-serif; }
        .animate-slide-up { animation: slide-up 0.8s ease-out forwards; }
        .animate-fade-in { animation: fade-in 1s ease-out forwards; }

        .term-card {
          position: relative;
          overflow: hidden;
          transition: all 0.4s ease;
        }
        .term-card::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 3px;
          background: linear-gradient(to bottom, #4795fe, transparent);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .term-card:hover::before { opacity: 1; }
        .term-card:hover { background: rgba(71,149,254,0.05) !important; }

        .hero-bg {
          background: radial-gradient(ellipse at top, rgba(71,149,254,0.12) 0%, transparent 60%);
        }

        .section-pad {
          padding: 4rem 1rem;
        }
        @media (min-width: 640px) { .section-pad { padding: 5rem 2rem; } }
        @media (min-width: 1024px) { .section-pad { padding: 6rem 3rem; } }

        .heading-xl {
          font-size: clamp(2rem, 5vw, 4rem);
          line-height: 1.05;
        }
      `}</style>

      {/* Hero */}
      <section className="relative section-pad hero-bg overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#4795fe]/5 to-black pointer-events-none"></div>
        <div className="max-w-5xl mx-auto relative z-10 animate-slide-up">
          <span className="text-[#4795fe] text-xs sm:text-sm font-bold tracking-[0.4em] uppercase body-font mb-4 block">
            Legal
          </span>
          <h1 className="heading-xl font-bold text-white mb-6 heading-font">
            Terms &amp; Conditions
          </h1>
          <div className="w-24 sm:w-32 h-1 bg-gradient-to-r from-[#4795fe] to-transparent mb-6"></div>
          <p className="text-gray-400 text-base sm:text-lg body-font leading-relaxed max-w-3xl">
            This document is an electronic record in terms of Information Technology Act, 2000. The Platform is owned by <span className="text-white font-medium">Debox Technology</span>, registered at Office No. 1529, 15th Floor, Galaxy Diamond Plaza, Sector 4, Greater Noida, Uttar Pradesh 201016.
          </p>
          <div className="mt-6 inline-flex items-center gap-3 bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3">
            <div className="w-2 h-2 rounded-full bg-[#4795fe] animate-pulse"></div>
            <span className="text-gray-400 text-sm body-font">By using this Platform, you agree to all terms listed below.</span>
          </div>
        </div>
      </section>

      {/* Terms List */}
      <section className="section-pad pt-0">
        <div className="max-w-5xl mx-auto">
          <div className="space-y-3">
            {terms.map((term, index) => (
              <div
                key={term.id}
                className="term-card bg-zinc-900 border border-zinc-800 rounded-2xl p-5 sm:p-7"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex items-start gap-4 sm:gap-6">
                  <span className="text-[#4795fe] text-xs font-bold heading-font tracking-widest mt-1 flex-shrink-0 w-8">
                    {term.id}
                  </span>
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-base sm:text-lg heading-font mb-2">
                      {term.title}
                    </h3>
                    <p className="text-gray-400 text-sm sm:text-base body-font leading-relaxed">
                      {term.content}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Footer note */}
          <div className="mt-10 p-5 sm:p-7 border border-[#4795fe]/30 rounded-2xl bg-[#4795fe]/5">
            <p className="text-gray-300 text-sm sm:text-base body-font leading-relaxed">
              <span className="text-[#4795fe] font-bold">Note: </span>
              These Terms of Use can be modified at any time without assigning any reason. It is your responsibility to periodically review these Terms of Use to stay informed of updates. For the purpose of these Terms of Use, 'you', 'your' or 'user' shall mean any natural or legal person who has agreed to become a user/buyer on the Platform.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsAndConditions;