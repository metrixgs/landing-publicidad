import React from 'react';
import { Button } from '../ui/Button';

interface CheckoutViewProps {
  onSimulatePayment: () => void;
  onCancel: () => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  onSimulatePayment,
  onCancel,
}) => {
  return (
    <main className="mx-auto max-w-[580px] px-4 py-10 sm:px-6 md:py-14">
      <p className="eyebrow-label">TOP 5 / PAGO SIMULADO</p>
      <h1 className="mt-2 text-[34px] font-extrabold tracking-[-0.03em] text-[#0C130C] sm:text-[40px]">
        Desbloquea el Top 5
      </h1>
      <p className="mt-1.5 text-[14.5px] text-[#5A6257]">
        Acceso a las secciones 2–5 para comparar todo el ranking.
      </p>

      <div className="mt-6 rounded-[20px] border border-[#E1E5DD] bg-white p-6 sm:p-7">
        <p className="eyebrow-label text-[10px]">TOTAL DE DEMOSTRACIÓN</p>
        <p className="mt-2 text-[42px] font-extrabold tracking-[-0.03em] text-[#0C130C]">
          $99 MXN
        </p>
        <p className="mt-2 text-[13px] text-[#5A6257]">
          No se realizará un cargo ni se pedirán datos bancarios.
        </p>

        <div className="mt-5">
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={onSimulatePayment}
          >
            Simular pago de $99 <span aria-hidden="true">↗</span>
          </Button>
        </div>
      </div>

      <div className="mt-3.5">
        <Button variant="white" size="lg" fullWidth onClick={onCancel}>
          Cancelar y volver
        </Button>
      </div>
    </main>
  );
};
