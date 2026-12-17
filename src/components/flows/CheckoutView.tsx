import React, { useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  ExternalLink,
  Loader2,
  Receipt,
  RefreshCw,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import type {
  MediaFormatInterest,
  OrderRecord,
  PaymentProvider,
  ReportProduct,
} from '../../types/metrix';
import {
  createCheckout,
  fetchOrder,
  simulateOrderPayment,
} from '../../services/api';
import { Button } from '../ui/Button';

interface CheckoutViewProps {
  products: ReportProduct[];
  selectedProduct: ReportProduct;
  onSelectProduct: (product: ReportProduct) => void;
  leadUuid: string | null;
  defaultName: string;
  defaultEmail: string;
  defaultPhone: string;
  formatoInteres: MediaFormatInterest;
  onPaymentUnlocked: (order: OrderRecord) => void;
  onCancel: () => void;
}

const PROVIDERS: {
  id: PaymentProvider;
  title: string;
  subtitle: string;
  badge: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  {
    id: 'stripe',
    title: 'Stripe',
    subtitle: 'Tarjeta de crédito o débito (Visa, Mastercard, AMEX)',
    badge: 'Instantáneo',
    icon: CreditCard,
  },
  {
    id: 'mercadopago',
    title: 'Mercado Pago',
    subtitle: 'Saldo Mercado Pago, tarjetas y transferencia SPEI',
    badge: 'MXN',
    icon: Wallet,
  },
  {
    id: 'oxxo',
    title: 'OXXO Pay',
    subtitle: 'Genera referencia y paga en efectivo en cualquier OXXO',
    badge: '72 h',
    icon: Receipt,
  },
];

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  products,
  selectedProduct,
  onSelectProduct,
  leadUuid,
  defaultName,
  defaultEmail,
  defaultPhone,
  formatoInteres,
  onPaymentUnlocked,
  onCancel,
}) => {
  const [provider, setProvider] = useState<PaymentProvider>('stripe');
  const [customerName, setCustomerName] = useState(defaultName);
  const [customerEmail, setCustomerEmail] = useState(defaultEmail);
  const [customerPhone, setCustomerPhone] = useState(defaultPhone);

  const [submitting, setSubmitting] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeOrder, setActiveOrder] = useState<OrderRecord | null>(null);

  const handleCreateOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!customerName.trim() || !customerEmail.trim()) {
      setError('Ingresa tu nombre y correo electrónico para continuar.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await createCheckout({
        product_slug: selectedProduct.slug,
        payment_provider: provider,
        lead_uuid: leadUuid,
        customer_name: customerName.trim(),
        customer_email: customerEmail.trim(),
        customer_phone: customerPhone.trim() || undefined,
        formato_interes: formatoInteres,
      });

      const order = res.order;
      setActiveOrder(order);

      // Live Stripe / Mercado Pago Checkout redirect
      if (!order.is_sandbox && order.checkout_url && order.payment_provider !== 'oxxo') {
        window.location.href = order.checkout_url;
        return;
      }

      if (order.is_paid && order.access_token) {
        onPaymentUnlocked(order);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'No se pudo iniciar el pago.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCheckStatus = async () => {
    if (!activeOrder) return;
    setVerifying(true);
    setError(null);
    try {
      const res = await fetchOrder(activeOrder.uuid);
      setActiveOrder(res.order);
      if (res.order.is_paid && res.order.access_token) {
        onPaymentUnlocked(res.order);
      } else {
        setError(
          'El pago aún está pendiente de confirmación. En cuanto se acredite, tu reporte se desbloqueará automáticamente.'
        );
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Error consultando la orden.'
      );
    } finally {
      setVerifying(false);
    }
  };

  const handleSandboxConfirm = async () => {
    if (!activeOrder) return;
    setVerifying(true);
    setError(null);
    try {
      const res = await simulateOrderPayment(activeOrder.uuid);
      setActiveOrder(res.order);
      if (res.order.is_paid && res.order.access_token) {
        onPaymentUnlocked(res.order);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudo confirmar el pago de prueba.'
      );
    } finally {
      setVerifying(false);
    }
  };

  const inputClass =
    'mt-1.5 w-full rounded-[10px] border border-[#E1E5DD] bg-[#F2F4EF] px-3.5 py-2.5 text-[13.5px] font-medium text-[#0C130C] placeholder:text-[#868E83] focus:border-[#7AC11E] focus:bg-white focus:outline-none';

  return (
    <main className="mx-auto max-w-[780px] px-4 py-10 sm:px-6 md:py-12">
      <p className="eyebrow-label">PAYWALL METRIX / ADQUIRIR REPORTE</p>
      <h1 className="mt-2 text-[32px] font-extrabold tracking-[-0.03em] text-[#0C130C] sm:text-[40px]">
        Desbloquea tu reporte territorial
      </h1>
      <p className="mt-1.5 text-[14.5px] text-[#5A6257]">
        Elige tu plan y completa el pago con Stripe, Mercado Pago o efectivo en
        OXXO.
      </p>

      {/* Active Order / OXXO Voucher / Sandbox Confirmation Card */}
      {activeOrder ? (
        <section className="mt-6 rounded-[20px] border border-[#D4E3BF] bg-white p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="eyebrow-label text-[#386B1A]">
              ORDEN {activeOrder.order_number}
            </span>
            <span className="rounded-full bg-[#E6F0D9] px-3 py-1 text-[11px] font-bold text-[#2A4A17]">
              {activeOrder.payment_provider === 'oxxo'
                ? 'Esperando pago OXXO'
                : 'Orden generada'}
            </span>
          </div>

          <h2 className="mt-2 text-[24px] font-extrabold text-[#0C130C]">
            {activeOrder.product?.name ?? selectedProduct.name} · $
            {activeOrder.amount_mxn.toLocaleString('es-MX')} MXN
          </h2>

          {activeOrder.oxxo && (
            <div className="mt-5 rounded-[16px] border border-dashed border-[#7AC11E] bg-[#F4F8EE] p-5">
              <p className="eyebrow-label text-[10px] text-[#38532B]">
                REFERENCIA OXXO PAY
              </p>
              <p className="mt-2 font-mono text-[24px] font-extrabold tracking-[0.12em] text-[#0C130C] sm:text-[28px]">
                {activeOrder.oxxo.reference}
              </p>
              <p className="mt-1.5 text-[12.5px] text-[#4C5848]">
                Presenta esta referencia en caja de cualquier tienda OXXO. Al
                acreditarse el pago, tu reporte se desbloquea automáticamente.
              </p>
              {activeOrder.oxxo.voucher_url && (
                <a
                  href={activeOrder.oxxo.voucher_url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-bold text-[#2A4A17] underline"
                >
                  Abrir ficha OXXO imprimible
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          )}

          {activeOrder.checkout_url && activeOrder.payment_provider !== 'oxxo' && (
            <div className="mt-4">
              <a
                href={activeOrder.checkout_url}
                className="inline-flex w-full items-center justify-center gap-2 rounded-[12px] bg-[#7AC11E] px-5 py-3 text-[14px] font-bold text-[#0C130C]"
              >
                Ir a pagar en{' '}
                {activeOrder.payment_provider === 'stripe'
                  ? 'Stripe'
                  : 'Mercado Pago'}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          )}

          {activeOrder.is_sandbox && (
            <div className="mt-5 rounded-[14px] border border-[#E1E5DD] bg-[#F2F4EF] p-4">
              <p className="text-[12.5px] font-semibold text-[#273126]">
                Modo de pruebas (Sandbox) activo mientras se configuran las
                llaves productivas de{' '}
                <span className="uppercase">{activeOrder.payment_provider}</span>
                . Puedes confirmar este pago ahora para probar el desbloqueo
                real del reporte desde PostgreSQL.
              </p>
              <div className="mt-3">
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  disabled={verifying}
                  onClick={handleSandboxConfirm}
                >
                  {verifying ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4" />
                  )}
                  Confirmar pago (Sandbox) y desbloquear reporte
                </Button>
              </div>
            </div>
          )}

          {error && (
            <div className="mt-4 rounded-[12px] border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-[12.5px] font-medium text-amber-800">
              {error}
            </div>
          )}

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <Button
              variant="secondary"
              size="md"
              fullWidth
              disabled={verifying}
              onClick={handleCheckStatus}
            >
              <RefreshCw
                className={`h-4 w-4 ${verifying ? 'animate-spin' : ''}`}
              />
              Verificar estado del pago
            </Button>
            <Button
              variant="white"
              size="md"
              fullWidth
              onClick={() => {
                setActiveOrder(null);
                setError(null);
              }}
            >
              Cambiar método o plan
            </Button>
          </div>
        </section>
      ) : (
        <form onSubmit={handleCreateOrder} className="mt-6 space-y-5">
          {/* Step 1: Select Report Product */}
          <div className="rounded-[20px] border border-[#E1E5DD] bg-white p-5 sm:p-6">
            <p className="eyebrow-label text-[10px]">1 / ELIGE TU REPORTE</p>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {products.map((product) => {
                const selected = product.slug === selectedProduct.slug;
                return (
                  <button
                    key={product.slug}
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className={`rounded-[14px] border p-4 text-left transition-colors ${
                      selected
                        ? 'border-[#7AC11E] bg-[#EEF5E4]'
                        : 'border-[#E1E5DD] bg-[#F7F9F5] hover:border-[#C7D0BF]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[13.5px] font-extrabold text-[#0C130C]">
                        {product.name}
                      </span>
                      <span className="shrink-0 font-mono text-[13px] font-extrabold text-[#2A4A17]">
                        {product.price_formatted}
                      </span>
                    </div>
                    <p className="mt-1 text-[12px] leading-snug text-[#5A6257]">
                      {product.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Customer Details */}
          <div className="rounded-[20px] border border-[#E1E5DD] bg-white p-5 sm:p-6">
            <p className="eyebrow-label text-[10px]">
              2 / DATOS PARA ENTREGA DEL REPORTE
            </p>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="pay-name"
                  className="block text-[12px] font-bold text-[#0C130C]"
                >
                  Nombre completo
                </label>
                <input
                  id="pay-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Tu nombre"
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor="pay-email"
                  className="block text-[12px] font-bold text-[#0C130C]"
                >
                  Correo electrónico
                </label>
                <input
                  id="pay-email"
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="correo@ejemplo.com"
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="pay-phone"
                  className="block text-[12px] font-bold text-[#0C130C]"
                >
                  WhatsApp (opcional)
                </label>
                <input
                  id="pay-phone"
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="442 000 0000"
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Step 3: Payment Provider */}
          <div className="rounded-[20px] border border-[#E1E5DD] bg-white p-5 sm:p-6">
            <p className="eyebrow-label text-[10px]">
              3 / MÉTODO DE PAGO (STRIPE · MERCADO PAGO · OXXO)
            </p>
            <div className="mt-3 space-y-2.5">
              {PROVIDERS.map((item) => {
                const Icon = item.icon;
                const active = provider === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setProvider(item.id)}
                    className={`flex w-full items-center justify-between gap-3 rounded-[14px] border p-4 text-left transition-colors ${
                      active
                        ? 'border-[#0C130C] bg-[#0C130C] text-white'
                        : 'border-[#E1E5DD] bg-[#F7F9F5] text-[#0C130C] hover:border-[#7AC11E]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] ${
                          active
                            ? 'bg-[#7AC11E] text-[#0C130C]'
                            : 'bg-white text-[#0C130C]'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-[14px] font-extrabold">
                          {item.title}
                        </p>
                        <p
                          className={`text-[12px] ${
                            active ? 'text-[#C8D0C4]' : 'text-[#5A6257]'
                          }`}
                        >
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[10.5px] font-bold ${
                        active
                          ? 'bg-white/15 text-[#C7F284]'
                          : 'bg-[#E6F0D9] text-[#2A4A17]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  </button>
                );
              })}
            </div>

            {error && (
              <div className="mt-4 rounded-[12px] border border-red-200 bg-red-50 px-3.5 py-2.5 text-[12.5px] font-medium text-red-700">
                {error}
              </div>
            )}

            <div className="mt-5 flex items-center justify-between border-t border-[#EAECE6] pt-4">
              <div>
                <p className="eyebrow-label text-[10px]">TOTAL A PAGAR</p>
                <p className="text-[28px] font-extrabold tracking-[-0.03em] text-[#0C130C]">
                  {selectedProduct.price_formatted}
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#4C5848]">
                <ShieldCheck className="h-4 w-4 text-[#386B1A]" />
                Pago cifrado SSL
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2.5">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                disabled={submitting}
              >
                {submitting
                  ? 'Procesando...'
                  : provider === 'oxxo'
                    ? `Generar ficha OXXO · ${selectedProduct.price_formatted}`
                    : `Pagar ${selectedProduct.price_formatted} con ${provider === 'stripe' ? 'Stripe' : 'Mercado Pago'}`}{' '}
                <span aria-hidden="true">↗</span>
              </Button>
              <Button
                type="button"
                variant="white"
                size="md"
                fullWidth
                onClick={onCancel}
              >
                Cancelar y volver
              </Button>
            </div>
          </div>
        </form>
      )}
    </main>
  );
};
