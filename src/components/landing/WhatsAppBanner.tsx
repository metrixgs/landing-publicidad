import React from 'react';
import { Button } from '../ui/Button';

interface WhatsAppBannerProps {
  onAction: () => void;
}

export const WhatsAppBanner: React.FC<WhatsAppBannerProps> = ({ onAction }) => {
  return (
    <section className="mx-auto max-w-[1160px] px-4 pb-6 sm:px-6 md:pb-8 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-6 rounded-[20px] bg-[#E6F0D9] px-6 py-8 sm:px-8 md:flex-row md:items-center md:px-10 md:py-9">
        <div className="max-w-[540px]">
          <p className="eyebrow-label text-[#41533B]">02 / ENTREGA GRATUITA</p>
          <h2 className="mt-2 text-[28px] font-extrabold tracking-[-0.025em] text-[#0C130C] sm:text-[34px]">
            Del mapa a tu WhatsApp.
          </h2>
          <p className="mt-2 text-[14px] leading-[1.5] text-[#4C5848]">
            Recibe el PDF de la sección n.º 1: puntuación, desglose y dos tramos
            sugeridos.
          </p>
        </div>

        <Button
          variant="white"
          size="md"
          onClick={onAction}
          className="shrink-0 px-5 py-3 shadow-2xs"
        >
          Ver mi sección gratis <span aria-hidden="true">↗</span>
        </Button>
      </div>
    </section>
  );
};
