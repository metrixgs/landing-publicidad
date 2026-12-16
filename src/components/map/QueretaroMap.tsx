import React, { useState } from 'react';
import { Lock } from 'lucide-react';
import { PRIMARY_SECTION, TOP_5_PINS } from '../../data/mockData';
import type { TopSectionPin } from '../../types/metrix';

interface QueretaroMapProps {
  mode: 'preview' | 'locked' | 'unlocked';
  onLockedClick?: () => void;
  className?: string;
}

export const QueretaroMap: React.FC<QueretaroMapProps> = ({
  mode,
  onLockedClick,
  className = '',
}) => {
  const [zoomed, setZoomed] = useState(false);
  const [selectedPin, setSelectedPin] = useState<TopSectionPin | null>(null);

  const isInteractiveMap = mode === 'locked' || mode === 'unlocked';

  return (
    <div className={className}>
      <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[20px] bg-[#0B1710] shadow-xs ring-1 ring-[#1B3323]/40 select-none">
        {/* Zoomable SVG Map Canvas */}
        <div
          className="h-full w-full transition-transform duration-500 ease-out"
          style={{
            transform: zoomed ? 'scale(1.22)' : 'scale(1)',
            transformOrigin: '50% 48%',
          }}
        >
          <svg
            viewBox="0 0 800 550"
            className="h-full w-full object-cover"
            preserveAspectRatio="xMidYMid slice"
            aria-label="Mapa ilustrativo de secciones publicitarias en Querétaro"
          >
            <defs>
              <radialGradient id="heroGlow" cx="50%" cy="48%" r="48%">
                <stop offset="0%" stopColor="#2A5534" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#07100A" stopOpacity="0.1" />
              </radialGradient>
              <filter id="limeGlow" x="-25%" y="-25%" width="150%" height="150%">
                <feDropShadow
                  dx="0"
                  dy="0"
                  stdDeviation="8"
                  floodColor="#91D046"
                  floodOpacity="0.4"
                />
              </filter>
            </defs>

            {/* Base dark forest background */}
            <rect width="800" height="550" fill="#0B1710" />

            {/* Voronoi / Electoral Section Polygons */}
            <g stroke="#09130D" strokeWidth="1.5" strokeLinejoin="round">
              {/* Top row */}
              <polygon points="0,0 185,0 160,115 70,130 0,100" fill="#102518" />
              <polygon points="185,0 330,0 295,120 160,115" fill="#0C1B12" />
              <polygon points="330,0 440,0 458,138 335,148 295,120" fill="#234C2F" />
              <polygon points="440,0 595,0 562,126 458,138" fill="#0E2015" />
              <polygon points="595,0 800,0 800,140 675,148 562,126" fill="#12281A" />

              {/* Upper-mid row */}
              <polygon points="0,100 70,130 118,242 0,250" fill="#132B1C" />
              <polygon points="70,130 160,115 295,120 335,148 286,238 118,242" fill="#265132" />
              <polygon points="335,148 458,138 430,224 316,246 286,238" fill="#1A3B24" />
              <polygon points="458,138 562,126 675,148 648,244 522,226 430,224" fill="#102418" />
              <polygon points="675,148 800,140 800,290 698,274 648,244" fill="#142C1D" />

              {/* Center & surrounding sections */}
              <polygon points="0,250 118,242 135,365 0,390" fill="#163120" />
              <polygon points="118,242 286,238 316,246 346,315 268,365 135,365" fill="#1E432A" />
              <polygon points="430,224 522,226 648,244 698,274 656,374 510,348 416,304" fill="#234B2E" />
              <polygon points="698,274 800,290 800,445 680,418 656,374" fill="#0E2015" />

              {/* Lower-mid & bottom rows */}
              <polygon points="0,390 135,365 180,492 0,550" fill="#0E2116" />
              <polygon points="135,365 268,365 346,315 416,304 510,348 468,470 282,495 180,492" fill="#285535" />
              <polygon points="510,348 656,374 680,418 712,508 552,482 468,470" fill="#21482D" />
              <polygon points="180,492 282,495 315,550 0,550" fill="#12271A" />
              <polygon points="282,495 468,470 552,482 528,550 315,550" fill="#152E1E" />
              <polygon points="552,482 712,508 800,445 800,550 528,550" fill="#0B1810" />
            </g>

            {/* Subtle coordinate mesh lines */}
            <g stroke="#8ED146" strokeOpacity="0.09" strokeWidth="0.75" fill="none">
              <path d="M0 72 Q 400 58 800 84" />
              <path d="M0 156 Q 400 138 800 166" />
              <path d="M0 242 Q 400 225 800 248" />
              <path d="M0 328 Q 400 314 800 338" />
              <path d="M0 416 Q 400 402 800 426" />
              <path d="M0 496 Q 400 486 800 506" />
              <path d="M90 0 Q 112 275 84 550" />
              <path d="M210 0 Q 230 275 204 550" />
              <path d="M336 0 Q 350 275 330 550" />
              <path d="M466 0 Q 478 275 456 550" />
              <path d="M598 0 Q 608 275 588 550" />
              <path d="M718 0 Q 726 275 708 550" />
            </g>

            {/* Radial subtle ambient glow */}
            <rect width="800" height="550" fill="url(#heroGlow)" />

            {/* Major Querétaro Avenues */}
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              {/* Outer road casing */}
              <path
                d="M -10 136 L 146 172 L 325 168 L 570 144 L 810 176"
                stroke="#45654D"
                strokeWidth="4.2"
                strokeOpacity="0.55"
              />
              <path
                d="M -10 342 L 195 304 L 348 346 L 542 332 L 810 410"
                stroke="#45654D"
                strokeWidth="4.2"
                strokeOpacity="0.55"
              />
              <path
                d="M 255 -10 L 284 128 L 436 226 L 538 398 L 478 560"
                stroke="#45654D"
                strokeWidth="4.4"
                strokeOpacity="0.55"
              />

              {/* Inner dark road core */}
              <path
                d="M -10 136 L 146 172 L 325 168 L 570 144 L 810 176"
                stroke="#0B160F"
                strokeWidth="2.2"
              />
              <path
                d="M -10 342 L 195 304 L 348 346 L 542 332 L 810 410"
                stroke="#0B160F"
                strokeWidth="2.2"
              />
              <path
                d="M 255 -10 L 284 128 L 436 226 L 538 398 L 478 560"
                stroke="#0B160F"
                strokeWidth="2.4"
              />
            </g>

            {/* Highlighted Section 0536 Polygon */}
            <g filter="url(#limeGlow)">
              <polygon
                points="324,234 440,218 416,286 350,294"
                fill="#91D046"
                stroke="#C5F56B"
                strokeWidth="2"
              />
              {/* Pulsing center marker */}
              <circle
                cx="392"
                cy="258"
                r="17"
                fill="#C8F56A"
                fillOpacity="0.32"
              />
              <circle
                cx="392"
                cy="258"
                r="8"
                fill="#0A1408"
                stroke="#E8FFAC"
                strokeWidth="2.5"
              />
            </g>

            {/* Road Labels */}
            <g
              fill="#B7C9BA"
              fontSize="11.5"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontWeight="500"
              opacity="0.88"
            >
              <text x="95" y="164">
                Av. Universidad
              </text>
              <text x="148" y="408">
                Blvd. Bernardo Quintana
              </text>
              <text x="590" y="372">
                Av. 5 de Febrero
              </text>
            </g>
          </svg>

          {/* Interactive Pins Overlay (Locks or Top 5 Numbers) */}
          {TOP_5_PINS.map((pin) => {
            if (mode === 'unlocked') {
              const isActive = selectedPin?.rank === pin.rank;
              return (
                <button
                  key={pin.rank}
                  type="button"
                  onClick={() => setSelectedPin(pin)}
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                  aria-label={`Ver ${pin.sectionCode}, puesto ${pin.rank}`}
                  className={[
                    'absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-extrabold transition-all duration-150 shadow-md',
                    isActive
                      ? 'bg-white text-[#07100A] scale-115 ring-2 ring-[#C8F56A]'
                      : 'bg-[#C8F56A] text-[#07100A] hover:scale-110',
                  ].join(' ')}
                >
                  {pin.rank}
                </button>
              );
            }

            return (
              <button
                key={pin.rank}
                type="button"
                onClick={onLockedClick}
                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                aria-label={`Sección bloqueada n.º ${pin.rank}`}
                className={[
                  'absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-[#0A180F]/85 text-white/80 backdrop-blur-[2px] transition-all duration-150',
                  onLockedClick
                    ? 'hover:border-[#C8F56A] hover:text-[#C8F56A] hover:scale-110'
                    : 'cursor-default',
                ].join(' ')}
              >
                <Lock className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            );
          })}
        </div>

        {/* Top-left City Pill */}
        <div className="pointer-events-none absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#09150D]/85 px-2.5 py-1 backdrop-blur-xs ring-1 ring-white/10">
          <span className="h-1.5 w-1.5 rounded-full bg-[#A2E635]" />
          <span className="font-mono text-[9.5px] font-semibold tracking-[0.08em] text-[#E6F1E3]">
            QUERÉTARO, QRO.
          </span>
        </div>

        {/* Top-right North Compass */}
        <div className="pointer-events-none absolute right-4 top-3.5 font-mono text-[10px] font-semibold tracking-wider text-white/75">
          N ↑
        </div>

        {/* Bottom-left Section Summary Card */}
        <div className="pointer-events-none absolute bottom-3 left-3 max-w-[calc(100%-82px)] rounded-[12px] border border-[#3B5B3F]/80 bg-[#0A180F]/92 px-3 py-2 backdrop-blur-xs sm:bottom-3.5 sm:left-3.5 sm:max-w-[calc(100%-96px)] sm:px-3.5 sm:py-2.5">
          <p className="font-mono text-[9px] font-semibold tracking-[0.08em] text-[#A2E635] sm:text-[9.5px]">
            {PRIMARY_SECTION.shortBadge}
          </p>
          <p className="mt-0.5 text-[11px] font-semibold leading-snug text-white sm:text-[13px]">
            {PRIMARY_SECTION.score}/100 · {PRIMARY_SECTION.status} ·{' '}
            {PRIMARY_SECTION.dailyPeople}
          </p>
        </div>

        {/* Bottom-right: 01/05 indicator (preview) OR Zoom Controls (results) */}
        {!isInteractiveMap ? (
          <div className="pointer-events-none absolute bottom-3.5 right-4 font-mono text-[10px] font-medium text-white/70">
            01 / 05
          </div>
        ) : (
          <div className="absolute bottom-3.5 right-3.5 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => setZoomed(true)}
              aria-label="Acercar mapa"
              className={[
                'flex h-8 w-8 items-center justify-center rounded-full text-base font-bold transition-all shadow-sm',
                zoomed
                  ? 'bg-[#C8F56A] text-[#07100A]'
                  : 'bg-white text-[#0C130C] hover:bg-[#E6F0D9]',
              ].join(' ')}
            >
              +
            </button>
            <button
              type="button"
              onClick={() => setZoomed(false)}
              aria-label="Alejar mapa"
              className={[
                'flex h-8 w-8 items-center justify-center rounded-full text-base font-bold transition-all shadow-sm',
                !zoomed
                  ? 'bg-white/45 text-[#07100A] backdrop-blur-xs'
                  : 'bg-white text-[#0C130C] hover:bg-[#E6F0D9]',
              ].join(' ')}
            >
              −
            </button>
          </div>
        )}

        {/* Unlocked Pin Popover Card */}
        {mode === 'unlocked' && selectedPin && (
          <div
            role="dialog"
            aria-label={selectedPin.sectionCode}
            className="absolute left-1/2 top-1/2 z-20 w-[86%] max-w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-[16px] border border-[#E1E5DD] bg-[#F5F7F3] p-5 shadow-2xl"
          >
            <p className="eyebrow-label text-[10px]">
              TOP 5 / N.º {selectedPin.rank} · DESBLOQUEADA
            </p>
            <h4 className="mt-1.5 text-[22px] font-extrabold tracking-tight text-[#0C130C]">
              {selectedPin.sectionCode}
            </h4>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#5A6257]">
              {selectedPin.score}/100 · {selectedPin.dailyPeople}. Tramo de
              muestra: {selectedPin.sampleSegment}
            </p>
            <button
              type="button"
              onClick={() => setSelectedPin(null)}
              className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-full border border-[#DCE1D8] bg-white py-2 text-[12.5px] font-semibold text-[#0C130C] transition-colors hover:bg-[#EFF2EB]"
            >
              ← Volver
            </button>
          </div>
        )}
      </div>

      {/* Caption or Legend under map */}
      {!isInteractiveMap ? (
        <div className="mt-2.5 flex items-center justify-between text-[11px]">
          <span className="eyebrow-label text-[10.5px]">01 / QUERÉTARO</span>
          <span className="text-[#5A6257]">
            Mapa ilustrativo · Datos ficticios
          </span>
        </div>
      ) : (
        <div className="mt-2.5 flex flex-wrap items-center gap-4 text-[11.5px] text-[#4C5549]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#2A5534]" />
            Mayor impacto
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-[2px] bg-[#5C665A]" />
            Menor impacto
          </span>
          <span className="inline-flex items-center gap-1.5">
            {mode === 'unlocked' ? (
              <>
                <span className="h-2 w-2 rounded-full bg-[#386B1A]" />
                Desbloqueadas
              </>
            ) : (
              <>
                <span className="inline-block h-2 w-2 rounded-[2px] border border-[#5C665A]" />
                Bloqueadas
              </>
            )}
          </span>
        </div>
      )}
    </div>
  );
};
