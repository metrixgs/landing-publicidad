import React, { useState } from 'react';
import { GUIDED_TOUR_STEPS } from '../../data/mockData';
import { MetrixLogo } from '../ui/MetrixLogo';
import { Button } from '../ui/Button';

interface GuidedTourModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartRegistration: () => void;
}

export const GuidedTourModal: React.FC<GuidedTourModalProps> = ({
  isOpen,
  onClose,
  onStartRegistration,
}) => {
  // -1 = Intro ("Del registro al mapa"), 0..2 = Steps 01..03
  const [stepIndex, setStepIndex] = useState<number>(-1);

  if (!isOpen) return null;

  const handleClose = () => {
    setStepIndex(-1);
    onClose();
  };

  const handleSkipToRegistration = () => {
    setStepIndex(-1);
    onStartRegistration();
  };

  const currentStep = stepIndex >= 0 ? GUIDED_TOUR_STEPS[stepIndex] : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#07100A]/35 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guided-tour-title"
    >
      <div className="max-h-[92vh] w-full max-w-[660px] overflow-y-auto rounded-[24px] border border-[#E1E5DD] bg-[#F2F4F0] shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#E1E5DD] px-6 py-4">
          <MetrixLogo onClick={handleClose} />
          <Button variant="secondary" size="sm" onClick={handleClose}>
            <span aria-hidden="true">←</span> Volver
          </Button>
        </div>

        {/* Modal Body */}
        <div className="px-6 py-7 sm:px-8">
          <p className="eyebrow-label">VISTA GUIADA / 40 S</p>
          <h2
            id="guided-tour-title"
            className="mt-2 text-[28px] font-extrabold tracking-[-0.025em] text-[#0C130C] sm:text-[34px]"
          >
            Así funciona METRIX
          </h2>
          <p className="mt-1.5 text-[14px] text-[#5A6257]">
            De un registro breve a dos tramos sugeridos en Querétaro.
          </p>

          {/* Dark Interactive Stage */}
          <div className="mt-5 flex min-h-[290px] flex-col justify-center rounded-[20px] bg-[#07100A] px-7 py-10 sm:px-10">
            {currentStep === null ? (
              <div>
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.08em] text-[#A2E635]">
                  METRIX / GUÍA DE 40 SEGUNDOS
                </p>
                <h3 className="mt-2.5 text-[30px] font-extrabold tracking-[-0.025em] text-white sm:text-[36px]">
                  Del registro al mapa
                </h3>
                <p className="mt-3 font-mono text-[12px] tracking-[0.04em] text-[#9EA89D]">
                  01 Registro &nbsp;/&nbsp; 02 Visor &nbsp;/&nbsp; 03 PDF
                </p>
                <div className="mt-6">
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => setStepIndex(0)}
                    className="px-5 py-2.5"
                  >
                    <svg
                      width="11"
                      height="11"
                      viewBox="0 0 12 12"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M2.5 1.8L10 6L2.5 10.2V1.8Z"
                        stroke="#0A1408"
                        strokeWidth="1.4"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Iniciar guía
                  </Button>
                </div>
              </div>
            ) : (
              <div>
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.08em] text-[#A2E635]">
                  {currentStep.timeRange}
                </p>
                <h3 className="mt-2.5 text-[28px] font-extrabold tracking-[-0.025em] text-white sm:text-[34px]">
                  {currentStep.title}
                </h3>
                <p className="mt-2.5 max-w-[440px] text-[14px] leading-relaxed text-[#B8C2B7]">
                  {currentStep.description}
                </p>

                {/* Step progress dots */}
                <div className="mt-5 flex items-center gap-2">
                  {GUIDED_TOUR_STEPS.map((s, idx) => (
                    <button
                      key={s.title}
                      type="button"
                      onClick={() => setStepIndex(idx)}
                      aria-label={`Ir al paso ${idx + 1}`}
                      className={[
                        'h-1.5 rounded-full transition-all',
                        idx === stepIndex
                          ? 'w-8 bg-[#C8F56A]'
                          : 'w-2.5 bg-white/25 hover:bg-white/45',
                      ].join(' ')}
                    />
                  ))}
                </div>

                <div className="mt-6">
                  <Button
                    variant="darkCta"
                    size="md"
                    onClick={() => {
                      if (stepIndex < GUIDED_TOUR_STEPS.length - 1) {
                        setStepIndex(stepIndex + 1);
                      } else {
                        handleSkipToRegistration();
                      }
                    }}
                  >
                    {currentStep.ctaLabel}
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Skip Button */}
          <div className="mt-4">
            <Button
              variant="white"
              size="lg"
              fullWidth
              onClick={handleSkipToRegistration}
            >
              Saltar al registro <span aria-hidden="true">→</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
