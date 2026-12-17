export type MediaType = 'lonas' | 'bardas';

export type MediaFormatInterest = 'lonas' | 'bardas' | 'ambos';

export type PaymentProvider = 'stripe' | 'mercadopago' | 'oxxo';

export type AppView =
  | 'landing'
  | 'registration'
  | 'results-locked'
  | 'next-steps'
  | 'checkout'
  | 'results-unlocked'
  | 'full-report'
  | 'unlocked-report'
  | 'competition'
  | 'demo-booking'
  | 'demo-confirmed';

export type ReportVariant = 'presidencia' | 'diputacion';

export interface RegistrationFormData {
  nombre: string;
  rol: string;
  partido: string;
  cargo: string;
  territorio: string;
  formatoInteres: MediaFormatInterest;
  whatsapp: string;
  correo: string;
  aceptaPrivacidad: boolean;
}

export interface FactorItem {
  code: string;
  title: string;
  description: string;
}

export interface GuidedTourStep {
  timeRange: string;
  title: string;
  description: string;
  ctaLabel: string;
}

export interface SuggestedSegment {
  street: string;
  detail: string;
}

export interface TopSectionPin {
  rank: number;
  sectionCode: string;
  score: number;
  dailyPeople: string;
  sampleSegment: string;
  x: number;
  y: number;
  lonasRecommendation?: string;
  bardasRecommendation?: string;
}

export interface ReportProduct {
  id: number;
  slug: string;
  name: string;
  eyebrow: string;
  tier: 'top5' | 'full_distrital' | 'full_municipal' | 'full_competencia';
  description: string;
  features: string[];
  price_cents: number;
  price_mxn: number;
  price_formatted: string;
  currency: string;
  is_featured: boolean;
}

export interface PaymentProviderInfo {
  id: PaymentProvider;
  name: string;
  badge: string;
  enabled: boolean;
  live: boolean;
}

export interface OrderRecord {
  uuid: string;
  order_number: string;
  status: string;
  is_paid: boolean;
  is_sandbox: boolean;
  payment_provider: PaymentProvider;
  payment_method: string;
  amount_cents: number;
  amount_mxn: number;
  currency: string;
  customer_name: string;
  customer_email: string;
  formato_interes: MediaFormatInterest;
  checkout_url: string | null;
  oxxo: {
    reference: string;
    voucher_url: string | null;
    expires_at: string | null;
  } | null;
  access_token: string | null;
  paid_at: string | null;
  product: ReportProduct | null;
}

export interface ApiSectionItem {
  rank: number;
  section_code: string;
  label: string;
  short_badge: string;
  cargo_scope: string;
  territory: string;
  score: number;
  status: string;
  daily_people: number;
  daily_people_label: string;
  sample_segment: string;
  breakdown: { label: string; value: number }[];
  suggested_segments: SuggestedSegment[];
  lonas_recommendation: string;
  bardas_recommendation: string;
  x: number;
  y: number;
  is_free: boolean;
  is_top5: boolean;
}

export interface UnlockedReportData {
  order: OrderRecord;
  report: {
    title: string;
    tier: string;
    formato_interes: MediaFormatInterest;
    includes_competition: boolean;
    generated_at: string;
    download_url: string;
    summary: {
      total_sections: number;
      total_daily_reach: number;
      avg_score: number;
    };
    sections: ApiSectionItem[];
  };
}
