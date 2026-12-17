import React from 'react';
import { buildWhatsAppUrl } from '../../services/api';
import { Button } from '../ui/Button';

interface WhatsAppBannerProps {
  onAction: () => void;
}

export const WhatsAppBanner: React.FC<WhatsAppBannerProps> = ({ onAction }) => {
  const waHref = buildWhatsAppUrl(
    'Hola, vengo de publicidad.aiagents.lat y quiero conocer mi sección n.º 1 para lonas y bardas.'
  );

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

        <div className="mt-6 flex shrink-0 flex-wrap items-center gap-3 md:mt-0">
          <Button variant="primary" size="lg" onClick={onAction}>
            Conocer mi sección n.º 1 <span aria-hidden="true">↗</span>
          </Button>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-[#0C130C] bg-white px-5 py-3 text-[13.5px] font-bold text-[#0C130C] transition-colors hover:bg-[#0C130C] hover:text-white"
          >
            Ir a WhatsApp <span aria-hidden="true" className="ml-1">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
};
