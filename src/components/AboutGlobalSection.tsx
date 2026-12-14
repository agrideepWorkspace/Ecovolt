import { useEffect, useRef, useState } from 'react';
import { COMPANY_STATS, GLOBAL_HUBS, type GlobalHub } from '../data/ecovoltData';

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(target);
  const hasAnimated = useRef(false);
  const elRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const node = elRef.current;
    if (!node || hasAnimated.current) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCount(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 900;
          const startTime = performance.now();

          const step = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.max(1, Math.round(eased * target)));
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setCount(target);
            }
          };

          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={elRef} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

// Accurate geometric world landmass bounding polygons in 720x360 coordinates
// to produce a crisp halftone dot-matrix world map matching the reference layout.
function isLandCoordinate(col: number, row: number): boolean {
  const x = col * 10 + 5;
  const y = row * 10 + 5;

  // North America
  if (x >= 75 && x <= 195 && y >= 55 && y <= 145) {
    if (x < 105 && y > 115) return false;
    if (x > 165 && y > 125) return false;
    return true;
  }
  if (x >= 115 && x <= 175 && y >= 145 && y <= 178) {
    if (x > 152 && y > 155) return false;
    return true;
  }
  // Greenland
  if (x >= 215 && x <= 265 && y >= 35 && y <= 75) return true;

  // South America
  if (x >= 175 && x <= 255 && y >= 195 && y <= 305) {
    if (y > 265 && x > 225) return false;
    if (y > 280 && x < 192) return false;
    if (x < 185 && y > 240) return false;
    return true;
  }

  // Europe
  if (x >= 325 && x <= 415 && y >= 58 && y <= 132) {
    if (x < 342 && y < 82) return false;
    return true;
  }

  // Africa
  if (x >= 325 && x <= 425 && y >= 148 && y <= 272) {
    if (x < 362 && y > 205) return false;
    if (x > 405 && y > 235) return false;
    return true;
  }

  // Asia & Middle East
  if (x >= 415 && x <= 595 && y >= 58 && y <= 195) {
    if (x > 555 && y > 150) return false;
    if (x < 435 && y > 175) return false;
    return true;
  }
  // SE Asia islands
  if (x >= 525 && x <= 585 && y >= 200 && y <= 228) return true;

  // Australia
  if (x >= 555 && x <= 638 && y >= 242 && y <= 295) {
    if (x > 620 && y < 255) return false;
    return true;
  }

  return false;
}

const WORLD_DOTS: Array<{ x: number; y: number }> = [];
for (let row = 0; row < 35; row++) {
  for (let col = 0; col < 72; col++) {
    if (isLandCoordinate(col, row)) {
      WORLD_DOTS.push({ x: col * 10 + 5, y: row * 10 + 5 });
    }
  }
}

function CountryFlagBadge({ code }: { code: GlobalHub['flagCode'] }) {
  switch (code) {
    case 'CA':
      return (
        <g>
          <rect x="-12" y="-12" width="7" height="24" fill="#D80621" />
          <rect x="-5" y="-12" width="10" height="24" fill="#FFFFFF" />
          <rect x="5" y="-12" width="7" height="24" fill="#D80621" />
          <path d="M0 -4L1.6 -0.8L4 -1.4L2.2 1.2L3.5 2.5L0.6 2.5L0.6 5H-0.6V2.5L-3.5 2.5L-2.2 1.2L-4 -1.4L-1.6 -0.8Z" fill="#D80621" />
        </g>
      );
    case 'US':
      return (
        <g>
          <rect x="-12" y="-12" width="24" height="24" fill="#FFFFFF" />
          <rect x="-12" y="-12" width="24" height="3.5" fill="#B22234" />
          <rect x="-12" y="-5" width="24" height="3.5" fill="#B22234" />
          <rect x="-12" y="2" width="24" height="3.5" fill="#B22234" />
          <rect x="-12" y="9" width="24" height="3.5" fill="#B22234" />
          <rect x="-12" y="-12" width="12" height="12.5" fill="#3C3B6E" />
          <circle cx="-8.5" cy="-8.5" r="0.9" fill="#FFFFFF" />
          <circle cx="-5.5" cy="-8.5" r="0.9" fill="#FFFFFF" />
          <circle cx="-2.5" cy="-8.5" r="0.9" fill="#FFFFFF" />
          <circle cx="-7" cy="-5.5" r="0.9" fill="#FFFFFF" />
          <circle cx="-4" cy="-5.5" r="0.9" fill="#FFFFFF" />
          <circle cx="-8.5" cy="-2.5" r="0.9" fill="#FFFFFF" />
          <circle cx="-5.5" cy="-2.5" r="0.9" fill="#FFFFFF" />
          <circle cx="-2.5" cy="-2.5" r="0.9" fill="#FFFFFF" />
        </g>
      );
    case 'FR':
      return (
        <g>
          <rect x="-12" y="-12" width="8" height="24" fill="#002395" />
          <rect x="-4" y="-12" width="8" height="24" fill="#FFFFFF" />
          <rect x="4" y="-12" width="8" height="24" fill="#ED2939" />
        </g>
      );
    case 'EG':
      return (
        <g>
          <rect x="-12" y="-12" width="24" height="8" fill="#CE1126" />
          <rect x="-12" y="-4" width="24" height="8" fill="#FFFFFF" />
          <rect x="-12" y="4" width="24" height="8" fill="#111827" />
          <circle cx="0" cy="0" r="2" fill="#C09300" />
        </g>
      );
    case 'CL':
      return (
        <g>
          <rect x="-12" y="-12" width="24" height="12" fill="#FFFFFF" />
          <rect x="-12" y="0" width="24" height="12" fill="#D52B1E" />
          <rect x="-12" y="-12" width="11" height="12" fill="#0039A6" />
          <polygon points="-6.5,-8.5 -5.4,-5.4 -2.2,-5.4 -4.8,-3.5 -3.8,-0.5 -6.5,-2.3 -9.2,-0.5 -8.2,-3.5 -10.8,-5.4 -7.6,-5.4" fill="#FFFFFF" />
        </g>
      );
  }
}

const ARC_CONNECTIONS = [
  { id: 'arc-ca-us', from: [170, 72], to: [132, 128], ctrl: [120, 90], hubId: 'canada' },
  { id: 'arc-us-node', from: [132, 128], to: [215, 118], ctrl: [175, 102], hubId: 'usa' },
  { id: 'arc-na-eu', from: [215, 118], to: [342, 102], ctrl: [275, 76], hubId: 'france' },
  { id: 'arc-eu-node', from: [342, 102], to: [378, 136], ctrl: [368, 106], hubId: 'france' },
  { id: 'arc-eu-eg', from: [378, 136], to: [392, 192], ctrl: [414, 162], hubId: 'egypt' },
  { id: 'arc-na-cl', from: [215, 118], to: [222, 256], ctrl: [170, 190], hubId: 'chile' },
  { id: 'arc-eu-asia', from: [378, 136], to: [520, 120], ctrl: [452, 88], hubId: 'chile' },
  { id: 'arc-eg-asia', from: [392, 192], to: [520, 120], ctrl: [465, 185], hubId: 'egypt' },
];

const GREEN_NODES = [
  { id: 'node-na', x: 215, y: 118, hubId: 'usa' },
  { id: 'node-sa', x: 222, y: 256, hubId: 'chile' },
  { id: 'node-eu', x: 378, y: 136, hubId: 'france' },
  { id: 'node-af', x: 365, y: 230, hubId: 'egypt' },
  { id: 'node-as', x: 512, y: 158, hubId: 'canada' },
];

export default function AboutGlobalSection() {
  const [activeHub, setActiveHub] = useState<GlobalHub>(GLOBAL_HUBS[1]);

  return (
    <section id="about" className="w-full bg-white py-20 sm:py-24 lg:py-28">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
        {/* Eyebrow + Headline */}
        <div className="max-w-[760px]">
          <p className="text-[12px] font-medium text-slate-500 tracking-wide">Who We Are?</p>
          <h2 className="mt-3 font-display text-[28px] sm:text-[36px] lg:text-[40px] font-semibold leading-[1.2] tracking-tight text-slate-900 [text-wrap:balance]">
            We are <span className="text-[#2E8B47]">Experts in Solar</span> and{' '}
            <span className="text-[#2E8B47]">Renewable Energy</span> Dedicated to Delivering the
            Best Experience.
          </h2>
        </div>

        {/* Metrics + World Map Split */}
        <div className="mt-12 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left 2x2 KPI Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-x-8 gap-y-10">
            {COMPANY_STATS.map((stat) => (
              <div key={stat.id} className="group">
                <div className="font-display text-[38px] sm:text-[44px] font-semibold tracking-tight text-slate-900 leading-none">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                </div>
                <p className="mt-2.5 text-[14px] font-semibold text-slate-900">{stat.label}</p>
                <p className="mt-1.5 text-[12px] leading-relaxed text-slate-500 max-w-[205px]">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>

          {/* Right Halftone Dot-Matrix World Map */}
          <div className="lg:col-span-7 relative">
            <div className="relative w-full aspect-[2/1] select-none">
              <svg
                viewBox="0 0 720 350"
                className="w-full h-full overflow-visible"
                role="img"
                aria-label="Global solar deployment map across 50+ countries"
              >
                <defs>
                  {GLOBAL_HUBS.map((hub) => (
                    <clipPath key={`clip-${hub.id}`} id={`flag-clip-${hub.id}`}>
                      <circle cx="0" cy="0" r="10.5" />
                    </clipPath>
                  ))}
                </defs>

                {/* Halftone World Dots */}
                <g fill="#E2E8F0">
                  {WORLD_DOTS.map((dot, idx) => (
                    <circle key={idx} cx={dot.x} cy={dot.y} r="2.2" />
                  ))}
                </g>

                {/* Curved Dashed Connection Arcs */}
                <g fill="none">
                  {ARC_CONNECTIONS.map((arc) => {
                    const isHighlighted = arc.hubId === activeHub.id;
                    return (
                      <path
                        key={arc.id}
                        d={`M ${arc.from[0]} ${arc.from[1]} Q ${arc.ctrl[0]} ${arc.ctrl[1]} ${arc.to[0]} ${arc.to[1]}`}
                        stroke={isHighlighted ? '#2E8B47' : '#94A3B8'}
                        strokeWidth={isHighlighted ? '1.8' : '1.25'}
                        strokeDasharray="4 4"
                        strokeOpacity={isHighlighted ? 0.9 : 0.55}
                        className={isHighlighted ? 'animate-dash-flow transition-colors duration-200' : 'transition-colors duration-200'}
                      />
                    );
                  })}
                </g>

                {/* Green Solar Hub Emblem Nodes */}
                {GREEN_NODES.map((node) => {
                  const targetHub = GLOBAL_HUBS.find((h) => h.id === node.hubId) ?? GLOBAL_HUBS[0];
                  const isActive = activeHub.id === targetHub.id;
                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      onClick={() => setActiveHub(targetHub)}
                      onMouseEnter={() => setActiveHub(targetHub)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx="0"
                        cy="0"
                        r={isActive ? 13 : 10}
                        fill="#2E8B47"
                        fillOpacity="0.16"
                        className="transition-all duration-200"
                      />
                      <circle
                        cx="0"
                        cy="0"
                        r="7.5"
                        fill="#2E8B47"
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M-2.5 2.5C-2.5 -0.8 0 -3 3 -3C3 0.2 0.8 2.5 -2.5 2.5Z"
                        fill="#FFFFFF"
                      />
                    </g>
                  );
                })}

                {/* Circular Country Flag Badges */}
                {GLOBAL_HUBS.map((hub) => {
                  const isActive = activeHub.id === hub.id;
                  return (
                    <g
                      key={hub.id}
                      transform={`translate(${hub.x}, ${hub.y})`}
                      onClick={() => setActiveHub(hub)}
                      onMouseEnter={() => setActiveHub(hub)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`${hub.country}: ${hub.capacity}, ${hub.installations}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveHub(hub);
                        }
                      }}
                    >
                      <circle
                        cx="0"
                        cy="0"
                        r={isActive ? 16 : 13.5}
                        fill="#FFFFFF"
                        stroke={isActive ? '#2E8B47' : '#CBD5E1'}
                        strokeWidth={isActive ? '2' : '1.2'}
                        className="transition-all duration-200"
                      />
                      <g clipPath={`url(#flag-clip-${hub.id})`}>
                        <CountryFlagBadge code={hub.flagCode} />
                      </g>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Interactive Regional Footprint Readout Bar */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 text-[12px]">
              <div className="flex items-center gap-2 text-slate-900 font-medium">
                <span>{activeHub.country}</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-[#2E8B47] font-semibold tabular-nums">
                  {activeHub.capacity}
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-slate-500 tabular-nums">{activeHub.installations}</span>
              </div>
              <div className="flex items-center gap-1.5">
                {GLOBAL_HUBS.map((hub) => (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => setActiveHub(hub)}
                    className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                      activeHub.id === hub.id
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {hub.flagCode}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
