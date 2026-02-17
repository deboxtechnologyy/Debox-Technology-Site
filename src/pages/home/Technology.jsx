import React, { useState, useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

// Inline Styles
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Rajdhani:wght@300;400;500;600;700&family=Exo+2:wght@100;200;300;400;500;600;700;800;900&family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap');

  .debox-container {
    min-height: 100vh;
    background-color: #000000;
    padding: 80px 20px;
    position: relative;
    color: #ffffff;
  }

  .debox-container::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 50% 50%, rgba(71, 149, 254, 0.1) 0%, transparent 50%);
    pointer-events: none;
  }

  .debox-container::after {
    content: '';
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-size: 50px 50px;
    pointer-events: none;
    z-index: 0;
  }

  .header-section {
    text-align: center;
    margin-bottom: 80px;
    position: relative;
    z-index: 1;
  }

  .main-heading {
    font-family: 'Orbitron', 'Rajdhani', 'Exo 2', sans-serif;
    font-size: clamp(1rem, 6vw, 4rem);
    font-weight: 900;

    background-clip: text;
    margin-bottom: 20px;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    animation: glow 3s ease-in-out infinite alternate;
  }

 
  .sub-heading {
    font-family: 'Inter', sans-serif;
    font-size: clamp(1.5rem, 4vw, 2.5rem);
    font-weight: 600;
    color: #4795fe;
    margin-bottom: 20px;
    letter-spacing: 0.03em;
  }

  .intro-text {
    font-family: 'Inter', sans-serif;
    font-size: clamp(1rem, 2vw, 1.25rem);
    color: rgba(255, 255, 255, 0.7);
    max-width: 800px;
    margin: 0 auto;
    line-height: 1.8;
    font-weight: 300;
  }

  .cards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 30px;
    max-width: 1230px;
    margin: 0 auto;
    position: relative;
    z-index: 1;
  }

  .card-spotlight {
    position: relative;
    padding: 40px;
    border-radius: 20px;
    overflow: hidden;
    transition: all 0.3s ease;
    background: #27272a;
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(10px);

    box-shadow: 
      0 8px 32px 0 rgba(0, 0, 0, 0.37),
      inset 0 1px 0 0 rgba(255, 255, 255, 0.05);
    animation: fadeInUp 0.6s ease-out forwards;
    opacity: 0;
  }

  .card-spotlight::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(71, 149, 254, 0.5), transparent);
  }

  .card-spotlight:hover {
    transform: translateY(-8px);
  
   
  }



  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .spotlight-effect {
    position: absolute;
    inset: -1px;
    border-radius: 20px;
    opacity: 0;
    transition: opacity 0.3s ease;
    pointer-events: none;
    z-index: 0;
  }

  .card-content {
    position: relative;
    z-index: 1;
  }


  .card-spotlight:hover .icon-container {
    transform: scale(1.1);
    background: linear-gradient(135deg, #4795fe 0%, #4795fe 100%);
    box-shadow: 0 0 30px rgba(71, 149, 254, 0.4);
  }

  .card-title {
    font-family: 'Orbitron', 'Rajdhani', 'Exo 2', sans-serif;
    font-size: clamp(1.5rem, 3vw, 2rem);
    font-weight: 700;
    color: #ffffff;
    margin-bottom: 16px;
    letter-spacing: 0.02em;
    line-height: 1.3;
  }

  .card-description {
    font-family: 'Inter', sans-serif;
    font-size: 1rem;
    color: rgba(255, 255, 255, 0.8);
    line-height: 1.7;
    margin-bottom: 24px;
    font-weight: 400;
  }

  .features-list {
    list-style: none;
    display: grid;
    gap: 12px;
    padding: 0;
    margin: 0;
  }

  .features-list li {
    font-family: 'Inter', sans-serif;
    font-size: 0.95rem;
    color: rgba(255, 255, 255, 0.7);
    padding-left: 28px;
    position: relative;
    font-weight: 400;
    transition: all 0.2s ease;
  }

  .features-list li::before {
    content: '▹';
    position: absolute;
    left: 0;
    color: #4795fe;
    font-size: 1.5rem;
    line-height: 1;
  }

  .features-list li:hover {
    color: rgba(255, 255, 255, 0.95);
    padding-left: 32px;
  }

  .icon-svg {
    width: 3rem;
    height: 3rem;
  }

  @media (max-width: 1024px) {
    .debox-container {
      padding: 60px 20px;
    }
    .header-section {
      margin-bottom: 60px;
    }
  }

  @media (max-width: 768px) {
    .cards-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 640px) {
    .debox-container {
      padding: 40px 15px;
    }
    .header-section {
      margin-bottom: 40px;
    }
    .card-spotlight {
      padding: 30px 20px;
    }
    .icon-container {
      width: 64px;
      height: 64px;
    }
  }
`;

// Canvas Reveal Effect Components
const ShaderMaterial = ({ source, uniforms, maxFps = 60 }) => {
  const { size } = useThree();
  const ref = useRef();
  let lastFrameTime = 0;

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const timestamp = clock.getElapsedTime();
    if (timestamp - lastFrameTime < 1 / maxFps) {
      return;
    }
    lastFrameTime = timestamp;

    const material = ref.current.material;
    const timeLocation = material.uniforms.u_time;
    timeLocation.value = timestamp;
  });

  const getUniforms = () => {
    const preparedUniforms = {};

    for (const uniformName in uniforms) {
      const uniform = uniforms[uniformName];

      switch (uniform.type) {
        case 'uniform1f':
          preparedUniforms[uniformName] = { value: uniform.value };
          break;
        case 'uniform3f':
          preparedUniforms[uniformName] = {
            value: new THREE.Vector3().fromArray(uniform.value),
          };
          break;
        case 'uniform1fv':
          preparedUniforms[uniformName] = { value: uniform.value };
          break;
        case 'uniform3fv':
          preparedUniforms[uniformName] = {
            value: uniform.value.map((v) => new THREE.Vector3().fromArray(v)),
          };
          break;
        case 'uniform2f':
          preparedUniforms[uniformName] = {
            value: new THREE.Vector2().fromArray(uniform.value),
          };
          break;
        default:
          console.error(`Invalid uniform type for '${uniformName}'.`);
          break;
      }
    }

    preparedUniforms['u_time'] = { value: 0 };
    preparedUniforms['u_resolution'] = {
      value: new THREE.Vector2(size.width * 2, size.height * 2),
    };
    return preparedUniforms;
  };

  const material = useMemo(() => {
    const materialObject = new THREE.ShaderMaterial({
      vertexShader: `
        precision mediump float;
        in vec2 coordinates;
        uniform vec2 u_resolution;
        out vec2 fragCoord;
        void main(){
          float x = position.x;
          float y = position.y;
          gl_Position = vec4(x, y, 0.0, 1.0);
          fragCoord = (position.xy + vec2(1.0)) * 0.5 * u_resolution;
          fragCoord.y = u_resolution.y - fragCoord.y;
        }
      `,
      fragmentShader: source,
      uniforms: getUniforms(),
      glslVersion: THREE.GLSL3,
      blending: THREE.CustomBlending,
      blendSrc: THREE.SrcAlphaFactor,
      blendDst: THREE.OneFactor,
    });

    return materialObject;
  }, [size.width, size.height, source]);

  return (
    <mesh ref={ref}>
      <planeGeometry args={[2, 2]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
};

const Shader = ({ source, uniforms, maxFps = 60 }) => {
  return (
    <Canvas style={{ position: 'absolute', inset: 0, height: '100%', width: '100%' }}>
      <ShaderMaterial source={source} uniforms={uniforms} maxFps={maxFps} />
    </Canvas>
  );
};

const DotMatrix = ({
  colors = [[0, 0, 0]],
  opacities = [0.04, 0.04, 0.04, 0.04, 0.04, 0.08, 0.08, 0.08, 0.08, 0.14],
  totalSize = 4,
  dotSize = 2,
  shader = '',
  center = ['x', 'y'],
}) => {
  const uniforms = useMemo(() => {
    let colorsArray = [
      colors[0],
      colors[0],
      colors[0],
      colors[0],
      colors[0],
      colors[0],
    ];
    if (colors.length === 2) {
      colorsArray = [
        colors[0],
        colors[0],
        colors[0],
        colors[1],
        colors[1],
        colors[1],
      ];
    } else if (colors.length === 3) {
      colorsArray = [
        colors[0],
        colors[0],
        colors[1],
        colors[1],
        colors[2],
        colors[2],
      ];
    }

    return {
      u_colors: {
        value: colorsArray.map((color) => [
          color[0] / 255,
          color[1] / 255,
          color[2] / 255,
        ]),
        type: 'uniform3fv',
      },
      u_opacities: {
        value: opacities,
        type: 'uniform1fv',
      },
      u_total_size: {
        value: totalSize,
        type: 'uniform1f',
      },
      u_dot_size: {
        value: dotSize,
        type: 'uniform1f',
      },
    };
  }, [colors, opacities, totalSize, dotSize]);

  return (
    <Shader
      source={`
        precision mediump float;
        in vec2 fragCoord;

        uniform float u_time;
        uniform float u_opacities[10];
        uniform vec3 u_colors[6];
        uniform float u_total_size;
        uniform float u_dot_size;
        uniform vec2 u_resolution;
        out vec4 fragColor;
        float PHI = 1.61803398874989484820459;
        float random(vec2 xy) {
            return fract(tan(distance(xy * PHI, xy) * 0.5) * xy.x);
        }
        float map(float value, float min1, float max1, float min2, float max2) {
            return min2 + (value - min1) * (max2 - min2) / (max1 - min1);
        }
        void main() {
            vec2 st = fragCoord.xy;
            ${
              center.includes('x')
                ? 'st.x -= abs(floor((mod(u_resolution.x, u_total_size) - u_dot_size) * 0.5));'
                : ''
            }
            ${
              center.includes('y')
                ? 'st.y -= abs(floor((mod(u_resolution.y, u_total_size) - u_dot_size) * 0.5));'
                : ''
            }
      float opacity = step(0.0, st.x);
      opacity *= step(0.0, st.y);

      vec2 st2 = vec2(int(st.x / u_total_size), int(st.y / u_total_size));

      float frequency = 5.0;
      float show_offset = random(st2);
      float rand = random(st2 * floor((u_time / frequency) + show_offset + frequency) + 1.0);
      opacity *= u_opacities[int(rand * 10.0)];
      opacity *= 1.0 - step(u_dot_size / u_total_size, fract(st.x / u_total_size));
      opacity *= 1.0 - step(u_dot_size / u_total_size, fract(st.y / u_total_size));

      vec3 color = u_colors[int(show_offset * 6.0)];

      ${shader}

      fragColor = vec4(color, opacity);
      fragColor.rgb *= fragColor.a;
        }`}
      uniforms={uniforms}
      maxFps={60}
    />
  );
};

const CanvasRevealEffect = ({
  animationSpeed = 0.4,
  opacities = [0.3, 0.3, 0.3, 0.5, 0.5, 0.5, 0.8, 0.8, 0.8, 1],
  colors = [[0, 255, 255]],
  containerClassName = '',
  dotSize = 3,
  showGradient = true,
}) => {
  return (
    <div style={{ height: '100%', position: 'relative', backgroundColor: 'transparent', width: '100%' }} className={containerClassName}>
      <div style={{ height: '100%', width: '100%' }}>
        <DotMatrix
          colors={colors}
          dotSize={dotSize}
          opacities={opacities}
          shader={`
              float animation_speed_factor = ${animationSpeed.toFixed(1)};
              float intro_offset = distance(u_resolution / 2.0 / u_total_size, st2) * 0.01 + (random(st2) * 0.15);
              opacity *= step(intro_offset, u_time * animation_speed_factor);
              opacity *= clamp((1.0 - step(intro_offset + 0.1, u_time * animation_speed_factor)) * 1.25, 1.0, 1.25);
            `}
          center={['x', 'y']}
        />
      </div>
      {showGradient && (
        <div style={{ 
          position: 'absolute', 
          inset: 0, 
          background: 'linear-gradient(to top, rgba(0, 0, 0, 0.5), transparent)' 
        }} />
      )}
    </div>
  );
};

// Card Spotlight Component
const CardSpotlight = ({ children, radius = 350 }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseEnter = () => setIsHovering(true);
  const handleMouseLeave = () => setIsHovering(false);

  return (
    <div
      className="card-spotlight"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="spotlight-effect"
        style={{
          opacity: isHovering ? 1 : 0,
          background: `radial-gradient(${radius}px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(71, 149, 254, 0.15), transparent 80%)`,
        }}
      >
        {isHovering && (
          <CanvasRevealEffect
            animationSpeed={5}
            containerClassName="bg-transparent"
            colors={[
              [71, 149, 254],
              [100, 180, 255],
            ]}
            dotSize={3}
          />
        )}
      </div>
      {children}
    </div>
  );
};

// Technology Card Component
const TechnologyCard = ({ title, description, features }) => {
  return (
    <CardSpotlight>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
        {features && (
          <ul className="features-list">
            {features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        )}
      </div>
    </CardSpotlight>
  );
};

// Main Component
const DeboxTechnologyCards = () => {
  const technologies = [
    {
      icon: (
        <svg className="icon-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: 'SEO Optimization',
      description: 'Drive organic traffic with cutting-edge SEO strategies and data-driven insights.',
      features: ['Technical SEO', 'Content Strategy', 'Link Building', 'Analytics & Reporting'],
    },
    {
      icon: (
        <svg className="icon-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: 'Social Media Marketing',
      description: 'Engage your audience across all platforms with creative campaigns and targeted ads.',
      features: ['Content Creation', 'Community Management', 'Paid Advertising', 'Influencer Marketing'],
    },
    {
      icon: (
        <svg className="icon-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: 'Performance Analytics',
      description: 'Track, measure, and optimize your digital presence with advanced analytics tools.',
      features: ['Real-time Tracking', 'Custom Dashboards', 'ROI Analysis', 'Competitor Insights'],
    },
    {
      icon: (
        <svg className="icon-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
        </svg>
      ),
      title: 'Content Marketing',
      description: 'Create compelling content that resonates with your audience and drives conversions.',
      features: ['Blog Writing', 'Video Production', 'Email Campaigns', 'Brand Storytelling'],
    },
        {
      icon: (
        <svg className="icon-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
        </svg>
      ),
      title: 'Content Marketing',
      description: 'Create compelling content that resonates with your audience and drives conversions.',
      features: ['Blog Writing', 'Video Production', 'Email Campaigns', 'Brand Storytelling'],
    },    {
      icon: (
        <svg className="icon-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
        </svg>
      ),
      title: 'Content Marketing',
      description: 'Create compelling content that resonates with your audience and drives conversions.',
      features: ['Blog Writing', 'Video Production', 'Email Campaigns', 'Brand Storytelling'],
    },
  ];

  return (
    <>
      <style>{styles}</style>
      <div className="debox-container">
        <div className="header-section">
          <h1 className="main-heading text-white">
            Technology <span className='text-[#4795fe]'>We Used</span>
          </h1>
    
          <p className="intro-text">
            Leverage the latest technologies and frameworks to build exceptional digital experiences that drive results and exceed expectations.
          </p>
        </div>

        <div className="cards-grid">
          {technologies.map((tech, index) => (
            <TechnologyCard
              key={index}
              icon={tech.icon}
              title={tech.title}
              description={tech.description}
              features={tech.features}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default DeboxTechnologyCards;