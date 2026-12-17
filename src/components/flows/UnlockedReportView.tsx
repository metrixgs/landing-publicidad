import React from 'react';
import { Download, Layers, MapPin, Paintbrush } from 'lucide-react';
import type { UnlockedReportData } from '../../types/metrix';
import { Button } from '../ui/Button';

interface UnlockedReportViewProps {
  data: UnlockedReportData;
  onOpenMap: () => void;
  onRequestDemo: () => void;
}

export const UnlockedReportView: React.FC<UnlockedReportViewProps> = ({
  data,
  onOpenMap,
  onRequestDemo,
}) => {
  const { order, report } = data;

  return (
    <main className="mx-auto max-w-[1060px] px-4 py-10 sm:px-6 md:py-12">
      <div className="rounded-[22px] border border-[#D4E3BF] bg-[#E8F1DC] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="eyebrow-label text-[#2E5218]">
            ✓ REPORTE DESBLOQUEADO · ORDEN {order.order_number}
          </p>
          <span className="rounded-full bg-[#0C130C] px-3 py-1 text-[11px] font-bold text-[#C7F284]">
            Pagado vía {order.payment_provider.toUpperCase()}
          </span>
        </div>

        <h1 className="mt-2.5 text-[30px] font-extrabold tracking-[-0.03em] text-[#0C130C] sm:text-[38px]">
          {report.title}
        </h1>
        <p className="mt-1.5 text-[14.5px] text-[#41533B]">
          Preparado para <strong>{order.customer_name}</strong> · Incluye
          recomendaciones diferenciadas por bloque para{' '}
          <strong>Lonas</strong> y <strong>Bardas</strong>.
        </p>

        {/* KPIs */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-[14px] bg-white/90 p-4">
            <p className="eyebrow-label text-[10px]">SECCIONES DESBLOQUEADAS</p>
            <p className="mt-1 text-[28px] font-extrabold text-[#0C130C]">
              {report.summary.total_sections}
            </p>
          </div>
          <div className="rounded-[14px] bg-white/90 p-4">
            <p className="eyebrow-label text-[10px]">ALCANCE DIARIO TOTAL</p>
            <p className="mt-1 text-[28px] font-extrabold text-[#0C130C]">
              {report.summary.total_daily_reach.toLocaleString('es-MX')}
            </p>
          </div>
          <div className="rounded-[14px] bg-white/90 p-4">
            <p className="eyebrow-label text-[10px]">ÍNDICE PROMEDIO METRIX</p>
            <p className="mt-1 text-[28px] font-extrabold text-[#386B1A]">
              {report.summary.avg_score}/100
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={report.download_url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#7AC11E] px-6 py-3 text-[13.5px] font-bold text-[#0C130C] transition-colors hover:bg-[#6cb016]"
          >
            <Download className="h-4 w-4" />
            Descargar / Imprimir PDF
          </a>
          <Button variant="secondary" size="md" onClick={onOpenMap}>
            <MapPin className="h-4 w-4" />
            Explorar en el mapa Top 5
          </Button>
          <Button variant="white" size="md" onClick={onRequestDemo}>
            Agendar revisión con analista
          </Button>
        </div>
      </div>

      {/* Sections list with Lonas & Bardas recommendations */}
      <section className="mt-8 space-y-4">
        {report.sections.map((section) => (
          <article
            key={section.section_code}
            className="rounded-[18px] border border-[#E1E5DD] bg-white p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="eyebrow-label text-[10px]">
                  N.º {section.rank} · {section.territory}
                </p>
                <h2 className="mt-1 text-[22px] font-extrabold text-[#0C130C]">
                  {section.label}
                </h2>
              </div>
              <div className="text-right">
                <p className="text-[20px] font-extrabold text-[#386B1A]">
                  {section.score}/100 · {section.status}
                </p>
                <p className="text-[12.5px] font-semibold text-[#5A6257]">
                  {section.daily_people_label}
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="rounded-[14px] bg-[#EEF5E4] p-4">
                <p className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#2E5218]">
                  <Layers className="h-3.5 w-3.5" />
                  Bloque Lonas
                </p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#273126]">
                  {section.lonas_recommendation}
                </p>
              </div>
              <div className="rounded-[14px] bg-[#F2F4EF] p-4">
                <p className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#0C130C]">
                  <Paintbrush className="h-3.5 w-3.5" />
                  Bloque Bardas
                </p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#273126]">
                  {section.bardas_recommendation}
                </p>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
};
