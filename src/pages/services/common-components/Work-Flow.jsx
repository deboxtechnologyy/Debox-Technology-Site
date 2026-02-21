import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const WorkflowTimeline = ({
  steps,
  title,
  subtitle,
  primaryColor = '#4975fe',
  secondaryColor = '#fff',
  ctaText = 'Get Started',
  onCtaClick = () => {},
}) => {
  const [selectedStep, setSelectedStep] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isSmallMobile, setIsSmallMobile] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const timelineRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const check = () => {
      setIsMobile(window.innerWidth < 640);
      setIsSmallMobile(window.innerWidth < 380);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const handlePrev = useCallback(() => setSelectedStep(p => Math.max(p - 1, 0)), []);
  const handleNext = useCallback(() => setSelectedStep(p => Math.min(p + 1, steps.length - 1)), [steps.length]);
  const handleStepClick = (i) => setSelectedStep(i);

  const handleTouchStart = (e) => { setTouchStart(e.targetTouches[0].clientX); setTouchEnd(null); };
  const handleTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);
  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const d = touchStart - touchEnd;
    if (Math.abs(d) >= 50) d > 0 ? handleNext() : handlePrev();
  };

  const recalc = useCallback(() => {
    if (!wrapperRef.current || !timelineRef.current) return;
    const ww = wrapperRef.current.offsetWidth;
    const tw = timelineRef.current.scrollWidth;
    const els = timelineRef.current.querySelectorAll('.tl-step');
    const el = els[selectedStep];
    if (!el) return;
    if (tw <= ww) { setTranslateX((ww - tw) / 2); return; }
    const center = el.offsetLeft + el.offsetWidth / 2;
    const raw = ww / 2 - center;
    setTranslateX(Math.max(ww - tw, Math.min(0, raw)));
  }, [selectedStep]);

  useEffect(() => { recalc(); }, [recalc]);
  useEffect(() => {
    const ro = new ResizeObserver(recalc);
    if (wrapperRef.current) ro.observe(wrapperRef.current);
    return () => ro.disconnect();
  }, [recalc]);
  useEffect(() => {
    const h = (e) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [handlePrev, handleNext]);

  const fillPct = ((selectedStep + 1) / steps.length) * 100;
  const isFirst = selectedStep === 0;
  const isLast = selectedStep === steps.length - 1;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Rajdhani:wght@400;500;600;700&family=Inter:wght@300;400;500&family=JetBrains+Mono:wght@400;500&display=swap');

        .wt * { box-sizing: border-box; margin: 0; padding: 0; }

        .wt {
          background: #000;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: clamp(2.5rem, 6vw, 6rem) clamp(1.25rem, 4vw, 3rem);
          -webkit-font-smoothing: antialiased;
        }

        /* 7xl = 80rem (1280px) */
        .wt-inner {
          width: 100%;
          max-width: 80rem;
        }

        /* ── Header ── */
        .wt-header {
          margin-bottom: clamp(2.5rem, 5vw, 4.5rem);
        }

        .wt-eyebrow {
          font-family: 'JetBrains Mono', monospace;
          font-size: clamp(0.6rem, 1.2vw, 0.7rem);
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #4975fe;
          margin-bottom: clamp(0.875rem, 2vw, 1.5rem);
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .wt-eyebrow::before {
          content: '';
          display: inline-block;
          width: 28px;
          height: 1px;
          background: #4975fe;
          opacity: 0.9;
        }

        .wt-title {
          font-family: 'Orbitron', 'Rajdhani', sans-serif;
          font-weight: 700;
          color: #fff;
          line-height: 1.08;
          letter-spacing: -0.01em;
          font-size: clamp(1.9rem, 5.5vw, 4rem);
          margin-bottom: clamp(0.875rem, 2vw, 1.5rem);
        }
        .wt-title em {
          font-style: normal;
          color: #4975fe;
        }

        .wt-subtitle {
          font-family: 'Inter', sans-serif;
          font-size: clamp(0.875rem, 1.8vw, 1.0625rem);
          color: rgba(255,255,255,0.9);
          line-height: 1.75;
          font-weight: 300;
          max-width: 560px;
        }

        /* ── Card ── */
        .wt-card {
          background: #27272a;
         
          border-radius: 20px;
          padding: clamp(1.75rem, 4vw, 3rem);
        }

        /* ── Track row ── */
        .wt-track-row {
          display: flex;
          align-items: center;
          gap: clamp(8px, 1.5vw, 20px);
          margin-bottom: clamp(1.75rem, 4vw, 3rem);
        }

        .wt-btn {
          flex-shrink: 0;
          width: clamp(2rem, 4vw, 2.75rem);
          height: clamp(2rem, 4vw, 2.75rem);
          border-radius: 50%;
          border: 1px solid;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          background: transparent;
          transition: background 0.18s ease, border-color 0.18s ease, color 0.18s ease;
          -webkit-tap-highlight-color: transparent;
        }
        .wt-btn.on  { border-color: rgba(73,117,254,0.5); color: rgba(73,117,254,0.8); }
        .wt-btn.on:hover {
          border-color: #4975fe;
          color: #4975fe;
          background: rgba(73,117,254,0.08);
        }
        .wt-btn.off { border-color: rgba(255,255,255,0.6); color: rgba(255,255,255,0.6); cursor: not-allowed; }

        .wt-wrapper { flex: 1; overflow: hidden; }

        .wt-track {
          display: flex;
          align-items: flex-start;
          width: max-content;
          position: relative;
          transition: transform 0.48s cubic-bezier(0.4, 0, 0.2, 1);
          padding: 2px 0;
        }

        .wt-line {
          position: absolute;
          left: 0; right: 0;
          height: 1px;
          top: 50%;
          pointer-events: none;
          margin-top: clamp(10px, 2.5vw, 16px);
          transform: translateY(-50%);
        }
        .wt-line-bg   { background: rgba(255,255,255,0.07); z-index: 0; }
        .wt-line-fill {
          background: linear-gradient(90deg, #4975fe, rgba(73,117,254,0.9));
          z-index: 1;
          transition: width 0.48s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .tl-step {
          display: flex;
          flex-direction: column;
          align-items: center;
          cursor: pointer;
          flex-shrink: 0;
          position: relative;
          z-index: 2;
          -webkit-tap-highlight-color: transparent;
          gap: clamp(4px, 1vw, 8px);
        }

        .tl-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: clamp(7px, 1.2vw, 11px);
          letter-spacing: 0.06em;
          white-space: nowrap;
          transition: color 0.25s;
        }

        .tl-node {
          border-radius: 50%;
          border: 1px solid;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.32s cubic-bezier(0.34, 1.56, 0.64, 5);
          width: clamp(2.25rem, 5vw, 3.25rem);
          height: clamp(2.25rem, 5vw, 3.25rem);
        }

        /* ── Separator ── */
        .wt-sep {
          height: 1px;
          background: rgba(255,255,255,0.3);
          margin-bottom: clamp(1.75rem, 4vw, 2.75rem);
        }

        /* ── Content ── */
        .wt-content {
          position: relative;
          overflow: hidden;
          min-height: clamp(150px, 22vw, 240px);
          margin-bottom: clamp(1.75rem, 4vw, 2.75rem);
        }

        .wt-panel {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          pointer-events: none;
          transition: opacity 0.38s ease, transform 0.38s ease;
        }
        .wt-panel.visible { pointer-events: auto; }

        .wt-step-meta {
          font-family: 'JetBrains Mono', monospace;
          font-size: clamp(0.6rem, 1vw, 0.7rem);
          color: rgba(73,117,254,0.5);
          letter-spacing: 0.18em;
          text-transform: uppercase;
          margin-bottom: clamp(0.6rem, 1.5vw, 1rem);
        }

        .wt-step-title {
          font-family: 'Orbitron', 'Rajdhani', sans-serif;
          font-weight: 700;
          font-size: clamp(1.2rem, 3.5vw, 2.375rem);
          color: #ffffff;
          letter-spacing: -0.01em;
          line-height: 1.15;
          margin-bottom: clamp(0.6rem, 1.5vw, 1.125rem);
        }

        .wt-step-desc {
          font-family: 'Inter', sans-serif;
          font-size: clamp(0.85rem, 1.6vw, 1rem);
          color: rgba(255,255,255,0.9);
          line-height: 1.8;
          font-weight: 300;
          max-width: 580px;
        }

        /* ── Bottom ── */
        .wt-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .wt-dots { display: flex; align-items: center; gap: 6px; }
        .wt-dot {
          border: none;
          cursor: pointer;
          border-radius: 100px;
          height: 3px;
          background: rgba(255,255,255,0.5);
          transition: all 0.32s cubic-bezier(0.34, 1.56, 0.64, 1);
          -webkit-tap-highlight-color: transparent;
          padding: 0;
        }
        .wt-dot:hover { background: rgba(73,117,254,0.5); }
        .wt-dot.active { background: #4975fe; }

        .wt-kbd {
          display: flex;
          align-items: center;
          gap: 5px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.58rem;
          color: rgba(255,255,255,0.5);
          letter-spacing: 0.06em;
          user-select: none;
        }
        .wt-kbd kbd {
          background: rgba(255,255,255,0.4);
          border: 1px solid rgba(255,255,255,0.9);
          border-bottom-width: 2px;
          border-radius: 4px;
          padding: 2px 6px;
          font-family: inherit;
          font-size: inherit;
          color: rgba(255,255,255,0.5);
        }

        .wt-swipe {
          font-size: 9px;
          color: rgba(255,255,255,0.5);
          text-align: center;
          margin-top: 1rem;
          letter-spacing: 0.14em;
          font-family: 'JetBrains Mono', monospace;
        }

        @media (hover: none) {
          .tl-step:active .tl-node { transform: scale(0.88) !important; }
        }

        @supports (padding: max(0px)) {
          .wt {
            padding-left: max(1.25rem, env(safe-area-inset-left));
            padding-right: max(1.25rem, env(safe-area-inset-right));
            padding-bottom: max(2.5rem, env(safe-area-inset-bottom));
          }
        }

        @media (max-height: 500px) and (orientation: landscape) {
          .wt { padding-top: 1rem; padding-bottom: 1rem; }
          .wt-header { margin-bottom: 1rem; }
        }
      `}</style>

      <div className="wt">
        <div className="wt-inner">

          {/* Header */}
          <div className="wt-header">
            <div className="wt-eyebrow">Workflow</div>
            <h1 className="wt-title">
              {title.beforeHighlight}&nbsp;<em>{title.highlight}</em>
            </h1>
            <p className="wt-subtitle">{subtitle}</p>
          </div>

          {/* Card */}
          <div
            className="wt-card"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Track */}
            <div className="wt-track-row">
              <button
                onClick={handlePrev}
                disabled={isFirst}
                aria-label="Previous step"
                className={`wt-btn ${isFirst ? 'off' : 'on'}`}
              >
                <ChevronLeft size={isMobile ? 13 : 16} />
              </button>

              <div className="wt-wrapper" ref={wrapperRef}>
                <div
                  className="wt-track"
                  ref={timelineRef}
                  style={{
                    gap: isSmallMobile ? '1rem' : isMobile ? '1.25rem' : 'clamp(1.5rem, 5vw, 4rem)',
                    transform: `translateX(${translateX}px)`,
                  }}
                >
                  <div className="wt-line wt-line-bg" />
                  <div className="wt-line wt-line-fill" style={{ width: `${fillPct}%` }} />

                  {steps.map((step, i) => {
                    const Icon = step.icon;
                    const isActive = i === selectedStep;
                    const isPast = i < selectedStep;
                    return (
                      <div key={step.id} className="tl-step" onClick={() => handleStepClick(i)}>
                        <span
                          className="tl-label"
                          style={{
                            color: isActive ? 'rgba(73,117,254,0.8)' : 'rgba(255,255,255,0.18)',
                          }}
                        >
                          {step.date}
                        </span>
                        <div
                          className="tl-node py-4"
                          style={{
                            borderColor: isActive
                              ? '#4975fe'
                              : isPast
                              ? 'rgba(73,117,254,0.25)'
                              : 'rgba(255,255,255,0.08)',
                            background: isActive
                              ? '#4975fe'
                              : isPast
                              ? 'rgba(73,117,254,0.08)'
                              : 'transparent',
                            color: isActive
                              ? '#fff'
                              : isPast
                              ? 'rgba(73,117,254,0.6)'
                              : 'rgba(255,255,255,0.2)',
                            transform: isActive ? 'scale(1.12)' : 'scale(1)',
                            boxShadow: isActive
                              ? '0 0 0 4px rgba(73,117,254,0.15)'
                              : 'none',
                          }}
                        >
                          <Icon size={isMobile ? 13 : isSmallMobile ? 11 : 17} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                onClick={handleNext}
                disabled={isLast}
                aria-label="Next step"
                className={`wt-btn ${isLast ? 'off' : 'on'}`}
              >
                <ChevronRight size={isMobile ? 13 : 16} />
              </button>
            </div>

            <div className="wt-sep" />

            {/* Content */}
            <div className="wt-content">
              {steps.map((step, i) => (
                <div
                  key={step.id}
                  className={`wt-panel ${i === selectedStep ? 'visible' : ''}`}
                  style={{
                    opacity: i === selectedStep ? 1 : 0,
                    transform: i === selectedStep
                      ? 'translateY(0)'
                      : i < selectedStep
                      ? 'translateY(-10px)'
                      : 'translateY(10px)',
                  }}
                >
                  <div>
                    <div className="wt-step-meta">
                      {String(i + 1).padStart(2, '0')}&nbsp;/&nbsp;{String(steps.length).padStart(2, '0')}
                    </div>
                    <h2 className="wt-step-title">{step.title}</h2>
                    <p className="wt-step-desc">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom */}
            <div className="wt-bottom">
              <div className="wt-dots">
                {steps.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => handleStepClick(i)}
                    aria-label={`Step ${i + 1}`}
                    className={`wt-dot ${i === selectedStep ? 'active' : ''}`}
                    style={{
                      width: i === selectedStep
                        ? isSmallMobile ? '1.1rem' : 'clamp(1.4rem, 3.5vw, 2.25rem)'
                        : '4px',
                    }}
                  />
                ))}
              </div>

              {!isMobile && (
                <div className="wt-kbd">
                  <kbd>←</kbd><kbd>→</kbd>
                  <span>navigate</span>
                </div>
              )}
            </div>

            {isMobile && <p className="wt-swipe">← swipe →</p>}
          </div>

        </div>
      </div>
    </>
  );
};

export default WorkflowTimeline;