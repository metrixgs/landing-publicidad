import React from 'react';
import { REPORT_VARIANTS } from '../../data/mockData';
import type { ReportVariant } from '../../types/metrix';
import { Button } from '../ui/Button';

interface FullReportViewProps {
  variant: ReportVariant;
  onSwitchVariant: (next: ReportVariant) => void;
  onCheckCompetition: () => void;
  onReviewDemo: () => void;
}

export const FullReportView: React.FC<FullReportViewProps> = ({
  variant,
  onSwitchVariant,
  onCheckCompetition,
  onReviewDemo,
}) => {
  const data = REPORT_VARIANTS[variant];

  return (
    <main className="mx-auto max-w-[580px] px-4 py-10 sm:px-6 md:py-14">
      <p className="eyebrow-label">REPORTE TERRITORIAL / MUESTRA</p>
      <h1 className="mt-2 text-[34px] font-extrabold tracking-[-0.03em] text-[#0C130C] sm:text-[40px]">
        Reporte completo
      </h1>
      <p className="mt-1.5 text-[14.5px] text-[#5A6257]">
        El alcance cambia según tu cargo; los ejemplos son ficticios.
      </p>

      <div className="mt-6 rounded-[20px] border border-[#E1E5DD] bg-white p-6 sm:p-7">
        <p className="eyebrow-label text-[10px]">CARGO Y TERRITORIO</p>
        <h2 className="mt-2 text-[20px] font-extrabold tracking-[-0.015em] text-[#0C130C]">
          {data.title}
        </h2>
        <p className="mt-2 text-[13.5px] leading-relaxed text-[#5A6257]">
          {data.description}
        </p>

        <div className="mt-5 flex flex-col gap-2.5">
          <Button
            variant="secondary"
            size="lg"
            fullWidth
            onClick={onCheckCompetition}
          >
            ¿Hay competencia directa? <span aria-hidden="true">→</span>
          </Button>
          <Button variant="primary" size="lg" fullWidth onClick={onReviewDemo}>
            Revisar en una demo
          </Button>
        </div>
      </div>

      <div className="mt-3.5">
        <Button
          variant="white"
          size="lg"
          fullWidth
          onClick={() => onSwitchVariant(data.nextVariant)}
        >
          {data.switchLabel}
        </Button>
      </div>
    </main>
  );
};
