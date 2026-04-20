import React, { useEffect } from 'react';

const RefundPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const refundPolicies = [
    {
      id: '01',
      title: 'Cancellation Window',
      content: 'Cancellations will only be considered if the request is made within 5 days of placing the order. However, cancellation requests may not be entertained if the orders have been communicated to such sellers/merchant(s) listed on the Platform and they have initiated the process of shipping them, or the product is out for delivery. In such an event, you may choose to reject the product at the doorstep.'
    },
    {
      id: '02',
      title: 'Perishable Items',
      content: 'Debox Technology does not accept cancellation requests for perishable items like flowers, eatables, etc. However, the refund/replacement can be made if the user establishes that the quality of the product delivered is not good.'
    },
    {
      id: '03',
      title: 'Damaged or Defective Items',
      content: 'In case of receipt of damaged or defective items, please report to our customer service team. The request would be entertained once the seller/merchant listed on the Platform, has checked and determined the same at its own end. This should be reported within 5 days of receipt of products.'
    },
    {
      id: '04',
      title: 'Product Not as Shown',
      content: 'In case you feel that the product received is not as shown on the site or as per your expectations, you must bring it to the notice of our customer service within 5 days of receiving the product. The customer service team after looking into your complaint will take an appropriate decision.'
    },
    {
      id: '05',
      title: 'Warranty Products',
      content: 'In case of complaints regarding the products that come with a warranty from the manufacturers, please refer the issue to them.'
    },
    {
      id: '06',
      title: 'Refund Processing Time',
      content: 'In case of any refunds approved by Debox Technology, it will take 7 days for the refund to be processed to you.'
    },
  ];

  const returnPoints = [
    'The purchased item should be unused and in the same condition as you received it.',
    'The item must have original packaging.',
    'If the item was purchased on sale, it may not be eligible for a return/exchange.',
    'Only items found defective or damaged are replaced by us based on an exchange request.',
    'Certain categories of products may be exempted from returns or refunds as identified at the time of purchase.',
    'Once your returned product is received and inspected, we will notify you via email.',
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
          position: relative;
          overflow: hidden;
          transition: all 0.4s ease;
        }
        .policy-card::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 3px;
          background: linear-gradient(to bottom, #4795fe, transparent);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .policy-card:hover::before { opacity: 1; }
        .policy-card:hover { background: rgba(71,149,254,0.04) !important; }

        .highlight-card {
          background: linear-gradient(135deg, rgba(71,149,254,0.08) 0%, transparent 100%);
          border: 1px solid rgba(71,149,254,0.25);
          transition: all 0.3s ease;
        }
        .highlight-card:hover {
          border-color: rgba(71,149,254,0.5);
          transform: translateY(-2px);
        }

        .section-pad { padding: 4rem 1rem; }
        @media (min-width: 640px) { .section-pad { padding: 5rem 2rem; } }
        @media (min-width: 1024px) { .section-pad { padding: 6rem 3rem; } }

        .heading-xl { font-size: clamp(2rem, 5vw, 4rem); line-height: 1.05; }
        .heading-lg { font-size: clamp(1.5rem, 3.5vw, 2.5rem); line-height: 1.1; }
      `}</style>

      {/* Hero */}
      <section className="relative section-pad hero-bg overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#4795fe]/5 to-black pointer-events-none"></div>
        <div className="max-w-5xl mx-auto relative z-10 animate-slide-up">
          <span className="text-[#4795fe] text-xs sm:text-sm font-bold tracking-[0.4em] uppercase body-font mb-4 block">
            Legal
          </span>
          <h1 className="heading-xl font-bold text-white mb-6 heading-font">
            Refund, Return &amp; Shipping
          </h1>
          <div className="w-24 sm:w-32 h-1 bg-gradient-to-r from-[#4795fe] to-transparent mb-6"></div>
          <p className="text-gray-400 text-base sm:text-lg body-font leading-relaxed max-w-3xl">
            This policy outlines how you can cancel or seek a refund for a product/service purchased through the <span className="text-white font-medium">Debox Technology</span> Platform.
          </p>

          {/* Quick Stats */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Cancellation Window', value: '7 Working Days' },
              { label: 'Report Defects Within', value: '5 Working Days' },
              { label: 'Refund Processing', value: '7 Working Days' },
              { label: 'Return Eligibility', value: '10 Working Days' },
            ].map((stat, i) => (
              <div key={i} className="highlight-card rounded-xl p-3 sm:p-4 text-center">
                <div className="text-[#4795fe] text-xl sm:text-2xl font-bold heading-font mb-1">{stat.value}</div>
                <div className="text-gray-500 text-xs body-font uppercase tracking-wider leading-tight">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Refund & Cancellation */}
      <section className="section-pad pt-0">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8 animate-slide-up">
            <h2 className="heading-lg font-bold text-white heading-font mb-3">
              Refund &amp; Cancellation Policy
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-[#4795fe] to-transparent"></div>
          </div>

          <div className="space-y-3 mb-16">
            {refundPolicies.map((item, index) => (
              <div
                key={item.id}
                className="policy-card bg-zinc-900 border border-zinc-800 rounded-2xl p-5 sm:p-7 animate-scale-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex items-start gap-4 sm:gap-6">
                  <span className="text-[#4795fe] text-xs font-bold heading-font tracking-widest mt-1 flex-shrink-0 w-8">
                    {item.id}
                  </span>
                  <div>
                    <h3 className="text-white font-bold text-base sm:text-lg heading-font mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 text-sm sm:text-base body-font leading-relaxed">
                      {item.content}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Return Policy */}
          <div className="mb-8 animate-slide-up">
            <h2 className="heading-lg font-bold text-white heading-font mb-3">
              Return Policy
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-[#4795fe] to-transparent mb-6"></div>
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 sm:p-8">
              <p className="text-gray-300 text-sm sm:text-base body-font leading-relaxed mb-6">
                We offer refund/exchange within the <span className="text-[#4795fe] font-bold">first 10 days</span> from the date of your purchase. If 10 days have passed since your purchase, you will not be offered a return, exchange or refund of any kind.
              </p>
              <h4 className="text-white font-bold text-sm sm:text-base heading-font mb-4 uppercase tracking-wider">
                Eligibility Requirements
              </h4>
              <div className="space-y-3">
                {returnPoints.map((point, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full border border-[#4795fe]/60 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-[#4795fe]"></div>
                    </div>
                    <p className="text-gray-400 text-sm sm:text-base body-font leading-relaxed">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Shipping Policy */}
          <div className="mb-8 animate-slide-up">
            <h2 className="heading-lg font-bold text-white heading-font mb-3">
              Shipping Policy
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-[#4795fe] to-transparent mb-6"></div>
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 sm:p-8 space-y-4">
              {[
                { label: 'Shipping Method', text: 'Orders are shipped through registered domestic courier companies and/or speed post only.' },
                { label: 'Dispatch Time', text: 'Orders are shipped within 1 day from the date of the order and/or payment or as per the delivery date agreed at the time of order confirmation, subject to courier company/post office norms.' },
                { label: 'Liability', text: 'Platform Owner shall not be liable for any delay in delivery by the courier company/postal authority.' },
                { label: 'Delivery Address', text: 'Delivery of all orders will be made to the address provided by the buyer at the time of purchase. Delivery of our services will be confirmed on your email ID as specified at the time of registration.' },
                { label: 'Shipping Costs', text: 'If there are any shipping cost(s) levied by the seller or the Platform Owner (as the case be), the same is not refundable.' },
              ].map((item, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6 pb-4 border-b border-zinc-800 last:border-0 last:pb-0">
                  <span className="text-[#4795fe] text-xs font-bold uppercase tracking-wider body-font flex-shrink-0 sm:w-40 pt-0.5">
                    {item.label}
                  </span>
                  <p className="text-gray-400 text-sm sm:text-base body-font leading-relaxed flex-1">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="p-5 sm:p-7 border border-[#4795fe]/30 rounded-2xl bg-[#4795fe]/5">
            <p className="text-gray-300 text-sm sm:text-base body-font leading-relaxed">
              <span className="text-[#4795fe] font-bold">Need Help? </span>
              For any queries related to refund, return or shipping, please contact our customer service team through the contact information provided on this website. Working hours: <span className="text-white">Monday – Staurday (10:00 AM – 7:00 PM)</span>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RefundPolicy;