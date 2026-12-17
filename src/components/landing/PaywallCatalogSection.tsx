import React from 'react';
import { Check, CreditCard, Lock, Receipt, Wallet } from 'lucide-react';
import type { ReportProduct } from '../../types/metrix';
import { Button } from '../ui/Button';

interface PaywallCatalogSectionProps {
  products: ReportProduct[];
  onSelectProduct: (product: ReportProduct) => void;
}

export const PaywallCatalogSection: React.FC<PaywallCatalogSectionProps> = ({
  products,
  onSelectProduct,
}) => {
  return (
    <section
      id="reportes"
      className="mx-auto max-w-[1160px] scroll-mt-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="border-t border-[#E1E5DD] py-12 md:py-16">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-[660px]">
            <p className="eyebrow-label">03 / PAYWALL DE REPORTES METRIX</p>
            <h2 className="mt-2.5 text-[30px] font-extrabold tracking-[-0.025em] text-[#0C130C] sm:text-[36px]">
              Adquiere el reporte completo cuando lo necesites.
            </h2>
            <p className="mt-2 text-[14.5px] leading-[1.55] text-[#5A6257]">
              Tu primera sección siempre es gratis. Si quieres desbloquear el
              Top 5 o descargar el reporte territorial completo para lonas y
              bardas, paga en línea de forma segura.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DDE2D8] bg-white px-3 py-1.5 text-[11.5px] font-bold text-[#0C130C]">
              <CreditCard className="h-3.5 w-3.5 text-[#386B1A]" />
              Stripe
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DDE2D8] bg-white px-3 py-1.5 text-[11.5px] font-bold text-[#0C130C]">
              <Wallet className="h-3.5 w-3.5 text-[#009EE3]" />
              Mercado Pago
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DDE2D8] bg-white px-3 py-1.5 text-[11.5px] font-bold text-[#0C130C]">
              <Receipt className="h-3.5 w-3.5 text-[#CC0000]" />
              OXXO Pay
            </span>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article
              key={product.slug}
              className={`flex flex-col justify-between rounded-[20px] border p-6 transition-colors ${
                product.is_featured
                  ? 'border-[#B9D98B] bg-[#E8F1DC]'
                  : 'border-[#E1E5DD] bg-white hover:border-[#CFD6C8]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="eyebrow-label text-[10px]">{product.eyebrow}</p>
                  {product.is_featured && (
                    <span className="rounded-full bg-[#0C130C] px-2.5 py-0.5 text-[10px] font-bold text-[#C7F284]">
                      Más elegido
                    </span>
                  )}
                </div>

                <h3 className="mt-2.5 text-[18px] font-extrabold leading-snug tracking-[-0.015em] text-[#0C130C]">
                  {product.name}
                </h3>

                <p className="mt-3 text-[30px] font-extrabold tracking-[-0.03em] text-[#0C130C]">
                  {product.price_formatted}
                </p>

                <p className="mt-2 text-[13px] leading-[1.5] text-[#5A6257]">
                  {product.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {product.features.slice(0, 3).map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-[12.5px] leading-snug text-[#273126]"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#386B1A]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <Button
                  variant={product.is_featured ? 'primary' : 'secondary'}
                  size="md"
                  fullWidth
                  onClick={() => onSelectProduct(product)}
                >
                  <Lock className="h-3.5 w-3.5" />
                  Adquirir reporte <span aria-hidden="true">↗</span>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
