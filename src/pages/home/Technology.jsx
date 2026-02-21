import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/* ── FONT LOADER ── */
const FontLoader = () => {
  useEffect(() => {
    const id = 'debox-fonts-v2';
    if (document.getElementById(id)) return;
    const link = document.createElement('link');
    link.id = id; link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Orbitron:wght@700;800;900&family=Exo+2:wght@300;400;600&family=Inter:wght@300;400;500&family=DM+Mono:wght@300;400;500&display=swap';
    document.head.appendChild(link);
  }, []);
  return null;
};

/* ── KEYFRAMES ── */
const KeyframeInjector = () => {
  useEffect(() => {
    const id = 'debox-kf-v2';
    if (document.getElementById(id)) return;
    const s = document.createElement('style');
    s.id = id;
    s.textContent = `
      @keyframes db-fadeUp {
        from { opacity:0; transform:translateY(18px); }
        to   { opacity:1; transform:translateY(0); }
      }
      @keyframes db-cardIn {
        from { opacity:0; transform:translateY(22px) scale(0.97); }
        to   { opacity:1; transform:translateY(0)   scale(1); }
      }
      @keyframes db-pulse-ring {
        0%   { opacity:0.6; transform: scale(1); }
        100% { opacity:0;   transform: scale(1.5); }
      }
      @keyframes db-scanline {
        0%   { transform: translateY(-100%); }
        100% { transform: translateY(200%); }
      }
      @keyframes db-eyebrow-glow {
        0%, 100% { text-shadow: 0 0 8px rgba(71,149,254,0.4); }
        50%       { text-shadow: 0 0 20px rgba(71,149,254,0.9), 0 0 40px rgba(71,149,254,0.4); }
      }
      @keyframes db-border-travel {
        0%   { background-position: 0% 50%; }
        50%  { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }

      /* Responsive grid */
      .db-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: clamp(12px, 2vw, 20px);
        max-width: 1280px;
        margin: 0 auto;
        position: relative;
        z-index: 2;
      }
      @media (max-width: 1024px) {
        .db-grid { grid-template-columns: repeat(3, 1fr); }
      }
      @media (max-width: 560px) {
        .db-grid { grid-template-columns: 1fr; }
      }

      /* Responsive header subline width fix */
      .db-subline {
        width: 100% !important;
        max-width: 460px !important;
      }
    `;
    document.head.appendChild(s);
    return () => { const el = document.getElementById(id); if (el) el.remove(); };
  }, []);
  return null;
};

/* ══════════════════════════════════════════
   DOT MATRIX SHADER
══════════════════════════════════════════ */
const ShaderMesh = ({ source, uniforms, maxFps = 60 }) => {
  const { size } = useThree();
  const ref = useRef();
  let lastT = 0;
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    if (t - lastT < 1 / maxFps) return;
    lastT = t;
    ref.current.material.uniforms.u_time.value = t;
  });
  const getUniforms = () => {
    const p = {};
    for (const k in uniforms) {
      const u = uniforms[k];
      if      (u.type === 'uniform1f')  p[k] = { value: u.value };
      else if (u.type === 'uniform3fv') p[k] = { value: u.value.map(v => new THREE.Vector3().fromArray(v)) };
      else if (u.type === 'uniform1fv') p[k] = { value: u.value };
      else if (u.type === 'uniform2f')  p[k] = { value: new THREE.Vector2().fromArray(u.value) };
    }
    p.u_time       = { value: 0 };
    p.u_resolution = { value: new THREE.Vector2(size.width * 2, size.height * 2) };
    return p;
  };
  const material = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: `precision mediump float;uniform vec2 u_resolution;out vec2 fragCoord;void main(){gl_Position=vec4(position.xy,0.,1.);fragCoord=(position.xy+1.)*.5*u_resolution;fragCoord.y=u_resolution.y-fragCoord.y;}`,
    fragmentShader: source,
    uniforms: getUniforms(),
    glslVersion: THREE.GLSL3,
    blending: THREE.CustomBlending,
    blendSrc: THREE.SrcAlphaFactor,
    blendDst: THREE.OneFactor,
  }), [size.width, size.height, source]);
  return <mesh ref={ref}><planeGeometry args={[2, 2]} /><primitive object={material} attach="material" /></mesh>;
};

const DotMatrix = ({ colors = [[0,0,0]], dotSize = 2.5, totalSize = 5 }) => {
  const opacities = [0.1, 0.1, 0.15, 0.15, 0.2, 0.2, 0.25, 0.3, 0.35, 0.4];
  const uniforms = useMemo(() => {
    let ca = [colors[0],colors[0],colors[0],colors[0],colors[0],colors[0]];
    if (colors.length >= 2) ca = [colors[0],colors[0],colors[0],colors[1],colors[1],colors[1]];
    return {
      u_colors:     { value: ca.map(c => [c[0]/255, c[1]/255, c[2]/255]), type: 'uniform3fv' },
      u_opacities:  { value: opacities, type: 'uniform1fv' },
      u_total_size: { value: totalSize, type: 'uniform1f' },
      u_dot_size:   { value: dotSize,   type: 'uniform1f' },
    };
  }, [colors, dotSize, totalSize]);
  return (
    <Canvas style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
      <ShaderMesh
        source={`precision mediump float;in vec2 fragCoord;uniform float u_time;uniform float u_opacities[10];uniform vec3 u_colors[6];uniform float u_total_size;uniform float u_dot_size;uniform vec2 u_resolution;out vec4 fragColor;float PHI=1.61803398874989484820459;float random(vec2 xy){return fract(tan(distance(xy*PHI,xy)*.5)*xy.x);}void main(){vec2 st=fragCoord.xy;st.x-=abs(floor((mod(u_resolution.x,u_total_size)-u_dot_size)*.5));st.y-=abs(floor((mod(u_resolution.y,u_total_size)-u_dot_size)*.5));float opacity=step(2.,st.x)*step(0.,st.y);vec2 st2=vec2(int(st.x/u_total_size),int(st.y/u_total_size));float show_offset=random(st2);float rand=random(st2*floor((u_time/5.)+show_offset+5.)+1.);opacity*=u_opacities[int(rand*10.)];opacity*=2.-step(u_dot_size/u_total_size,fract(st.x/u_total_size));opacity*=1.-step(u_dot_size/u_total_size,fract(st.y/u_total_size));float anim=5.;float offset=distance(u_resolution/2./u_total_size,st2)*.01+(random(st2)*.15);opacity*=step(offset,u_time*anim);opacity*=clamp((1.-step(offset+.1,u_time*anim))*1.25,1.,1.25);vec3 color=u_colors[int(show_offset*6.)];fragColor=vec4(color,opacity);fragColor.rgb*=fragColor.a;}`}
        uniforms={uniforms}
        maxFps={80}
      />
    </Canvas>
  );
};

/* ══════════════════════════════════════════
   ACCENT PALETTE
══════════════════════════════════════════ */
const ACCENTS = [
  { hex: '#ffffff', rgb: [71, 149, 254] },
  { hex: '#ffffff', rgb: [71, 149, 254] },
  { hex: '#ffffff', rgb: [71, 149, 254] },
  { hex: '#ffffff', rgb: [71, 149, 254] },
  { hex: '#ffffff', rgb: [71, 149, 254] },
  { hex: '#ffffff', rgb: [71, 149, 254] },
];

/* ══════════════════════════════════════════
   UPDATED TECHNOLOGY DATA
══════════════════════════════════════════ */
const TECHNOLOGIES = [
  {
    title: 'React',
    description: 'Build blazing-fast, component-driven UIs with React — the industry standard for modern, scalable frontend applications.',
    features: ['Hooks & Context', 'React Query', 'Next.js', 'Component Library'],
  },
  {
    title: 'WordPress',
    description: 'Launch powerful content-driven websites rapidly with WordPress — fully customized themes, plugins, and performance tuning.',
    features: ['Custom Themes', 'WooCommerce', 'Gutenberg Blocks', 'REST API'],
  },
  {
    title: 'PHP',
    description: 'Craft robust server-side logic with PHP — from custom CMS integrations to high-performance backend APIs at scale.',
    features: ['Laravel', 'MVC Architecture', 'REST APIs', 'Database ORM'],
  },
  {
    title: 'Node.js',
    description: 'Deliver real-time, event-driven backends with Node.js — efficient, scalable, and perfect for modern microservices.',
    features: ['Async I/O', 'WebSockets', 'Microservices', 'npm Ecosystem'],
  },
  {
    title: 'Express.js',
    description: 'Rapidly prototype and ship production APIs with Express.js — lightweight, unopinionated, and infinitely extensible.',
    features: ['REST APIs', 'Middleware', 'JWT Auth', 'Route Guards'],
  },
  {
    title: 'Shopify',
    description: 'Build high-converting e-commerce experiences on Shopify — custom storefronts, app integrations, and revenue optimization.',
    features: ['Liquid Themes', 'Shopify Apps', 'Storefront API', 'Checkout Ext.'],
  },
];

/* ══════════════════════════════════════════
   CARD
══════════════════════════════════════════ */
const Card = ({ data, index, visible }) => {
  const [hover, setHover] = useState(false);
  const accent  = ACCENTS[index % ACCENTS.length];
  const [r, g, b] = accent.rgb;

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: 'relative',
        background: '#27272a',
        padding: 'clamp(28px, 4vw, 48px) clamp(20px, 3vw, 34px) clamp(56px, 8vw, 72px)',
        minHeight: 'clamp(280px, 30vw, 360px)',
        overflow: 'hidden',
        cursor: 'default',
        borderRadius: '18px',
        transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.35s ease',
        transform: hover ? 'translateY(-6px)' : 'translateY(0)',
        opacity: visible ? 1 : 0,
        animation: visible ? `db-cardIn 0.55s cubic-bezier(0.22,1,0.36,1) forwards` : 'none',
        animationDelay: `${index * 0.09}s`,
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        boxSizing: 'border-box',
      }}
    >
      {/* DOT MATRIX on hover */}
      {hover && (
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
          <DotMatrix
            colors={[accent.rgb, [Math.min(r+50,255), Math.min(g+50,255), Math.min(b+50,255)]]}
            dotSize={2.5} totalSize={5}
          />
          <div style={{
            position: 'absolute', inset: 0, zIndex: 1,
            background: `linear-gradient(160deg, rgba(17,17,32,0.88) 0%, rgba(17,17,32,0.55) 50%, rgba(17,17,32,0.92) 100%)`,
          }} />
        </div>
      )}

      {/* Scanline sweep */}
      {hover && (
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 4, overflow: 'hidden', borderRadius: '18px' }}>
          <div style={{
            position: 'absolute', left: 0, right: 0, height: '40%',
            background: `linear-gradient(180deg, transparent 0%, rgba(${r},${g},${b},0.04) 50%, transparent 100%)`,
            animation: 'db-scanline 2.4s linear infinite',
          }} />
        </div>
      )}

      {/* Inner glow */}
      {hover && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '120px',
          background: `radial-gradient(ellipse at 50% 0%, rgba(${r},${g},${b},0.12) 0%, transparent 70%)`,
          zIndex: 1, pointerEvents: 'none',
        }} />
      )}

      {/* CONTENT */}
      <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Index + dot */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 'clamp(16px, 3vw, 24px)' }}>
          <span style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 'clamp(1.1rem, 2vw, 1.5rem)',
            letterSpacing: '0.18em',
            color: hover ? `rgba(${r},${g},${b},1)` : `rgba(${r},${g},${b},0.55)`,
            paddingTop: '4px',
            transition: 'color 0.3s ease',
          }}>
            {String(index + 1).padStart(2, '0')}
          </span>
          <div style={{ position: 'relative', width: '10px', height: '10px', marginTop: '6px' }}>
            <div style={{
              position: 'absolute', inset: 0, borderRadius: '50%',
              background: `rgba(${r},${g},${b},${hover ? 1 : 0.35})`,
              transition: 'background 0.3s ease',
              boxShadow: hover ? `0 0 8px rgba(${r},${g},${b},0.8)` : 'none',
            }} />
            {hover && (
              <div style={{
                position: 'absolute', inset: '-4px', borderRadius: '50%',
                border: `1px solid rgba(${r},${g},${b},0.6)`,
                animation: 'db-pulse-ring 1.2s ease-out infinite',
              }} />
            )}
          </div>
        </div>

        {/* Title */}
        <h3 style={{
          fontFamily: "'Orbitron', 'Exo 2', sans-serif",
          fontWeight: 800,
          fontSize: 'clamp(0.8rem, 1.5vw, 1rem)',
          lineHeight: 1.35,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          color: hover ? '#ffffff' : '#d8d8f0',
          margin: '0 0 10px 0',
          transition: 'color 0.25s ease',
          textShadow: hover ? '0 0 30px rgba(255,255,255,0.15)' : 'none',
        }}>
          {data.title}
        </h3>

        {/* Accent bar */}
        <div style={{ marginBottom: '18px', height: '2px' }}>
          <div style={{
            height: '2px',
            width: hover ? '52px' : '22px',
            background: `linear-gradient(90deg, rgba(${r},${g},${b},1), transparent)`,
            borderRadius: '2px',
            transition: 'width 0.4s cubic-bezier(0.34,1.56,0.64,1)',
            filter: hover ? `drop-shadow(0 0 4px rgba(${r},${g},${b},0.8))` : 'none',
          }} />
        </div>

        {/* Description */}
        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 400,
          fontSize: 'clamp(0.8rem, 1.2vw, 0.875rem)',
          color: hover ? 'rgba(255,255,255,0.72)' : 'rgba(200,200,230,0.38)',
          lineHeight: 1.8,
          margin: '0 0 26px 0',
          flex: 1,
          transition: 'color 0.3s ease',
        }}>
          {data.description}
        </p>

     
      </div>

      {/* Arrow CTA */}
      <div style={{
        position: 'absolute', bottom: '24px', right: '24px',
        width: '34px', height: '34px', borderRadius: '50%',
        background: hover ? `rgba(${r},${g},${b},0.18)` : `rgba(${r},${g},${b},0.06)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: `rgba(${r},${g},${b},1)`,
        opacity: hover ? 1 : 0,
        transform: hover ? 'translate(0,0) scale(1)' : 'translate(5px,5px) scale(0.8)',
        transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
        zIndex: 3,
      }}>
        <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
          <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Ghost big number */}
      <div style={{
        position: 'absolute', bottom: '2px', left: '16px',
        fontFamily: "'Orbitron', sans-serif", fontWeight: 900,
        fontSize: 'clamp(4rem, 8vw, 6.5rem)', lineHeight: 1,
        color: `rgba(255,255,255,0.09)`,
        userSelect: 'none', pointerEvents: 'none',
        filter: hover ? `blur(0.5px) drop-shadow(0 0 20px rgba(${r},${g},${b},0.15))` : 'none',
        zIndex: 1, letterSpacing: '-0.04em',
        transition: 'filter 0.4s ease',
      }}>
        {String(index + 1).padStart(2, '0')}
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════
   MAIN EXPORT
══════════════════════════════════════════ */
export default function DeboxTechnologyCards() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVisible(true), 80); return () => clearTimeout(t); }, []);

  return (
    <>
      <FontLoader />
      <KeyframeInjector />

      <div style={{
        minHeight: '100vh',
        backgroundColor: '#000000',
        padding: 'clamp(40px, 8vw, 80px) clamp(16px, 5vw, 48px) clamp(48px, 10vw, 88px)',
        position: 'relative',
        overflow: 'hidden',
        boxSizing: 'border-box',
      }}>

     
        <div style={{
          position: 'absolute', bottom: '8%', right: '5%',
          width: 'clamp(240px, 50vw, 640px)', height: 'clamp(240px, 50vw, 640px)', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(167,139,250,0.04) 0%, rgba(167,139,250,0.015) 40%, transparent 65%)',
          pointerEvents: 'none',
        }} />

        {/* Noise overlay */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0, opacity: 0.018,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat', backgroundSize: '128px 128px',
        }} />

        {/* ── HEADER ── */}
        <div style={{
          textAlign: 'center',
          maxWidth: '700px',
          margin: '0 auto clamp(36px, 6vw, 56px) auto',
          position: 'relative', zIndex: 2,
          padding: '0 16px',
          boxSizing: 'border-box',
        }}>
          {/* Eyebrow */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '12px',
            fontFamily: "'DM Mono', monospace", fontSize: 'clamp(0.6rem, 1.2vw, 0.68rem)',
            letterSpacing: '0.24em', textTransform: 'uppercase',
            color: '#4795fe', marginBottom: '20px',
            opacity: 0, animation: 'db-fadeUp 0.6s 0.1s ease forwards',
          }}>
            <span style={{ width: '28px', height: '1px', background: 'linear-gradient(90deg, transparent, #4795fe)', opacity: 0.6 }} />
            <span style={{ animation: 'db-eyebrow-glow 3s ease-in-out infinite' }}>Our Stack</span>
            <span style={{ width: '28px', height: '1px', background: 'linear-gradient(90deg, #4795fe, transparent)', opacity: 0.6 }} />
          </div>

          {/* Headline */}
          <h2 style={{
            fontFamily: "'Orbitron', 'Exo 2', sans-serif",
            fontWeight: 900,
            fontSize: 'clamp(1.8rem, 5.5vw, 2.8rem)',
            lineHeight: 1.1,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            color: '#f0f0ff',
            margin: '0 0 20px 0',
            opacity: 0, animation: 'db-fadeUp 0.7s 0.2s ease forwards',
          }}>
            Technology We{' '}
            <span style={{
              background: 'linear-gradient(135deg, #4795fe 0%, #4795fe 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              backgroundSize: '200% 200%',
              animation: 'db-border-travel 5s ease infinite',
              filter: 'drop-shadow(0 0 20px rgba(71,149,254,0.3))',
            }}>
           Use
            </span>
          </h2>

          {/* Subline */}
          <p className="db-subline" style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontSize: 'clamp(0.85rem, 1.5vw, 0.97rem)',
            color: 'rgba(200,210,255,0.8)',
            margin: '0 auto',
            lineHeight: 1.75,
            opacity: 0, animation: 'db-fadeUp 0.7s 0.35s ease forwards',
          }}>
            Cutting-edge stack, battle-tested strategies — everything you need to build, grow, and scale your digital presence.
          </p>

          {/* Decorative rule */}
          <div style={{
            marginTop: '36px',
            display: 'flex', alignItems: 'center', gap: '16px', justifyContent: 'center',
            opacity: 0, animation: 'db-fadeUp 0.6s 0.45s ease forwards',
          }}>
            <div style={{ height: '1px', width: '80px', background: 'linear-gradient(90deg, transparent, rgba(71,149,254,0.3))' }} />
            <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(71,149,254,0.5)', boxShadow: '0 0 8px rgba(71,149,254,0.6)' }} />
            <div style={{ height: '1px', width: '80px', background: 'linear-gradient(90deg, rgba(71,149,254,0.3), transparent)' }} />
          </div>
        </div>

        {/* ── GRID ── */}
        <div className="db-grid">
          {TECHNOLOGIES.map((tech, i) => (
            <Card key={i} data={tech} index={i} visible={visible} />
          ))}
        </div>
      </div>
    </>
  );
}