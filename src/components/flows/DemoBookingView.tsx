import React from 'react';
import { DEMO_SLOTS } from '../../data/mockData';
import { buildWhatsAppUrl } from '../../services/api';
import { Button } from '../ui/Button';

interface DemoBookingViewProps {
  confirmed: boolean;
  loading?: boolean;
  includeCompetition: boolean;
  selectedSlot: string | null;
  onSelectSlot: (slot: string) => void;
  onBackToNextSteps: () => void;
  onBackToHome: () => void;
}

export const DemoBookingView: React.FC<DemoBookingViewProps> = ({
  confirmed,
  loading = false,
  includeCompetition,
  selectedSlot,
  onSelectSlot,
  onBackToNextSteps,
  onBackToHome,
}) => {
  if (confirmed) {
    return (
      <main className="mx-auto max-w-[580px] px-4 py-12 sm:px-6 md:py-16">
        <div className="rounded-[20px] border border-[#D4E3BF] bg-[#E6F0D9] p-7 sm:p-8">
          <p className="eyebrow-label text-[#38532B]">✓ SOLICITUD REGISTRADA</p>
          <h1 className="mt-2 text-[34px] font-extrabold tracking-[-0.03em] text-[#0C130C] sm:text-[40px]">
            Demo solicitada
          </h1>
          <p className="mt-2 text-[14px] leading-relaxed text-[#4C5848]">
            Tu solicitud de demo con el equipo METRIX
            {selectedSlot ? ` (${selectedSlot})` : ''} quedó guardada. Nos
            pondremos en contacto contigo para confirmar la sesión.
          </p>

          <div className="mt-6 flex flex-col gap-2.5">
            <a
              href={buildWhatsAppUrl(
                `Hola, acabo de solicitar una demo de 30 minutos en METRIX${selectedSlot ? ` (${selectedSlot})` : ''}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center rounded-full bg-[#0C130C] px-6 py-3.5 text-[14px] font-bold text-[#C7F284] transition-opacity hover:opacity-90"
            >
              Confirmar por WhatsApp <span aria-hidden="true" className="ml-1">↗</span>
            </a>
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={onBackToNextSteps}
            >
              Volver a ¿Qué sigue? <span aria-hidden="true">→</span>
            </Button>
            <Button variant="white" size="lg" fullWidth onClick={onBackToHome}>
              Volver al inicio
            </Button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[580px] px-4 py-12 sm:px-6 md:py-16">
      <p className="eyebrow-label">CONVERSACIÓN CON METRIX</p>
      <h1 className="mt-2 text-[34px] font-extrabold tracking-[-0.03em] text-[#0C130C] sm:text-[40px]">
        Demo de 30 minutos
      </h1>
      <p className="mt-1.5 text-[14.5px] text-[#5A6257]">
        {includeCompetition
          ? 'Revisa el mapa, el índice para lonas y bardas y el análisis de competencia directa para tu territorio.'
          : 'Revisa el mapa, el índice y la cobertura del reporte para tu cargo.'}
      </p>

      <div className="mt-6 rounded-[20px] border border-[#E1E5DD] bg-white p-6 sm:p-7">
        <p className="eyebrow-label text-[10px]">
          HORARIOS DISPONIBLES · HORA DE QUERÉTARO
        </p>
        <p className="mt-2 text-[14px] font-bold text-[#0C130C]">
          Elige un horario para agendar tu sesión con METRIX.
        </p>

        <div className="mt-4 flex flex-col gap-2.5">
          {DEMO_SLOTS.map((slot) => (
            <Button
              key={slot}
              variant="secondary"
              size="lg"
              fullWidth
              disabled={loading}
              onClick={() => onSelectSlot(slot)}
            >
              {loading ? 'Agendando...' : slot}
            </Button>
          ))}
        </div>
      </div>
    </main>
  );
};
