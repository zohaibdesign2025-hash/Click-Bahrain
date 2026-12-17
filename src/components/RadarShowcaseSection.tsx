import React, { useState } from 'react';
import { DirectoryCategory, FEATURE_MEDIA } from '../data/bahrainDirectory';

interface RadarShowcaseSectionProps {
  onSelectCategory: (category: DirectoryCategory) => void;
}

const RADAR_ZONES: {
  id: DirectoryCategory;
  label: string;
  count: number;
  score: number;
  angleDeg: number;
}[] = [
  { id: 'Ladies Salon', label: 'Ladies Salon', count: 49, score: 94, angleDeg: -90 },
  { id: 'Spas', label: 'Spas', count: 12, score: 74, angleDeg: -45 },
  { id: 'Beauty Stores', label: 'Beauty Stores', count: 9, score: 66, angleDeg: 0 },
  { id: 'Hair Removal', label: 'Hair Removal', count: 8, score: 62, angleDeg: 45 },
  { id: 'Mens Salon', label: 'Mens Salon', count: 5, score: 54, angleDeg: 90 },
  { id: 'Accessories Stores', label: 'Accessories', count: 4, score: 48, angleDeg: 135 },
  { id: 'Dermatologists', label: 'Dermatologists', count: 3, score: 58, angleDeg: 180 },
  { id: 'Cosmetic Surgery', label: 'Surgery', count: 1, score: 42, angleDeg: -135 },
];

export const RadarShowcaseSection: React.FC<RadarShowcaseSectionProps> = ({
  onSelectCategory,
}) => {
  const [activeZone, setActiveZone] = useState<DirectoryCategory>('Ladies Salon');

  const cx = 175;
  const cy = 175;
  const maxR = 110;

  const getPoint = (angleDeg: number, ratio: number) => {
    const rad = (angleDeg * Math.PI) / 180;
    return {
      x: cx + Math.cos(rad) * maxR * ratio,
      y: cy + Math.sin(rad) * maxR * ratio,
    };
  };

  const polygonPoints = RADAR_ZONES.map((z) => {
    const pt = getPoint(z.angleDeg, z.score / 100);
    return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
  }).join(' ');

  const activeDetails = RADAR_ZONES.find((z) => z.id === activeZone) || RADAR_ZONES[0];

  return (
    <section className="bg-[#D32222] text-white py-14 sm:py-24">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-6 lg:px-10">
        <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/75">
          ▸▸▸ DIRECTORY COVERAGE &nbsp;/&nbsp; 8 SPECIALTY ZONES &nbsp;/&nbsp; BAHRAIN
        </p>

        <h2 className="font-display uppercase text-white leading-[0.92] tracking-[-0.03em] text-[clamp(2.5rem,9vw,5.25rem)] mt-4 sm:mt-5 max-w-2xl">
          YOUR BEAUTY,
          <br />
          MATCHED.
        </h2>

        <p className="font-serif text-[17px] sm:text-[21px] leading-[1.48] text-white/90 max-w-xl mt-5 sm:mt-6">
          Explore Bahrain&apos;s verified grooming, wellness, and medical aesthetics directory across eight specialty categories—from ladies salons and Moroccan baths to dermatology clinics and beauty stores.
        </p>

        <div className="mt-10 sm:mt-14 grid lg:grid-cols-[0.92fr_1.08fr] gap-10 lg:gap-16 items-center">
          {/* Left: Framed Portrait with Interactive Zone Callouts */}
          <div className="w-full max-w-[430px] mx-auto lg:mx-0">
            <div className="relative aspect-[4/5] w-full border border-white/25 bg-[#b31b1b] overflow-hidden">
              <img
                src={FEATURE_MEDIA.portraitMatcher}
                alt="Bahrain beauty specialty guide preview"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#240606]/85 via-transparent to-[#240606]/25" />

              {/* Subtle Architectural Framing Brackets */}
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 w-4 h-4 sm:w-5 sm:h-5 border-t border-l border-white/65" />
              <div className="absolute top-4 right-4 sm:top-6 sm:right-6 w-4 h-4 sm:w-5 sm:h-5 border-t border-r border-white/65" />
              <div className="absolute bottom-12 left-4 sm:bottom-14 sm:left-6 w-4 h-4 sm:w-5 sm:h-5 border-b border-l border-white/65" />
              <div className="absolute bottom-12 right-4 sm:bottom-14 sm:right-6 w-4 h-4 sm:w-5 sm:h-5 border-b border-r border-white/65" />

              {/* Interactive Zone Callouts — staggered percentage offsets to prevent overlap on small mobile screens */}
              <button
                type="button"
                onClick={() => setActiveZone('Ladies Salon')}
                className={`absolute top-[11%] left-4 sm:left-7 text-left px-2.5 py-1 sm:px-3 sm:py-1.5 transition-colors cursor-pointer ${
                  activeZone === 'Ladies Salon' ? 'bg-white text-[#D32222]' : 'bg-[#141414]/80 text-white/95 hover:bg-[#141414]'
                }`}
              >
                <div className="font-mono text-[8px] sm:text-[9px] tracking-[0.1em] uppercase">ladies salon</div>
                <div className="font-archivo font-bold text-sm sm:text-lg leading-tight mt-0.5 tabular-nums">49 venues</div>
              </button>

              <button
                type="button"
                onClick={() => setActiveZone('Spas')}
                className={`absolute top-[29%] right-4 sm:right-6 text-left px-2.5 py-1 sm:px-3 sm:py-1.5 transition-colors cursor-pointer ${
                  activeZone === 'Spas' ? 'bg-white text-[#D32222]' : 'bg-[#141414]/80 text-white/95 hover:bg-[#141414]'
                }`}
              >
                <div className="font-mono text-[8px] sm:text-[9px] tracking-[0.1em] uppercase">spas</div>
                <div className="font-archivo font-bold text-sm sm:text-lg leading-tight mt-0.5 tabular-nums">12 venues</div>
              </button>

              <button
                type="button"
                onClick={() => setActiveZone('Hair Removal')}
                className={`absolute top-[47%] left-4 sm:left-7 text-left px-2.5 py-1 sm:px-3 sm:py-1.5 transition-colors cursor-pointer ${
                  activeZone === 'Hair Removal' ? 'bg-white text-[#D32222]' : 'bg-[#141414]/80 text-white/95 hover:bg-[#141414]'
                }`}
              >
                <div className="font-mono text-[8px] sm:text-[9px] tracking-[0.1em] uppercase">hair removal</div>
                <div className="font-archivo font-bold text-sm sm:text-lg leading-tight mt-0.5 tabular-nums">08 venues</div>
              </button>

              <button
                type="button"
                onClick={() => setActiveZone('Dermatologists')}
                className={`absolute bottom-[27%] right-4 sm:right-7 text-left px-2.5 py-1 sm:px-3 sm:py-1.5 transition-colors cursor-pointer ${
                  activeZone === 'Dermatologists' ? 'bg-white text-[#D32222]' : 'bg-[#141414]/80 text-white/95 hover:bg-[#141414]'
                }`}
              >
                <div className="font-mono text-[8px] sm:text-[9px] tracking-[0.1em] uppercase">dermatologists</div>
                <div className="font-archivo font-bold text-sm sm:text-lg leading-tight mt-0.5 tabular-nums">03 clinics</div>
              </button>

              <button
                type="button"
                onClick={() => setActiveZone('Beauty Stores')}
                className={`absolute bottom-[13%] left-4 sm:left-7 text-left px-2.5 py-1 sm:px-3 sm:py-1.5 transition-colors cursor-pointer ${
                  activeZone === 'Beauty Stores' ? 'bg-white text-[#D32222]' : 'bg-[#141414]/80 text-white/95 hover:bg-[#141414]'
                }`}
              >
                <div className="font-mono text-[8px] sm:text-[9px] tracking-[0.1em] uppercase">beauty stores</div>
                <div className="font-archivo font-bold text-sm sm:text-lg leading-tight mt-0.5 tabular-nums">09 stores</div>
              </button>

              <div className="absolute bottom-0 inset-x-0 px-3 sm:px-4 py-2 sm:py-2.5 bg-[#141414]/90 border-t border-white/20 flex items-center justify-between font-mono text-[9px] sm:text-[10px] tracking-[0.12em] uppercase text-white/85">
                <span>72+ LISTINGS · BAHRAIN</span>
                <span>{activeDetails.label}</span>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-white/75">
              <span>FIG. · DIRECTORY OVERVIEW</span>
              <span>CLICKBAHRAIN · PORTAL</span>
            </div>
          </div>

          {/* Right: Octagonal Radar Chart */}
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/75">
              ▸▸▸ MAPPED ACROSS 8 CATEGORIES
            </p>
            <h3 className="font-display uppercase text-3xl sm:text-[40px] leading-none tracking-[-0.02em] text-white mt-2.5">
              THE RADAR.
            </h3>

            <div className="mt-5">
              <svg
                viewBox="-22 -12 394 374"
                className="w-full max-w-[380px] mx-auto lg:mx-0"
                role="img"
                aria-label="Click Bahrain category coverage radar"
              >
                {[0.25, 0.5, 0.75, 1].map((r) => {
                  const pts = RADAR_ZONES.map((z) => {
                    const pt = getPoint(z.angleDeg, r);
                    return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
                  }).join(' ');
                  return (
                    <polygon
                      key={r}
                      points={pts}
                      fill="none"
                      stroke="rgba(255,255,255,0.24)"
                      strokeWidth="1"
                    />
                  );
                })}

                {RADAR_ZONES.map((z) => {
                  const end = getPoint(z.angleDeg, 1);
                  return (
                    <line
                      key={z.id}
                      x1={cx}
                      y1={cy}
                      x2={end.x}
                      y2={end.y}
                      stroke="rgba(255,255,255,0.24)"
                      strokeWidth="1"
                    />
                  );
                })}

                <polygon
                  points={polygonPoints}
                  fill="rgba(255, 255, 255, 0.22)"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />

                {RADAR_ZONES.map((z) => {
                  const pt = getPoint(z.angleDeg, z.score / 100);
                  const lbl = getPoint(z.angleDeg, 1.24);
                  const isActive = z.id === activeZone;
                  return (
                    <g
                      key={z.id}
                      onClick={() => setActiveZone(z.id)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isActive ? 6 : 3.5}
                        fill={isActive ? '#141414' : '#FFFFFF'}
                        stroke="#FFFFFF"
                        strokeWidth={isActive ? '2' : '1.5'}
                      />
                      <text
                        x={lbl.x}
                        y={lbl.y - 4}
                        textAnchor="middle"
                        className="fill-white/85 text-[9px] font-sans"
                      >
                        {z.label}
                      </text>
                      <text
                        x={lbl.x}
                        y={lbl.y + 8}
                        textAnchor="middle"
                        className={`text-[10px] font-mono ${
                          isActive ? 'fill-white font-semibold' : 'fill-white/85'
                        }`}
                      >
                        {z.count}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-5 pt-4 border-t border-white/25 space-y-2 text-xs text-white/90 max-w-sm">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] font-medium text-white w-12 shrink-0 tabular-nums">
                  40+
                </span>
                <span>Core daily destination (Ladies Salons across Bahrain)</span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] font-medium text-white w-12 shrink-0 tabular-nums">
                  08–15
                </span>
                <span>Focused wellness &amp; retail hubs (Spas, Stores, Hair Removal)</span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] font-medium text-white w-12 shrink-0 tabular-nums">
                  01–05
                </span>
                <span>Specialist clinics &amp; barbers (Mens, Derma, Cosmetic Surgery)</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectCategory(activeZone)}
                className="bg-white hover:bg-zinc-100 text-[#D32222] px-6 py-3.5 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Explore {activeDetails.label} →
              </button>
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/80">
                FREE · DIRECT LISTINGS · NO SIGNUP
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
