import React from 'react';
import { Check, Layers, Paintbrush } from 'lucide-react';
import { FORMAT_BLOCKS } from '../../data/mockData';
import type { MediaFormatInterest } from '../../types/metrix';
import { Button } from '../ui/Button';

interface FormatsSectionProps {
  onSelectFormat: (format: MediaFormatInterest) => void;
}

export const FormatsSection: React.FC<FormatsSectionProps> = ({
  onSelectFormat,
}) => {
  return (
    <section
      id="formatos"
      className="mx-auto max-w-[1160px] scroll-mt-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="border-t border-[#E1E5DD] py-12 md:py-16">
        <div className="max-w-[680px]">
          <p className="eyebrow-label">01 / FORMATOS DE PUBLICIDAD EXTERIOR</p>
          <h2 className="mt-2.5 text-[30px] font-extrabold tracking-[-0.025em] text-[#0C130C] sm:text-[36px]">
            Un mismo índice, dos bloques para tu estrategia.
          </h2>
          <p className="mt-2.5 text-[14.5px] leading-[1.55] text-[#5A6257]">
            Ya sea que despliegues lonas de alta rotación o pintes cientos de
            bardas en corredores estratégicos, METRIX evalúa cada sección de
            Querétaro para maximizar tu retorno.
          </p>
        </div>

        {/* Two Format Blocks Side by Side */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {FORMAT_BLOCKS.map((block) => {
            const isLonas = block.id === 'lonas';
            const Icon = isLonas ? Layers : Paintbrush;

            return (
              <article
                key={block.id}
                id={`bloque-${block.id}`}
                className={`flex flex-col justify-between rounded-[22px] border p-6 sm:p-7 transition-colors ${
                  isLonas
                    ? 'border-[#D4E3BF] bg-[#E8F1DC]'
                    : 'border-[#E1E5DD] bg-white'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="eyebrow-label text-[10.5px]">
                      {block.eyebrow}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${
                        isLonas
                          ? 'bg-white/90 text-[#2E5218]'
                          : 'bg-[#EFF2EB] text-[#0C130C]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {block.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 text-[22px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#0C130C] sm:text-[25px]">
                    {block.title}
                  </h3>

                  <p className="mt-3 text-[14px] leading-[1.55] text-[#4C5848]">
                    {block.description}
                  </p>

                  {/* Mini metrics */}
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {block.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className={`rounded-[12px] px-3.5 py-2.5 ${
                          isLonas ? 'bg-white/80' : 'bg-[#F2F4EF]'
                        }`}
                      >
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#5A6257]">
                          {metric.label}
                        </p>
                        <p className="mt-0.5 text-[14px] font-extrabold text-[#0C130C]">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Bullet points */}
                  <ul className="mt-5 space-y-2.5">
                    {block.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-[13.5px] leading-snug text-[#273126]"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#7AC11E] text-[#0C130C]">
                          <Check className="h-3 w-3 stroke-[2.8]" />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <Button
                    variant={isLonas ? 'primary' : 'secondary'}
                    size="lg"
                    fullWidth
                    onClick={() => onSelectFormat(block.id)}
                  >
                    {block.ctaLabel} <span aria-hidden="true">↗</span>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Combined campaign banner */}
        <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-[18px] border border-[#E1E5DD] bg-white px-6 py-5 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow-label text-[10px]">
              ESTRATEGIA MIXTA · LONAS + BARDAS
            </p>
            <p className="mt-1 text-[15px] font-extrabold text-[#0C130C]">
              ¿Planeas combinar lonas y bardas en el mismo territorio?
            </p>
            <p className="mt-0.5 text-[13px] text-[#5A6257]">
              Genera un diagnóstico unificado con recomendaciones diferenciadas
              por corredor vial.
            </p>
          </div>
          <Button
            variant="primary"
            size="md"
            onClick={() => onSelectFormat('ambos')}
            className="shrink-0"
          >
            Evaluar ambos formatos <span aria-hidden="true">↗</span>
          </Button>
        </div>
      </div>
    </section>
  );
};
