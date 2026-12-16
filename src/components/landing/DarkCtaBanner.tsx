import React from 'react';
import { Button } from '../ui/Button';

interface DarkCtaBannerProps {
  onAction: () => void;
}

export const DarkCtaBanner: React.FC<DarkCtaBannerProps> = ({ onAction }) => {
  return (
    <footer className="mx-auto max-w-[1160px] px-4 pb-24 pt-2 sm:px-6 md:pb-16 lg:px-8">
      <div className="rounded-[20px] bg-[#07100A] px-6 py-9 sm:px-8 md:px-10 md:py-11">
        <p className="font-mono text-[10.5px] font-semibold tracking-[0.08em] text-[#A2E635]">
          METRIX / QUERÉTARO
        </p>
        <h2 className="mt-2.5 text-[30px] font-extrabold tracking-[-0.025em] text-white sm:text-[38px]">
          Decide dónde aparecer.
        </h2>
        <p className="mt-2.5 max-w-[520px] text-[13px] leading-[1.55] text-[#9EA89D]">
          Datos ficticios para demostración. El índice estima exposición
          publicitaria; no promete votos.
        </p>

        <div className="mt-6">
          <Button
            variant="darkCta"
            size="lg"
            onClick={onAction}
            className="px-6 py-3 text-[13px]"
          >
            Conocer la sección con mayor impacto
          </Button>
        </div>
      </div>
    </footer>
  );
};
