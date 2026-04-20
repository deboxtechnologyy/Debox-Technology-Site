// import React, { useState, useEffect, useRef } from 'react';
// import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
// import { Link } from 'react-router-dom';

// export default function PortfolioSection() {
//   const stripRef = useRef(null);
//   const [canScroll, setCanScroll] = useState({ left: false, right: true });

//   // drag state — plain object refs, no re-render needed
//   const dragging = useRef(false);
//   const dragStartX = useRef(0);
//   const dragScrollLeft = useRef(0);

// const projects = [
//   {
//     id: 1,
//     title: 'Krishna Plant',
//     subtitle: 'Industrial Manufacturing Solutions',
//     image: '/thumb-img/krishna-plants.png',
//   },
//   {
//     id: 2,
//     title: 'Shivika Enterprises',
//     subtitle: 'Business & Trading Company',
//     image: '/thumb-img/shivika.jpeg',
//   },
//   {
//     id: 3,
//     title: 'Noida Taxi',
//     subtitle: 'Reliable City Taxi Service',
//     image: '/thumb-img/noida-taxi.png',
//   },
//   {
//     id: 4,
//     title: 'Astro Palace',
//     subtitle: 'Spiritual & Astrology Services',
//     image: '/thumb-img/astro-palace.png',
//   },
// ];

//   const checkScroll = () => {
//     const el = stripRef.current;
//     if (!el) return;
//     setCanScroll({
//       left: el.scrollLeft > 5,
//       right: el.scrollLeft < el.scrollWidth - el.clientWidth - 5,
//     });
//   };

//   const scrollCards = (dir) => {
//     const el = stripRef.current;
//     if (!el) return;
//     el.scrollBy({ left: dir === 'left' ? -420 : 420, behavior: 'smooth' });
//   };

//   useEffect(() => {
//     const el = stripRef.current;
//     if (!el) return;

//     checkScroll();
//     el.addEventListener('scroll', checkScroll);
//     window.addEventListener('resize', checkScroll);

//     /* ── Mouse drag-to-scroll ─────────────────────────────────────── */
//     const onDown = (e) => {
//       if (e.button !== 0) return;
//       dragging.current = true;
//       dragStartX.current = e.clientX;
//       dragScrollLeft.current = el.scrollLeft;
//       el.style.scrollSnapType = 'none';
//       el.style.cursor = 'grabbing';
//       document.body.style.userSelect = 'none';
//     };

//     const onMove = (e) => {
//       if (!dragging.current) return;
//       const delta = e.clientX - dragStartX.current;
//       el.scrollLeft = dragScrollLeft.current - delta;
//     };

//     const onUp = () => {
//       if (!dragging.current) return;
//       dragging.current = false;
//       el.style.scrollSnapType = 'x mandatory';
//       el.style.cursor = 'grab';
//       document.body.style.userSelect = '';
//     };

//     el.addEventListener('mousedown', onDown);
//     window.addEventListener('mousemove', onMove);
//     window.addEventListener('mouseup', onUp);

//     return () => {
//       el.removeEventListener('scroll', checkScroll);
//       window.removeEventListener('resize', checkScroll);
//       el.removeEventListener('mousedown', onDown);
//       window.removeEventListener('mousemove', onMove);
//       window.removeEventListener('mouseup', onUp);
//     };
//   }, []);

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Inter:wght@400;500;600&display=swap');

//         .pf-section {
//           background: #050508;
//           /* ✅ FIX: min-height: 100vh hata diya — mobile pe extra blank space create karta tha */
//           font-family: 'Orbitron', sans-serif;
//           padding: 40px clamp(16px, 5vw, 56px) 32px;
//         }

//         .pf-inner {
//           max-width: 1280px;
//           margin: 0 auto;
//         }

//         /* ── Layout: stack on mobile, side-by-side on desktop ── */
//         .pf-grid {
//           display: grid;
//           grid-template-columns: 1fr;
//           gap: 40px;
//           align-items: center;
//         }
//         @media (min-width: 900px) {
//           .pf-grid { grid-template-columns: 240px 1fr; gap: 56px; }
//         }
//         @media (min-width: 1100px) {
//           .pf-grid { grid-template-columns: 280px 1fr; }
//         }

//         /* ── Left text panel ── */
//         .pf-text {
//           display: flex;
//           flex-direction: column;
//           gap: 18px;
//         }

//         .pf-label {
//           color: #4795fe;
//           font-size: 10px;
//           letter-spacing: 0.28em;
//           text-transform: uppercase;
//         }

//         .pf-heading {
//           font-size: clamp(32px, 5.5vw, 60px);
//           font-weight: 900;
//           color: #fff;
//           line-height: 1.08;
//         }
//         .pf-heading span { color: #4795fe; }

//         .pf-body {
//           font-family: 'Inter', sans-serif;
//           color: #9ca3af;
//           font-size: clamp(13px, 1.4vw, 15px);
//           line-height: 1.85;
//         }

//         .pf-btn {
//           display: inline-flex;
//           align-items: center;
//           gap: 10px;
//           padding: 13px 26px;
//           background: #4795fe;
//           color: #fff;
//           font-family: 'Orbitron', sans-serif;
//           font-size: 12px;
//           font-weight: 700;
//           border: none;
//           border-radius: 999px;
//           cursor: pointer;
//           width: fit-content;
//           transition: transform 0.2s, box-shadow 0.2s;
//         }
//         .pf-btn:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 8px 28px rgba(71,149,254,0.45);
//         }

//         /* ── Right cards panel ── */
//         .pf-cards-side {
//           display: flex;
//           flex-direction: column;
//           gap: 14px;
//           overflow: hidden;
//         }

//         .pf-nav {
//           display: flex;
//           justify-content: flex-end;
//           gap: 8px;
//           padding-right: 2px;
//         }

//         .pf-nav-btn {
//           width: 38px; height: 38px;
//           border-radius: 50%;
//           border: 1.5px solid rgba(71,149,254,0.35);
//           background: transparent;
//           color: #4795fe;
//           display: flex; align-items: center; justify-content: center;
//           cursor: pointer;
//           transition: all 0.2s;
//           flex-shrink: 0;
//         }
//         .pf-nav-btn:hover:not(:disabled) {
//           background: #4795fe;
//           color: #fff;
//           border-color: #4795fe;
//         }
//         .pf-nav-btn:disabled { opacity: 0.22; cursor: default; }

//         /* ── The scrollable strip ── */
//         .pf-strip {
//           display: flex;
//           gap: 18px;
//           overflow-x: auto;
//           overflow-y: visible;
//           padding: 4px 2px 14px;
//           scroll-snap-type: x mandatory;
//           -webkit-overflow-scrolling: touch;
//           cursor: grab;
//           scrollbar-width: thin;
//           scrollbar-color: rgba(71,149,254,0.6) rgba(255,255,255,0.05);
//         }
//         .pf-strip::-webkit-scrollbar { height: 4px; }
//         .pf-strip::-webkit-scrollbar-track { background: rgba(255,255,255,0.04); border-radius: 4px; }
//         .pf-strip::-webkit-scrollbar-thumb { background: rgba(71,149,254,0.55); border-radius: 4px; }

//         /* ── Cards ── */
//         .pf-card {
//           flex-shrink: 0;
//           scroll-snap-align: start;
//           border-radius: 18px;
//           overflow: hidden;
//           position: relative;
//           box-shadow: 0 18px 50px rgba(0,0,0,0.65);
//           user-select: none;
//           width: clamp(220px, 70vw, 360px);
//           height: clamp(300px, 45vw, 440px);
//         }
//         @media (min-width: 480px) {
//           .pf-card { width: clamp(260px, 50vw, 360px); }
//         }
//         @media (min-width: 900px) {
//           .pf-card {
//             width: clamp(260px, 28vw, 360px);
//             height: clamp(320px, 36vw, 440px);
//           }
//         }

//         .pf-card img {
//           position: absolute; inset: 0;
//           width: 100%; height: 100%;
//           object-fit: cover;
//           transition: transform 0.55s ease;
//           pointer-events: none;
//           -webkit-user-drag: none;
//         }
//         .pf-card:hover img { transform: scale(1.06); }

//         .pf-card-overlay {
//           position: absolute; inset: 0;
//           background: linear-gradient(
//             to top,
//             rgba(0,0,0,0.88) 0%,
//             rgba(0,0,0,0.08) 55%,
//             transparent 100%
//           );
//         }

//         .pf-card-content {
//           position: absolute; bottom: 0; left: 0; right: 0;
//           padding: clamp(18px, 3vw, 26px);
//           z-index: 2;
//         }

//         .pf-card-title {
//           font-family: 'Orbitron', sans-serif;
//           font-size: clamp(15px, 2vw, 22px);
//           font-weight: 700;
//           color: #fff;
//           margin-bottom: 5px;
//           line-height: 1.2;
//         }

//         .pf-card-sub {
//           font-family: 'Inter', sans-serif;
//           font-size: clamp(11px, 1.1vw, 13px);
//           color: rgba(255,255,255,0.7);
//         }

//         .pf-card-border {
//           position: absolute; inset: 0;
//           border-radius: 18px;
//           border: 1.5px solid transparent;
//           transition: border-color 0.3s;
//           pointer-events: none;
//           z-index: 3;
//         }
//         .pf-card:hover .pf-card-border {
//           border-color: rgba(71,149,254,0.45);
//         }

//         .pf-hint {
//           font-family: 'Inter', sans-serif;
//           font-size: 10px;
//           letter-spacing: 0.1em;
//           color: rgba(71,149,254,0.38);
//           text-align: right;
//           padding-right: 2px;
//           user-select: none;
//         }
//       `}</style>

//       <section className="pf-section">
//         <div className="pf-inner">
//           <div className="pf-grid">

//             {/* Left: text */}
//             <div className="pf-text">
//               <p className="pf-label">Portfolio</p>
//               <h2 className="pf-heading">Our <span>Work</span></h2>
//               <p className="pf-body">
//                 Explore how Debox Technology empowers businesses with innovative,
//                 data-driven digital solutions. From brand visibility to measurable
//                 growth, we help companies stay ahead in an ever-evolving digital world.
//               </p>
//               <Link to="/portfolio">
//               <button className="pf-btn">
//                 View All <ArrowRight size={15} />
//               </button>
//               </Link>
//             </div>

//             {/* Right: cards */}
//             <div className="pf-cards-side">
//               <div className="pf-nav">
//                 <button
//                   className="pf-nav-btn"
//                   onClick={() => scrollCards('left')}
//                   disabled={!canScroll.left}
//                   aria-label="Scroll left"
//                 >
//                   <ChevronLeft size={17} />
//                 </button>
//                 <button
//                   className="pf-nav-btn"
//                   onClick={() => scrollCards('right')}
//                   disabled={!canScroll.right}
//                   aria-label="Scroll right"
//                 >
//                   <ChevronRight size={17} />
//                 </button>
//               </div>

//               <div ref={stripRef} className="pf-strip">
//                 {projects.map((p) => (
//                   <div key={p.id} className="pf-card">
//                     <img src={p.image} alt={p.title} draggable="false" />
//                     <div className="pf-card-overlay" />
//                     <div className="pf-card-content">
//                       <h3 className="pf-card-title">{p.title}</h3>
//                       <p className="pf-card-sub">{p.subtitle}</p>
//                     </div>
//                     <div className="pf-card-border" />
//                   </div>
//                 ))}
//               </div>

//             </div>

//           </div>
//         </div>
//       </section>
//     </>
//   );
// }