import React from 'react';
import { Button } from '../ui/Button';

interface WhatsAppBannerProps {
  onAction: () => void;
}

export const WhatsAppBanner: React.FC<WhatsAppBannerProps> = ({ onAction }) => {
  return (
    <section className="mx-auto max-w-[1160px] px-4 pb-12 sm:px-6 md:pb-16 lg:px-8">
      <div className="rounded-[20px] border border-[#D4E3BF] bg-[#E6F0D9] px-6 py-8 sm:px-8 md:flex md:items-center md:justify-between md:gap-8 md:px-10 md:py-10">
        <div className="max-w-[580px]">
          <p className="eyebrow-label text-[#41533B]">04 / ENTREGA GRATUITA</p>
          <h2 className="mt-2 text-[28px] font-extrabold tracking-[-0.025em] text-[#0C130C] sm:text-[34px]">
            Del mapa a tu WhatsApp.
          </h2>
          <p className="mt-2 text-[14.5px] leading-[1.55] text-[#4C5848]">
            Regístrate, explora tu sección n.º 1 para lonas y bardas en el visor
            interactivo y recíbela en PDF directamente en tu WhatsApp.
          </p>
        </div>

        <div className="mt-6 shrink-0 md:mt-0">
          <Button variant="primary" size="lg" onClick={onAction}>
            Conocer mi sección n.º 1 <span aria-hidden="true">↗</span>
          </Button>
        </div>
      </div>
    </section>
  );
};
