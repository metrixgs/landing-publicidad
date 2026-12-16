export type MediaType = 'lonas' | 'bardas';

export type AppView =
  | 'landing'
  | 'registration'
  | 'results-locked'
  | 'next-steps'
  | 'checkout'
  | 'results-unlocked'
  | 'full-report'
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
}
