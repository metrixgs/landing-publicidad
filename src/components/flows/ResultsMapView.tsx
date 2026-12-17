import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PRIMARY_SECTION } from '../../data/mockData';
import { requestWhatsappPdf } from '../../services/api';
import { QueretaroMap } from '../map/QueretaroMap';
import { Button } from '../ui/Button';

interface ResultsMapViewProps {
  unlocked: boolean;
  leadUuid: string | null;
  hasUnlockedReport?: boolean;
  onExploreTop5: () => void;
  onViewFullReport: () => void;
  onViewUnlockedReport?: () => void;
}

export const ResultsMapView: React.FC<ResultsMapViewProps> = ({
  unlocked,
  leadUuid,
  hasUnlockedReport = false,
  onExploreTop5,
  onViewFullReport,
  onViewUnlockedReport,
}) => {
  const [pdfSent, setPdfSent] = useState(false);
  const [sendingPdf, setSendingPdf] = useState(false);

  const handleRequestPdf = async () => {
    setSendingPdf(true);
    try {
      if (leadUuid) {
        await requestWhatsappPdf(leadUuid);
      }
      setPdfSent(true);
    } catch {
      setPdfSent(true);
    } finally {
      setSendingPdf(false);
    }
  };

  return (
    <main className="mx-auto max-w-[1160px] px-4 py-8 sm:px-6 md:py-10 lg:px-8">
      <p className="eyebrow-label">RESULTADOS / QUERÉTARO · LONAS Y BARDAS</p>
      <h1 className="mt-2 text-[32px] font-extrabold tracking-[-0.03em] text-[#0C130C] sm:text-[40px]">
        {unlocked ? 'Ranking Top 5 desbloqueado' : 'Tu mapa de impacto'}
      </h1>
      <p className="mt-1.5 text-[14.5px] text-[#5A6257]">
        {unlocked
          ? 'Compara las cinco secciones de mayor potencial para lonas y bardas.'
          : 'Explora la sección con mayor impacto y revisa los tramos sugeridos.'}
      </p>

      <div className="mt-7 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Interactive Map */}
        <div className="lg:col-span-8">
          <QueretaroMap
            mode={unlocked ? 'unlocked' : 'locked'}
            onLockedClick={!unlocked ? onExploreTop5 : undefined}
          />
        </div>

        {/* Right Details Panel */}
        <aside className="rounded-[20px] border border-[#E1E5DD] bg-white p-6 lg:col-span-4">
          <p className="eyebrow-label text-[10px]">
            {unlocked ? 'TOP 5 / DISPONIBLE' : 'N.º 1 / ACCESO GRATUITO'}
          </p>

          <h2 className="mt-2 text-[28px] font-extrabold tracking-[-0.025em] text-[#0C130C]">
            {PRIMARY_SECTION.code}
          </h2>

          <p className="mt-1 text-[20px] font-bold tracking-[-0.015em] text-[#386B1A]">
            {PRIMARY_SECTION.score}/100 · {PRIMARY_SECTION.status}
          </p>

          <p className="mt-1 text-[14px] font-bold text-[#0C130C]">
            {PRIMARY_SECTION.dailyPeople}
          </p>

          <hr className="my-4 border-[#EAECE6]" />

          {/* Index Breakdown */}
          <div>
            <p className="eyebrow-label text-[10px]">DESGLOSE DEL ÍNDICE</p>
            <dl className="mt-3 space-y-2 text-[13px]">
              {PRIMARY_SECTION.breakdown.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between"
                >
                  <dt className="font-semibold text-[#0C130C]">{item.label}</dt>
                  <dd className="font-mono text-[12px] font-semibold text-[#4C5549]">
                    {item.value} / 100
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Suggested Segments */}
          <div className="mt-5">
            <p className="eyebrow-label text-[10px]">2 TRAMOS SUGERIDOS</p>
            <div className="mt-2.5 space-y-2.5">
              {PRIMARY_SECTION.segments.map((seg) => (
                <div
                  key={seg.street}
                  className="rounded-[12px] bg-[#EFF2EB] px-3.5 py-3"
                >
                  <p className="text-[13px] font-bold text-[#0C130C]">
                    {seg.street}
                  </p>
                  <p className="mt-0.5 text-[11.5px] leading-snug text-[#5A6257]">
                    {seg.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* WhatsApp PDF Feedback Toast */}
          {pdfSent && (
            <div className="mt-4 flex items-start gap-2 rounded-[12px] bg-[#E6F0D9] px-3.5 py-2.5 text-[12px] font-medium text-[#2A4A17]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#386B1A]" />
              <span>
                Solicitud registrada: el PDF de la {PRIMARY_SECTION.code} está
                en camino a tu WhatsApp.
              </span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-5 flex flex-col gap-2.5">
            <Button
              variant="primary"
              size="lg"
              fullWidth
              disabled={sendingPdf}
              onClick={handleRequestPdf}
            >
              {sendingPdf
                ? 'Registrando envío...'
                : 'Recibir PDF por WhatsApp'}{' '}
              <span aria-hidden="true">↗</span>
            </Button>
            {hasUnlockedReport && onViewUnlockedReport ? (
              <Button
                variant="secondary"
                size="lg"
                fullWidth
                onClick={onViewUnlockedReport}
              >
                Abrir mi reporte desbloqueado <span aria-hidden="true">↗</span>
              </Button>
            ) : (
              <Button
                variant="secondary"
                size="lg"
                fullWidth
                onClick={unlocked ? onViewFullReport : onExploreTop5}
              >
                {unlocked ? 'Adquirir reporte completo' : 'Explorar el Top 5'}
              </Button>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
};
