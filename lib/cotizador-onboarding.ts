import {
  B2B_PRODUCT_LINES,
  ECUADOR_CITIES,
  QUOTE_SCENARIOS,
  getTierForQuantity,
  type B2BProductId,
  type QuoteScenarioId,
} from './gabriani-data';

/* ------------------------------------------------------------------ */
/* Onboarding vocabulary                                               */
/* ------------------------------------------------------------------ */

export type ActivityId = 'empresa' | 'hospitalidad' | 'institucion' | 'eventos' | 'otro';

export const ACTIVITIES: { id: ActivityId; label: string; example: string }[] = [
  { id: 'empresa', label: 'Empresa o corporativo', example: 'Banco, aseguradora, estudio jurídico' },
  { id: 'hospitalidad', label: 'Hotel o restaurante', example: 'Hotel boutique, cafetería, bar' },
  { id: 'institucion', label: 'Institución educativa o pública', example: 'Universidad, colegio, gremio' },
  { id: 'eventos', label: 'Agencia, eventos o turismo', example: 'Congresos, viajes de incentivo' },
  { id: 'otro', label: 'Otro tipo de negocio', example: 'Cuéntanos más en el paso 4' },
];

export type PriorityId = 'regalos' | 'servicio' | 'protocolo' | 'viaje' | 'equipo';

export interface PriorityOption {
  id: PriorityId;
  label: string;
  hint: string;
  scenarioId: QuoteScenarioId;
  productId: B2BProductId;
  /** Phrase the person sees: "Tu primer foco parece estar en …" */
  focus: string;
}

export const PRIORITIES: PriorityOption[] = [
  {
    id: 'regalos',
    label: 'Agradecer a clientes y directorio',
    hint: 'Regalos que se queden en el escritorio, no en un cajón.',
    scenarioId: 'directorio-regalos',
    productId: 'carpeta-directorio',
    focus: 'convertir un regalo corporativo en algo que tus clientes usen todos los días',
  },
  {
    id: 'servicio',
    label: 'Vestir la mesa y el servicio',
    hint: 'Cartas, portacuentas y piezas que aguanten el ritmo de sala.',
    scenarioId: 'hoteleria-gastronomia',
    productId: 'porta-menu',
    focus: 'que tu servicio se sienta a la altura de tu cocina, incluso en el turno más largo',
  },
  {
    id: 'protocolo',
    label: 'Ceremonias y protocolo',
    hint: 'Portatítulos y carpetas para los momentos solemnes.',
    scenarioId: 'graduacion-institucional',
    productId: 'portatitulo-solemne',
    focus: 'darle a tus ceremonias una pieza que la gente guarde durante años',
  },
  {
    id: 'viaje',
    label: 'Viajes, eventos y congresos',
    hint: 'Accesorios de viaje para socios, ponentes e invitados.',
    scenarioId: 'viaje-vip',
    productId: 'set-viaje-vip',
    focus: 'acompañar a tus invitados más allá del evento, con algo que viaje con ellos',
  },
  {
    id: 'equipo',
    label: 'Equipar a mi propio equipo',
    hint: 'Agendas y carpetas para el día a día de tu gente.',
    scenarioId: 'directorio-regalos',
    productId: 'agenda-ejecutiva',
    focus: 'que tu propio equipo lleve la marca con orgullo en cada reunión',
  },
];

export type VolumeRangeId = 'pocas' | 'medio' | 'alto' | 'muy-alto' | 'no-se';

export const VOLUME_RANGES: { id: VolumeRangeId; label: string; qty: number | null }[] = [
  { id: 'pocas', label: 'Menos de 50', qty: 30 },
  { id: 'medio', label: '50 a 149', qty: 100 },
  { id: 'alto', label: '150 a 499', qty: 250 },
  { id: 'muy-alto', label: '500 o más', qty: 500 },
  { id: 'no-se', label: 'Aún no lo sé', qty: null },
];

export type TimingId = 'este-mes' | 'trimestre' | 'sin-fecha';

export const TIMINGS: { id: TimingId; label: string }[] = [
  { id: 'este-mes', label: 'En las próximas 4 semanas' },
  { id: 'trimestre', label: 'En 1 a 3 meses' },
  { id: 'sin-fecha', label: 'Todavía sin fecha' },
];

export const CITIES = ECUADOR_CITIES;

export interface AttachedFileMeta {
  name: string;
  sizeKb: number;
  /** MIME type as reported by the browser. It is NOT proof of content. */
  declaredType: string;
}

export interface OnboardingAnswers {
  businessName: string;
  activity: ActivityId | null;
  city: string;
  priorities: PriorityId[];
  volume: VolumeRangeId | null;
  timing: TimingId | null;
  website: string;
  note: string;
  file: AttachedFileMeta | null;
  consent: boolean;
}

export const EMPTY_ANSWERS: OnboardingAnswers = {
  businessName: '',
  activity: null,
  city: '',
  priorities: [],
  volume: null,
  timing: null,
  website: '',
  note: '',
  file: null,
  consent: false,
};

/* ------------------------------------------------------------------ */
/* Preliminary reading ("agente de lectura")                           */
/* Rule-based and deterministic. It organises, it does not decide.     */
/* ------------------------------------------------------------------ */

export interface SourcedItem {
  text: string;
  /** Which answer this comes from, e.g. "Paso 3 · Prioridades" */
  source: string;
}

export type ConfidenceLevel = 'baja' | 'media' | 'alta';

export interface PreliminaryReading {
  /** True when there is not enough to say anything useful. */
  incomplete: boolean;
  /** Shown to the person at the end of the onboarding. */
  focusPhrase: string;
  firstActions: string[];
  facts: SourcedItem[];
  signals: SourcedItem[];
  hypotheses: SourcedItem[];
  missing: string[];
  followUpQuestion: string | null;
  completeness: number;
  confidence: ConfidenceLevel;
  /** Suggested language for the consultant. Never sent automatically. */
  suggestedHook: string;
  recommendation: {
    scenarioId: QuoteScenarioId;
    productId: B2BProductId;
    quantity: number | null;
  };
}

const SRC = {
  name: 'Paso 2 · Nombre',
  activity: 'Paso 2 · Actividad',
  city: 'Paso 2 · Ciudad',
  priorities: 'Paso 3 · Prioridades',
  volume: 'Paso 3 · Cantidad aproximada',
  timing: 'Paso 3 · Fecha',
  website: 'Paso 4 · Sitio web',
  note: 'Paso 4 · Comentario',
  file: 'Paso 4 · Archivo adjunto',
};

export function buildPreliminaryReading(a: OnboardingAnswers): PreliminaryReading {
  const activity = ACTIVITIES.find((x) => x.id === a.activity) ?? null;
  const priorities = PRIORITIES.filter((p) => a.priorities.includes(p.id));
  const primary = priorities[0] ?? null;
  const volume = VOLUME_RANGES.find((v) => v.id === a.volume) ?? null;
  const timing = TIMINGS.find((t) => t.id === a.timing) ?? null;
  const name = a.businessName.trim();
  const note = a.note.trim();
  const website = a.website.trim();

  // Fall back to the activity when no priority was chosen.
  const activityScenario: Record<ActivityId, PriorityId> = {
    empresa: 'regalos',
    hospitalidad: 'servicio',
    institucion: 'protocolo',
    eventos: 'viaje',
    otro: 'regalos',
  };
  const inferredFromActivity =
    !primary && activity ? PRIORITIES.find((p) => p.id === activityScenario[activity.id]) ?? null : null;
  const anchor = primary ?? inferredFromActivity ?? PRIORITIES[0];

  const scenario = QUOTE_SCENARIOS.find((s) => s.id === anchor.scenarioId) ?? QUOTE_SCENARIOS[0];
  const product = B2B_PRODUCT_LINES.find((p) => p.id === anchor.productId) ?? B2B_PRODUCT_LINES[0];

  /* Facts: only what the person told us. */
  const facts: SourcedItem[] = [];
  if (name) facts.push({ text: `Se presenta como «${name}».`, source: SRC.name });
  if (activity) facts.push({ text: `Actividad: ${activity.label.toLowerCase()}.`, source: SRC.activity });
  if (a.city) facts.push({ text: `Ubicación: ${a.city}.`, source: SRC.city });
  if (priorities.length)
    facts.push({
      text: `Quiere ayuda con: ${priorities.map((p) => p.label.toLowerCase()).join('; ')}.`,
      source: SRC.priorities,
    });
  if (volume && volume.id !== 'no-se')
    facts.push({ text: `Cantidad aproximada: ${volume.label.toLowerCase()} piezas.`, source: SRC.volume });
  if (timing) facts.push({ text: `Plazo: ${timing.label.toLowerCase()}.`, source: SRC.timing });
  if (website) facts.push({ text: `Comparte el sitio ${website} (no se ha visitado).`, source: SRC.website });
  if (note) facts.push({ text: `Comentario: «${note}».`, source: SRC.note });
  if (a.file)
    facts.push({
      text: `Adjuntó «${a.file.name}» (${a.file.sizeKb} KB). Contenido sin revisar.`,
      source: SRC.file,
    });

  /* Signals: direct, low-risk readings of those facts. */
  const signals: SourcedItem[] = [];
  if (primary) {
    signals.push({
      text: `La línea que mejor encaja es ${product.name} (pedido mínimo ${product.minOrder} uds).`,
      source: SRC.priorities,
    });
  } else if (inferredFromActivity) {
    signals.push({
      text: `Sin prioridad elegida; por la actividad, ${product.name} es un punto de partida razonable.`,
      source: SRC.activity,
    });
  }
  if (priorities.length > 1)
    signals.push({
      text: `Eligió ${priorities.length} frentes: puede convenir empezar por uno y sumar el resto en un segundo lote.`,
      source: SRC.priorities,
    });
  if (volume?.qty) {
    const tier = getTierForQuantity(volume.qty);
    signals.push({
      text:
        tier.discountRate > 0
          ? `Ese volumen entra en el tramo ${tier.label} (${Math.round(tier.discountRate * 100)}% de descuento por volumen).`
          : `Ese volumen está en el tramo inicial; desde 50 uds aplica el primer descuento.`,
      source: SRC.volume,
    });
    if (volume.qty < product.minOrder)
      signals.push({
        text: `La cantidad podría quedar por debajo del mínimo de ${product.minOrder} uds para esta pieza.`,
        source: SRC.volume,
      });
  }
  if (timing?.id === 'este-mes')
    signals.push({
      text: `El plazo es corto frente a ~${product.leadDaysBase} días hábiles de producción estándar: posible producción prioritaria.`,
      source: SRC.timing,
    });

  /* Hypotheses: things worth asking, never asserting. */
  const hypotheses: SourcedItem[] = [];
  if (activity?.id === 'hospitalidad' && !a.priorities.includes('servicio'))
    hypotheses.push({
      text: 'Al ser hotel o restaurante, quizá también le interese renovar cartas y portacuentas.',
      source: SRC.activity,
    });
  if (activity?.id === 'empresa' && a.priorities.includes('regalos') && !a.priorities.includes('equipo'))
    hypotheses.push({
      text: 'Podría aprovechar el mismo troquel de logo para agendas del equipo interno.',
      source: SRC.priorities,
    });
  if (timing?.id === 'sin-fecha' && primary)
    hypotheses.push({
      text: 'Sin fecha definida, es probable que esté explorando o armando presupuesto para el próximo ciclo.',
      source: SRC.timing,
    });
  if (/navidad|fin de año|aniversario|graduaci|congreso|evento/i.test(note))
    hypotheses.push({
      text: 'El comentario menciona una fecha o evento concreto: conviene confirmar el día exacto.',
      source: SRC.note,
    });

  /* Missing info that would raise confidence. */
  const missing: string[] = [];
  if (!name) missing.push('Nombre del negocio');
  if (!activity) missing.push('Actividad del negocio');
  if (!a.city) missing.push('Ciudad de entrega');
  if (!priorities.length) missing.push('Para qué necesita las piezas');
  if (!volume || volume.id === 'no-se') missing.push('Cantidad aproximada');
  if (!timing) missing.push('Fecha o plazo');
  if (!a.file) missing.push('Logo o referencia de marca');
  if (!website && !note) missing.push('Algo de contexto (web o comentario)');

  const checks = [
    Boolean(name),
    Boolean(activity),
    Boolean(a.city),
    priorities.length > 0,
    Boolean(volume && volume.id !== 'no-se'),
    Boolean(timing),
    Boolean(a.file),
    Boolean(website || note),
  ];
  const completeness = Math.round((checks.filter(Boolean).length / checks.length) * 100);
  const confidence: ConfidenceLevel = completeness >= 75 ? 'alta' : completeness >= 45 ? 'media' : 'baja';

  const incomplete = !priorities.length && !activity;

  const focusPhrase = incomplete
    ? 'Todavía no tenemos suficiente para orientarte bien, y está bien así.'
    : `Tu primer foco parece estar en ${anchor.focus}.`;

  const firstActions = incomplete
    ? [
        'Elige al menos una prioridad para que podamos sugerirte una pieza.',
        'Explora el taller libremente y mira materiales y acabados.',
        'Escríbenos por WhatsApp si prefieres contarlo con tus palabras.',
      ]
    : [
        `Mira ${product.name.toLowerCase()} con la combinación que solemos recomendar: ${scenario.rationale.replace('Recomendación Nayón: ', '').replace(/\.$/, '').toLowerCase()}.`,
        volume?.qty
          ? `Revisa el precio estimado para ~${volume.qty} unidades y cómo cambia por tramo de volumen.`
          : 'Prueba distintas cantidades en el taller: el precio unitario baja desde 50 unidades.',
        a.file
          ? 'Coloca tu logo en la pieza y compara grabado en seco, dorado o láser.'
          : 'Escribe el nombre de tu marca en la pieza para ver cómo queda el grabado.',
      ];

  const followUpQuestion = incomplete
    ? '¿Para qué momento o tipo de persona estás pensando estas piezas?'
    : !volume || volume.id === 'no-se'
      ? '¿A cuántas personas te gustaría llegar con esta primera entrega?'
      : !timing
        ? '¿Hay alguna fecha que marque el calendario de este pedido?'
        : null;

  const who = name || 'tu equipo';
  const suggestedHook = incomplete
    ? `Hola, gracias por pasar por el taller. Antes de proponerte nada, ¿nos cuentas para qué momento estás pensando estas piezas?`
    : primary?.id === 'servicio'
      ? `Hola, vi que en ${who} quieren cuidar la mesa y el servicio. ¿Qué pieza es la que hoy más sufre el ritmo de sala?`
      : primary?.id === 'protocolo'
        ? `Hola, vi que preparan ceremonias. ¿Qué les gustaría que sintiera una persona al recibir su título en ${who}?`
        : primary?.id === 'viaje'
          ? `Hola, vi que ${who} trabaja con viajes o eventos. ¿Qué les gustaría que sus invitados se lleven de vuelta a casa?`
          : primary?.id === 'equipo'
            ? `Hola, vi que quieren equipar a su propio equipo. ¿En qué situaciones del día a día usarían más la pieza?`
            : `Hola, vi que en ${who} buscan agradecer a clientes clave. ¿Qué les gustaría que recuerden de ustedes cuando usen la pieza?`;

  return {
    incomplete,
    focusPhrase,
    firstActions,
    facts,
    signals,
    hypotheses,
    missing,
    followUpQuestion,
    completeness,
    confidence,
    suggestedHook,
    recommendation: {
      scenarioId: scenario.id,
      productId: product.id,
      quantity: volume?.qty ?? null,
    },
  };
}

/** Builds the /cotizador?estudio=1 URL that opens the studio with this base. */
export function buildStudioHref(a: OnboardingAnswers, r: PreliminaryReading): string {
  const params = new URLSearchParams({ estudio: '1', sector: r.recommendation.scenarioId });
  // Only pass `pieza` when it differs from the scenario default (keeps the scenario's finishes).
  const scenario = QUOTE_SCENARIOS.find((s) => s.id === r.recommendation.scenarioId);
  if (scenario && scenario.recommendedProductId !== r.recommendation.productId) {
    params.set('pieza', r.recommendation.productId);
  }
  if (r.recommendation.quantity) params.set('cantidad', String(r.recommendation.quantity));
  if (a.businessName.trim()) params.set('marca', a.businessName.trim().slice(0, 40));
  if (a.city) params.set('ciudad', a.city);
  return `/cotizador?${params.toString()}`;
}

/* ------------------------------------------------------------------ */
/* Demo lead store (this browser only)                                 */
/* ------------------------------------------------------------------ */

export type LeadStatus = 'nuevo' | 'en-revision' | 'listo';

export const LEAD_STATUS_LABEL: Record<LeadStatus, string> = {
  nuevo: 'Nuevo',
  'en-revision': 'En revisión',
  listo: 'Listo',
};

export interface LeadEvent {
  at: string;
  actor: 'persona' | 'agente' | 'consultor';
  text: string;
}

export interface Lead {
  id: string;
  createdAt: string;
  answers: OnboardingAnswers;
  reading: PreliminaryReading;
  status: LeadStatus;
  hookApproved: boolean;
  hookText: string;
  contextRequested: boolean;
  isDemo?: boolean;
  history: LeadEvent[];
}

const LEADS_KEY = 'gabriani:leads:v1';
export const DRAFT_KEY = 'gabriani:onboarding-draft:v1';

export function readLeads(): Lead[] {
  try {
    const raw = window.localStorage.getItem(LEADS_KEY);
    const parsed = raw ? (JSON.parse(raw) as Lead[]) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeLeads(leads: Lead[]): void {
  try {
    window.localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
  } catch {
    // Storage blocked (private mode, previews). The demo keeps working in memory.
  }
}

export function createLead(answers: OnboardingAnswers, reading: PreliminaryReading, isDemo = false): Lead {
  const now = new Date().toISOString();
  const id = `LEAD-${Math.floor(1000 + Math.random() * 9000)}`;
  return {
    id,
    createdAt: now,
    answers,
    reading,
    status: 'nuevo',
    hookApproved: false,
    hookText: reading.suggestedHook,
    contextRequested: false,
    isDemo,
    history: [
      { at: now, actor: 'persona', text: 'Completó el onboarding del cotizador y dio su consentimiento.' },
      { at: now, actor: 'agente', text: `Generó una lectura preliminar (información ${reading.confidence}).` },
    ],
  };
}

export function saveLead(lead: Lead): void {
  const others = readLeads().filter((l) => l.id !== lead.id);
  writeLeads([lead, ...others]);
}

export const DEMO_ANSWERS: OnboardingAnswers = {
  businessName: 'Café La Ronda',
  activity: 'hospitalidad',
  city: 'Quito',
  priorities: ['servicio'],
  volume: 'pocas',
  timing: 'trimestre',
  website: '',
  note: 'Abrimos una segunda sala en marzo y queremos cartas que no se vean gastadas en dos meses.',
  file: null,
  consent: true,
};
