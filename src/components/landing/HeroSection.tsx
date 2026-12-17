import React from 'react';
import { UNIFIED_HERO_COPY } from '../../data/mockData';
import type { MediaFormatInterest } from '../../types/metrix';
import { Button } from '../ui/Button';
import { QueretaroMap } from '../map/QueretaroMap';

interface HeroSectionProps {
  onStartRegistration: (format?: MediaFormatInterest) => void;
  onOpenGuidedTour: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartRegistration,
  onOpenGuidedTour,
}) => {
  return (
    <section className="mx-auto max-w-[1160px] px-4 pb-12 pt-8 sm:px-6 md:pb-16 md:pt-12 lg:px-8">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy Column */}
        <div className="lg:col-span-5 lg:pt-1">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#E2EACF] px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#485343]" />
            <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#485343]">
              {UNIFIED_HERO_COPY.eyebrow}
            </span>
          </div>

          <h1 className="mt-5 text-[34px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#0C130C] sm:text-[40px] lg:text-[44px]">
            {UNIFIED_HERO_COPY.headline}
          </h1>

          <p className="mt-5 max-w-[460px] text-[15px] leading-[1.55] text-[#5A6257]">
            {UNIFIED_HERO_COPY.subheadline}
          </p>

          {/* Quick Format Reference Chips */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <a
              href="#bloque-lonas"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D8E0D1] bg-white px-3 py-1 text-[12px] font-bold text-[#0C130C] transition-colors hover:border-[#7AC11E]"
            >
              <span className="h-2 w-2 rounded-full bg-[#7AC11E]" />
              Lonas · Alta rotación
            </a>
            <a
              href="#bloque-bardas"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D8E0D1] bg-white px-3 py-1 text-[12px] font-bold text-[#0C130C] transition-colors hover:border-[#7AC11E]"
            >
              <span className="h-2 w-2 rounded-full bg-[#0C130C]" />
              Bardas · Permanencia
            </a>
          </div>

          {/* Desktop Primary CTA */}
          <div className="mt-6 hidden md:block">
            <Button
              variant="primary"
              size="lg"
              onClick={() => onStartRegistration('ambos')}
              className="px-6 py-3.5 text-[13.5px]"
            >
              Conocer la sección con mayor impacto{' '}
              <span aria-hidden="true">↗</span>
            </Button>
          </div>

          <p className="mt-4 text-[12px] font-medium text-[#5A6257]">
            Sección n.º 1 gratis · Desbloquea reportes completos con Stripe,
            Mercado Pago u OXXO
          </p>

          <button
            type="button"
            onClick={onOpenGuidedTour}
            className="mt-4 inline-flex items-center gap-2 text-[13px] font-bold text-[#0C130C] transition-opacity hover:opacity-75"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M2.5 1.8L10 6L2.5 10.2V1.8Z"
                stroke="#0C130C"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
            </svg>
            Ver cómo funciona · 40 s
          </button>
        </div>

        {/* Right Interactive Map Preview Column */}
        <div className="lg:col-span-7">
          <QueretaroMap mode="preview" />
        </div>
      </div>
    </section>
  );
};
