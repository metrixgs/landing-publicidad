import React from 'react';
import { Button } from '../ui/Button';

interface CompetitionViewProps {
  onSelectYes: () => void;
  onSelectNo: () => void;
  onBackToNextSteps: () => void;
}

export const CompetitionView: React.FC<CompetitionViewProps> = ({
  onSelectYes,
  onSelectNo,
  onBackToNextSteps,
}) => {
  return (
    <main className="mx-auto max-w-[580px] px-4 py-12 sm:px-6 md:py-16">
      <p className="eyebrow-label">REPORTE / CONTEXTO COMPETITIVO</p>
      <h1 className="mt-2 text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0C130C] sm:text-[42px]">
        ¿Tienes competencia directa?
      </h1>
      <p className="mt-2.5 text-[14.5px] text-[#5A6257]">
        Esta respuesta ayuda a enfocar la conversación sobre tu territorio.
      </p>

      <div className="mt-6 flex flex-col gap-3">
        <Button variant="primary" size="lg" fullWidth onClick={onSelectYes}>
          Sí, quiero revisar la competencia
        </Button>
        <Button variant="white" size="lg" fullWidth onClick={onSelectNo}>
          No / Aún no lo sé
        </Button>
      </div>

      <div className="mt-5 text-center">
        <button
          type="button"
          onClick={onBackToNextSteps}
          className="text-[13px] font-bold text-[#0C130C] transition-opacity hover:opacity-70"
        >
          Volver a ¿Qué sigue?
        </button>
      </div>
    </main>
  );
};
