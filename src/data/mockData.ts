import type {
  FactorItem,
  GuidedTourStep,
  RegistrationFormData,
  ReportProduct,
  ReportVariant,
  SuggestedSegment,
  TopSectionPin,
} from '../types/metrix';

export const UNIFIED_HERO_COPY = {
  eyebrow: 'ÍNDICE DE IMPACTO PUBLICITARIO · LONAS Y BARDAS',
  headline: '¿Vas a instalar lonas o pintar bardas? Descubre en qué zonas rinden más.',
  subheadline:
    'Ubica las secciones con mayor potencial para tu publicidad exterior en Querétaro —tanto en lonas como en bardas— y decide con datos antes de invertir.',
};

export const FORMAT_BLOCKS = [
  {
    id: 'lonas' as const,
    eyebrow: 'BLOQUE 01 / LONAS',
    badge: 'Alta rotación · Cruceros y fachadas',
    title: 'Tienes cientos de lonas por colgar. ¿Sabes dónde rinden más?',
    description:
      'Detecta esquinas con alto flujo peatonal y vehicular, semáforos de espera prolongada y corredores comerciales donde cada lona multiplica su alcance.',
    metrics: [
      { label: 'Cobertura por punto', value: 'Radio 50 m' },
      { label: 'Ideal para', value: 'Despliegue ágil y rotación' },
    ],
    bullets: [
      'Tramos exactos sugeridos en avenidas y zonas comerciales',
      'Cálculo de exposición diaria y afinidad con tu público objetivo',
      'Evita zonas saturadas o de bajo retorno por pieza instalada',
    ],
    ctaLabel: 'Evaluar zonas para lonas',
  },
  {
    id: 'bardas' as const,
    eyebrow: 'BLOQUE 02 / BARDAS',
    badge: 'Presencia permanente · Avenidas y colonias',
    title: 'Tienes que pintar 200 bardas. ¿Ya sabes en qué zonas?',
    description:
      'Prioriza avenidas principales, accesos de colonias y corredores de tránsito diario para que cada barda genere recordación sostenida durante toda la campaña.',
    metrics: [
      { label: 'Alcance estimado', value: 'Hasta 18,400/día' },
      { label: 'Ideal para', value: 'Permanencia territorial' },
    ],
    bullets: [
      'Ranking de secciones con mayor rentabilidad por peso invertido',
      'Distribución inteligente para paquetes de 50, 100 o 200+ bardas',
      'Comparativo territorial para Presidencia Municipal o Diputación',
    ],
    ctaLabel: 'Evaluar zonas para bardas',
  },
];

export const FACTORS: FactorItem[] = [
  {
    code: '01 / FACTOR',
    title: 'Exposición',
    description: 'Cuántas personas pasan cerca y pueden ver tu lona o barda cada día.',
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

export const FALLBACK_PRODUCTS: ReportProduct[] = [
  {
    id: 1,
    slug: 'top-5',
    name: 'Top 5 Secciones de Impacto',
    eyebrow: '01 / COMPARAR',
    tier: 'top5',
    description:
      'Desbloquea las secciones 2–5 en el mapa interactivo y compara su potencial para lonas y bardas junto con tu sección gratuita.',
    features: [
      'Acceso inmediato a las secciones #2, #3, #4 y #5 en el mapa',
      'Desglose de Exposición, Afinidad y Rentabilidad por sección',
      'Tramos sugeridos con radio de 50 m para lonas y bardas',
    ],
    price_cents: 9900,
    price_mxn: 99,
    price_formatted: '$99 MXN',
    currency: 'MXN',
    is_featured: true,
  },
  {
    id: 2,
    slug: 'reporte-completo-distrital',
    name: 'Reporte Completo · Diputación Local',
    eyebrow: '02 / DISTRITAL',
    tier: 'full_distrital',
    description:
      'Ranking territorial completo para tu distrito en Querétaro con estrategia diferenciada para instalación de lonas y pinta de bardas.',
    features: [
      'Top secciones priorizadas con puntaje METRIX (0–100)',
      'Plan táctico por bloque: lonas y bardas por corredor',
      'Reporte ejecutivo descargable (PDF / HTML imprimible)',
    ],
    price_cents: 99000,
    price_mxn: 990,
    price_formatted: '$990 MXN',
    currency: 'MXN',
    is_featured: false,
  },
  {
    id: 3,
    slug: 'reporte-completo-municipal',
    name: 'Reporte Completo · Presidencia Municipal',
    eyebrow: '03 / MUNICIPAL',
    tier: 'full_municipal',
    description:
      'Cobertura integral del municipio de Querétaro con priorización de avenidas, colonias y asignación óptima entre lonas y bardas.',
    features: [
      'Ranking completo de secciones prioritarias del municipio',
      'Mapa de impacto desbloqueado con corredores principales',
      'Recomendación combinada de lonas + bardas + PDF descargable',
    ],
    price_cents: 149000,
    price_mxn: 1490,
    price_formatted: '$1,490 MXN',
    currency: 'MXN',
    is_featured: false,
  },
  {
    id: 4,
    slug: 'reporte-competencia',
    name: 'Reporte Integral + Competencia Directa',
    eyebrow: '04 / ESTRATÉGICO',
    tier: 'full_competencia',
    description:
      'Incluye el reporte territorial completo más diagnóstico de saturación visual y presencia de competencia directa en lonas y bardas.',
    features: [
      'Todo el Reporte Completo Municipal y Distrital',
      'Mapa de saturación y espacios disponibles frente a competencia',
      'Descarga inmediata + acompañamiento con analista METRIX',
    ],
    price_cents: 249000,
    price_mxn: 2490,
    price_formatted: '$2,490 MXN',
    currency: 'MXN',
    is_featured: false,
  },
];

export const GUIDED_TOUR_STEPS: GuidedTourStep[] = [
  {
    timeRange: 'METRIX / 00:00 – 00:40',
    title: '01 / Registro',
    description:
      'Elige tu cargo, territorio y si planeas desplegar lonas, bardas o ambos formatos.',
    ctaLabel: 'Siguiente paso →',
  },
  {
    timeRange: 'METRIX / 00:13 – 00:40',
    title: '02 / Visor',
    description:
      'Explora la sección 0536 gratis y consulta tramos sugeridos con desglose del índice.',
    ctaLabel: 'Siguiente paso →',
  },
  {
    timeRange: 'METRIX / 00:27 – 00:40',
    title: '03 / Paywall y Reporte',
    description:
      'Si deseas profundizar, desbloquea el Top 5 o adquiere el reporte completo con Stripe, Mercado Pago u OXXO.',
    ctaLabel: 'Empezar el registro →',
  },
];

export const EMPTY_REGISTRATION: RegistrationFormData = {
  nombre: '',
  rol: '',
  partido: '',
  cargo: '',
  territorio: '',
  formatoInteres: 'ambos',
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
  formatoInteres: 'ambos',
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
  'Diputación federal': [
    'Distrito Federal 03 · Querétaro',
    'Distrito Federal 04 · Querétaro',
  ],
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
      detail: 'A la altura de Ezequiel Montes · 8 lonas · Radio 50\u00A0m',
    },
    {
      street: 'Av. 5 de Febrero',
      detail: 'A la altura de Av. Zaragoza · 6 bardas · Radio 50\u00A0m',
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
    productSlug: string;
    title: string;
    priceLabel: string;
    description: string;
    switchLabel: string;
    nextVariant: ReportVariant;
  }
> = {
  presidencia: {
    productSlug: 'reporte-completo-municipal',
    title: 'Presidencia municipal · Querétaro',
    priceLabel: '$1,490 MXN',
    description:
      'Incluye ranking territorial completo, mapas de impacto para lonas y bardas y tramos sugeridos con cobertura estimada.',
    switchLabel: 'Ver ejemplo de diputación local',
    nextVariant: 'diputacion',
  },
  diputacion: {
    productSlug: 'reporte-completo-distrital',
    title: 'Diputación local · Distrito 04',
    priceLabel: '$990 MXN',
    description:
      'Incluye ranking territorial distrital, estrategia diferenciada por bloque (lonas y bardas) y PDF descargable.',
    switchLabel: 'Ver ejemplo de presidencia municipal',
    nextVariant: 'presidencia',
  },
};

export const DEMO_SLOTS = ['Martes · 11:00 h', 'Jueves · 16:00 h'];
