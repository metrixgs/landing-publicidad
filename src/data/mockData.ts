import type {
  FactorItem,
  GuidedTourStep,
  MediaType,
  RegistrationFormData,
  ReportVariant,
  SuggestedSegment,
  TopSectionPin,
} from '../types/metrix';

export const HERO_COPY: Record<
  MediaType,
  {
    headline: string;
    subheadline: string;
  }
> = {
  lonas: {
    headline: 'Tienes cientos de lonas por colgar. ¿Sabes dónde rinden más?',
    subheadline:
      'Ubica las secciones con mayor potencial para tu publicidad exterior en Querétaro. Decide con datos antes de invertir.',
  },
  bardas: {
    headline: 'Tienes que pintar 200 bardas. ¿Ya sabes en qué zonas?',
    subheadline:
      'Ubica las secciones con mayor potencial para tu publicidad exterior en Querétaro. Decide con datos antes de invertir.',
  },
};

export const FACTORS: FactorItem[] = [
  {
    code: '01 / FACTOR',
    title: 'Exposición',
    description: 'Cuántas personas pasan cerca y pueden ver la pieza.',
  },
  {
    code: '02 / FACTOR',
    title: 'Afinidad',
    description:
      'Qué tanto coincide el perfil de la zona con el público que buscas.',
  },
  {
    code: '03 / FACTOR',
    title: 'Rentabilidad',
    description:
      'Qué tanta visibilidad puedes obtener por cada peso invertido.',
  },
];

export const GUIDED_TOUR_STEPS: GuidedTourStep[] = [
  {
    timeRange: 'METRIX / 00:00 – 00:40',
    title: '01 / Registro',
    description:
      'Elige tu cargo y territorio. Puedes usar datos ficticios para probar el recorrido.',
    ctaLabel: 'Siguiente paso →',
  },
  {
    timeRange: 'METRIX / 00:13 – 00:40',
    title: '02 / Visor',
    description:
      'Explora la sección 0536 gratis y consulta dos tramos sugeridos.',
    ctaLabel: 'Siguiente paso →',
  },
  {
    timeRange: 'METRIX / 00:27 – 00:40',
    title: '03 / PDF',
    description:
      'Revisa una muestra del PDF que recibirías por WhatsApp.',
    ctaLabel: 'Empezar el registro →',
  },
];

export const EMPTY_REGISTRATION: RegistrationFormData = {
  nombre: '',
  rol: '',
  partido: '',
  cargo: '',
  territorio: '',
  whatsapp: '',
  correo: '',
  aceptaPrivacidad: false,
};

export const DEMO_REGISTRATION: RegistrationFormData = {
  nombre: 'Alex Rivera',
  rol: 'Coordinación de campaña',
  partido: 'Independiente',
  cargo: 'Presidencia municipal',
  territorio: 'Municipio de Querétaro',
  whatsapp: '442 000 0012',
  correo: 'alex@example.com',
  aceptaPrivacidad: true,
};

export const ROLE_OPTIONS = [
  'Coordinación de campaña',
  'Candidatura',
  'Estrategia y territorio',
  'Comunicación y medios',
  'Agencia / Consultoría',
];

export const PARTY_OPTIONS = [
  'Independiente',
  'PAN',
  'MORENA',
  'PRI',
  'Movimiento Ciudadano',
  'PVEM',
  'PT',
];

export const CARGO_OPTIONS = [
  'Presidencia municipal',
  'Diputación local',
  'Diputación federal',
  'Senaduría',
  'Gubernatura',
];

export const TERRITORIES_BY_CARGO: Record<string, string[]> = {
  'Presidencia municipal': [
    'Municipio de Querétaro',
    'Corregidora',
    'El Marqués',
    'San Juan del Río',
  ],
  'Diputación local': [
    'Distrito 01 · Querétaro',
    'Distrito 02 · Querétaro',
    'Distrito 03 · Querétaro',
    'Distrito 04 · Querétaro',
  ],
  'Diputación federal': ['Distrito Federal 03 · Querétaro', 'Distrito Federal 04 · Querétaro'],
  Senaduría: ['Estado de Querétaro'],
  Gubernatura: ['Estado de Querétaro'],
};

export const PRIMARY_SECTION = {
  code: 'Sección 0536',
  shortBadge: 'SECCIÓN 0536 · N.º 1',
  score: 96,
  status: 'Conquistar',
  dailyPeople: '18,400 personas al día',
  breakdown: [
    { label: 'Exposición', value: 98 },
    { label: 'Afinidad', value: 94 },
    { label: 'Rentabilidad', value: 96 },
  ],
  segments: [
    {
      street: 'Av. Universidad',
      detail: 'A la altura de Ezequiel Montes · 8 piezas · Radio 50\u00A0m',
    },
    {
      street: 'Av. 5 de Febrero',
      detail: 'A la altura de Av. Zaragoza · 6 piezas · Radio 50\u00A0m',
    },
  ] as SuggestedSegment[],
};

export const TOP_5_PINS: TopSectionPin[] = [
  {
    rank: 2,
    sectionCode: 'Sección 0481',
    score: 91,
    dailyPeople: '15,900 personas al día',
    sampleSegment: 'Av. Constituyentes · Radio 50 m.',
    x: 31.2,
    y: 36.8,
  },
  {
    rank: 3,
    sectionCode: 'Sección 0612',
    score: 88,
    dailyPeople: '14,250 personas al día',
    sampleSegment: 'Prol. Bernardo Quintana · Radio 50 m.',
    x: 66.2,
    y: 34.0,
  },
  {
    rank: 4,
    sectionCode: 'Sección 0479',
    score: 85,
    dailyPeople: '13,800 personas al día',
    sampleSegment: 'Av. Zaragoza · Radio 50 m.',
    x: 67.2,
    y: 59.5,
  },
  {
    rank: 5,
    sectionCode: 'Sección 0584',
    score: 82,
    dailyPeople: '12,600 personas al día',
    sampleSegment: 'Av. Tecnológico · Radio 50 m.',
    x: 30.6,
    y: 60.2,
  },
];

export const REPORT_VARIANTS: Record<
  ReportVariant,
  {
    title: string;
    description: string;
    switchLabel: string;
    nextVariant: ReportVariant;
  }
> = {
  presidencia: {
    title: 'Presidencia municipal · Querétaro',
    description:
      'Incluye ranking territorial, mapas de impacto y tramos sugeridos con cobertura estimada.',
    switchLabel: 'Ver ejemplo de diputación local',
    nextVariant: 'diputacion',
  },
  diputacion: {
    title: 'Diputación local · Distrito 04',
    description:
      'Incluye ranking territorial, mapas de impacto y tramos sugeridos con cobertura estimada.',
    switchLabel: 'Ver ejemplo de presidencia municipal',
    nextVariant: 'presidencia',
  },
};

export const DEMO_SLOTS = ['Martes · 11:00 h', 'Jueves · 16:00 h'];
