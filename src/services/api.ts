import type {
  ApiSectionItem,
  MediaFormatInterest,
  OrderRecord,
  PaymentProvider,
  PaymentProviderInfo,
  RegistrationFormData,
  ReportProduct,
  UnlockedReportData,
} from '../types/metrix';

const API_BASE = (
  import.meta.env.VITE_API_URL || 'https://backendlandingtt.aiagents.lat/api/v1'
).replace(/\/$/, '');

async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message =
      (data as { message?: string; error?: string }).message ||
      (data as { error?: string }).error ||
      `Error HTTP ${response.status}`;
    throw new Error(message);
  }

  return data as T;
}

export interface CatalogResponse {
  products: ReportProduct[];
  payments: {
    sandbox_mode: boolean;
    providers: PaymentProviderInfo[];
  };
}

export function fetchCatalog(): Promise<CatalogResponse> {
  return apiRequest<CatalogResponse>('/catalog');
}

export function createLead(form: RegistrationFormData): Promise<{
  lead: { uuid: string; nombre: string; correo: string; whatsapp: string; formato_interes: MediaFormatInterest };
  free_section: ApiSectionItem | null;
}> {
  return apiRequest('/leads', {
    method: 'POST',
    body: JSON.stringify({
      nombre: form.nombre,
      rol: form.rol,
      partido: form.partido,
      cargo: form.cargo,
      territorio: form.territorio,
      formato_interes: form.formatoInteres,
      whatsapp: form.whatsapp,
      correo: form.correo,
      acepta_privacidad: form.aceptaPrivacidad,
    }),
  });
}

export const WHATSAPP_PERSONAL_NUMBER = '573022122724';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_PERSONAL_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function requestWhatsappPdf(
  leadUuid: string
): Promise<{ message: string; whatsapp_url?: string }> {
  return apiRequest(`/leads/${encodeURIComponent(leadUuid)}/whatsapp-pdf`, {
    method: 'POST',
  });
}

export function fetchSections(accessToken?: string | null): Promise<{
  paywall: {
    unlocked: boolean;
    full_report_unlocked: boolean;
    tier: string;
    order_number: string | null;
  };
  primary_section: ApiSectionItem | null;
  top5_pins: ApiSectionItem[];
  extended_sections: ApiSectionItem[];
}> {
  const query = accessToken ? `?access_token=${encodeURIComponent(accessToken)}` : '';
  return apiRequest(`/sections${query}`);
}

export function createCheckout(payload: {
  product_slug: string;
  payment_provider: PaymentProvider;
  lead_uuid?: string | null;
  customer_name: string;
  customer_email: string;
  customer_phone?: string;
  formato_interes?: MediaFormatInterest;
}): Promise<{ message: string; order: OrderRecord }> {
  return apiRequest('/checkout', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function fetchOrder(orderUuid: string): Promise<{ order: OrderRecord }> {
  return apiRequest(`/orders/${encodeURIComponent(orderUuid)}`);
}

export function simulateOrderPayment(orderUuid: string): Promise<{
  message: string;
  order: OrderRecord;
}> {
  return apiRequest(`/orders/${encodeURIComponent(orderUuid)}/simulate-pay`, {
    method: 'POST',
  });
}

export function fetchUnlockedReport(accessToken: string): Promise<UnlockedReportData> {
  return apiRequest(`/reports/${encodeURIComponent(accessToken)}`);
}

export function createDemoBooking(payload: {
  lead_uuid?: string | null;
  customer_name?: string;
  customer_email?: string;
  customer_phone?: string;
  slot_label: string;
  include_competition: boolean;
  formato_interes: MediaFormatInterest;
}): Promise<{ message: string; booking: { uuid: string; slot_label: string; status: string } }> {
  return apiRequest('/demos', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
