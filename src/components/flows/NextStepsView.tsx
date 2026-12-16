import React from 'react';
import { Button } from '../ui/Button';

interface NextStepsViewProps {
  onUnlockTop5: () => void;
  onViewReport: () => void;
  onRequestDemo: () => void;
  onCheckCompetition: () => void;
  onBackToFreeSection: () => void;
}

export const NextStepsView: React.FC<NextStepsViewProps> = ({
  onUnlockTop5,
  onViewReport,
  onRequestDemo,
  onCheckCompetition,
  onBackToFreeSection,
}) => {
  return (
    <main className="mx-auto max-w-[920px] px-4 py-10 sm:px-6 md:py-12">
      <p className="eyebrow-label">DESPUÉS DE TU SECCIÓN GRATIS</p>
      <h1 className="mt-2 text-[34px] font-extrabold tracking-[-0.03em] text-[#0C130C] sm:text-[42px]">
        ¿Qué sigue?
      </h1>
      <p className="mt-1.5 text-[14.5px] text-[#5A6257]">
        Elige cuánto quieres profundizar en tu estrategia territorial.
      </p>

      {/* 3 Option Cards */}
      <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Card 1: Top 5 */}
        <article className="flex flex-col justify-between rounded-[20px] border border-[#D4E3BF] bg-[#E6F0D9] p-6">
          <div>
            <p className="eyebrow-label text-[10px] text-[#41533B]">
              01 / COMPARAR
            </p>
            <h2 className="mt-2 text-[22px] font-extrabold tracking-[-0.02em] text-[#0C130C]">
              Top 5 · $99
            </h2>
            <p className="mt-2 text-[13.5px] leading-[1.5] text-[#4C5848]">
              Desbloquea las secciones 2–5 y compara su impacto junto con la
              sección gratis.
            </p>
          </div>
          <div className="mt-6">
            <Button
              variant="primary"
              size="md"
              fullWidth
              onClick={onUnlockTop5}
            >
              Desbloquear Top 5 <span aria-hidden="true">↗</span>
            </Button>
          </div>
        </article>

        {/* Card 2: Full Report */}
        <article className="flex flex-col justify-between rounded-[20px] border border-[#E1E5DD] bg-white p-6">
          <div>
            <p className="eyebrow-label text-[10px]">02 / PROFUNDIZAR</p>
            <h2 className="mt-2 text-[22px] font-extrabold tracking-[-0.02em] text-[#0C130C]">
              Reporte completo
            </h2>
            <p className="mt-2 text-[13.5px] leading-[1.5] text-[#5A6257]">
              Explora el territorio correspondiente a tu cargo y revisa la
              competencia directa.
            </p>
          </div>
          <div className="mt-6">
            <Button
              variant="secondary"
              size="md"
              fullWidth
              onClick={onViewReport}
            >
              Ver reporte <span aria-hidden="true">↗</span>
            </Button>
          </div>
        </article>

        {/* Card 3: 30 min Demo */}
        <article className="flex flex-col justify-between rounded-[20px] border border-[#E1E5DD] bg-white p-6">
          <div>
            <p className="eyebrow-label text-[10px]">03 / CONVERSAR</p>
            <h2 className="mt-2 text-[22px] font-extrabold tracking-[-0.02em] text-[#0C130C]">
              Demo de 30 minutos
            </h2>
            <p className="mt-2 text-[13.5px] leading-[1.5] text-[#5A6257]">
              Revisa cómo se interpreta el índice y qué cubren los datos con el
              equipo METRIX.
            </p>
          </div>
          <div className="mt-6">
            <Button
              variant="secondary"
              size="md"
              fullWidth
              onClick={onRequestDemo}
            >
              Solicitar demo <span aria-hidden="true">↗</span>
            </Button>
          </div>
        </article>
      </div>

      {/* Bottom full-width actions */}
      <div className="mt-4 flex flex-col gap-3">
        <Button
          variant="white"
          size="lg"
          fullWidth
          onClick={onCheckCompetition}
        >
          Consultar competencia directa
        </Button>
        <button
          type="button"
          onClick={onBackToFreeSection}
          className="w-full rounded-[12px] border border-[#E1E5DD] bg-white/80 py-3 text-[13px] font-semibold text-[#0C130C] transition-colors hover:bg-white"
        >
          Volver a la sección gratis
        </button>
      </div>
    </main>
  );
};
