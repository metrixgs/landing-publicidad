import React from 'react';
import { HERO_COPY } from '../../data/mockData';
import type { MediaType } from '../../types/metrix';
import { Button } from '../ui/Button';
import { QueretaroMap } from '../map/QueretaroMap';

interface HeroSectionProps {
  mediaType: MediaType;
  onStartRegistration: () => void;
  onOpenGuidedTour: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  mediaType,
  onStartRegistration,
  onOpenGuidedTour,
}) => {
  const copy = HERO_COPY[mediaType];

  return (
    <section className="mx-auto max-w-[1160px] px-4 pb-12 pt-8 sm:px-6 md:pb-16 md:pt-12 lg:px-8">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy Column */}
        <div className="lg:col-span-5 lg:pt-1">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#E2EACF] px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#485343]" />
            <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#485343]">
              ÍNDICE DE IMPACTO PUBLICITARIO
            </span>
          </div>

          <h1 className="mt-5 text-[36px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#0C130C] sm:text-[42px] lg:text-[46px]">
            {copy.headline}
          </h1>

          <p className="mt-5 max-w-[440px] text-[15px] leading-[1.55] text-[#5A6257]">
            {copy.subheadline}
          </p>

          {/* Desktop Primary CTA (on mobile, lives in sticky bottom bar) */}
          <div className="mt-6 hidden md:block">
            <Button
              variant="primary"
              size="lg"
              onClick={onStartRegistration}
              className="px-6 py-3.5 text-[13.5px]"
            >
              Conocer la sección con mayor impacto{' '}
              <span aria-hidden="true">↗</span>
            </Button>
          </div>

          <p className="mt-4 text-[12px] font-medium text-[#5A6257]">
            Gratis · Llega a tu WhatsApp en menos de un minuto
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
