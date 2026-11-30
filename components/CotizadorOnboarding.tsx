'use client';

import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  Compass,
  FileUp,
  Gift,
  GraduationCap,
  Lock,
  MessageCircle,
  Plane,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Users,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  ACTIVITIES,
  CITIES,
  DRAFT_KEY,
  EMPTY_ANSWERS,
  PRIORITIES,
  TIMINGS,
  VOLUME_RANGES,
  buildPreliminaryReading,
  buildStudioHref,
  createLead,
  readLeads,
  saveLead,
  type OnboardingAnswers,
  type PriorityId,
} from '@/lib/cotizador-onboarding';
import { QUOTE_SCENARIOS, type QuoteScenarioId } from '@/lib/gabriani-data';

type StepIndex = 0 | 1 | 2 | 3 | 4;

const STEPS: {
  code: string;
  label: string;
  eyebrow: string;
  title: string;
  body: string;
  why?: string;
}[] = [
  {
    code: '01',
    label: 'Bienvenida',
    eyebrow: 'Taller Gabriani · Nayón',
    title: 'Antes de cotizar, queremos entenderte.',
    body: 'Son cuatro preguntas cortas. Con ellas abrimos el taller con una base pensada para ti, en lugar de una hoja en blanco.',
  },
  {
    code: '02',
    label: 'Tu negocio',
    eyebrow: 'Paso 2 de 5',
    title: '¿Quiénes son y dónde están?',
    body: 'Con el nombre y la actividad ya podemos imaginar dónde vivirá la pieza.',
    why: 'Usamos la ciudad para estimar la entrega. El nombre lo puedes ver grabado en el taller.',
  },
  {
    code: '03',
    label: 'Prioridades',
    eyebrow: 'Paso 3 de 5',
    title: 'Cuéntanos dónde sientes que más te podemos ayudar.',
    body: 'Elige una o varias. No hay respuestas correctas: es solo para saber por dónde empezar.',
    why: 'Cada prioridad nos sugiere una pieza y una combinación de cuero que suele funcionar bien.',
  },
  {
    code: '04',
    label: 'Contexto',
    eyebrow: 'Paso 4 de 5 · Opcional',
    title: 'Si quieres, cuéntanos un poco más.',
    body: 'Todo en este paso es opcional. Si no tienes nada a mano, sigue adelante sin problema.',
    why: 'Lo que compartas aquí solo sirve para que un asesor llegue mejor preparado a la conversación.',
  },
  {
    code: '05',
    label: 'Primer mapa',
    eyebrow: 'Tu primer mapa',
    title: 'Esto es lo que vemos, por ahora.',
    body: 'Es una primera lectura, no un diagnóstico. Puedes volver atrás y ajustar cualquier respuesta.',
  },
];

const PRIORITY_ICONS: Record<PriorityId, typeof Gift> = {
  regalos: Gift,
  servicio: UtensilsCrossed,
  protocolo: GraduationCap,
  viaje: Plane,
  equipo: Users,
};

const SECTOR_TO_PRIORITY: Partial<Record<QuoteScenarioId, PriorityId>> = {
  'directorio-regalos': 'regalos',
  'hoteleria-gastronomia': 'servicio',
  'graduacion-institucional': 'protocolo',
  'viaje-vip': 'viaje',
};

const MAX_FILE_MB = 10;

interface DraftState {
  step: StepIndex;
  answers: OnboardingAnswers;
  leadId: string | null;
}

/** Restore an unfinished draft, or pre-select the sector the person came from. Client-only. */
function loadInitialState(sectorPriority: PriorityId | null): DraftState & { restored: boolean } {
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    if (raw) {
      const draft = JSON.parse(raw) as DraftState;
      if (draft?.answers && draft.step > 0 && draft.step < 4) {
        return {
          step: draft.step,
          answers: { ...EMPTY_ANSWERS, ...draft.answers },
          leadId: draft.leadId ?? null,
          restored: true,
        };
      }
    }
  } catch {
    // Ignore unreadable drafts or blocked storage.
  }
  return {
    step: 0,
    answers: { ...EMPTY_ANSWERS, priorities: sectorPriority ? [sectorPriority] : [] },
    leadId: null,
    restored: false,
  };
}

export default function CotizadorOnboarding({ sector }: { sector: string | null }) {
  const router = useRouter();
  const sectorPriority = sector ? SECTOR_TO_PRIORITY[sector as QuoteScenarioId] ?? null : null;
  const sectorScenario = QUOTE_SCENARIOS.find((s) => s.id === sector) ?? null;

  const [initial] = useState(() => loadInitialState(sectorPriority));
  const [step, setStep] = useState<StepIndex>(initial.step);
  const [answers, setAnswers] = useState<OnboardingAnswers>(initial.answers);
  const [leadId, setLeadId] = useState<string | null>(initial.leadId);
  const [restored, setRestored] = useState(initial.restored);
  const [fileError, setFileError] = useState<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const isFirstRender = useRef(true);

  // Keep the draft so leaving the page never loses answers.
  useEffect(() => {
    try {
      const draft: DraftState = { step, answers, leadId };
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {
      // Storage blocked: the flow still works in memory.
    }
  }, [step, answers, leadId]);

  // Move focus to the new heading on step change (not on first paint).
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  const reading = useMemo(() => buildPreliminaryReading(answers), [answers]);
  const studioHref = useMemo(() => buildStudioHref(answers, reading), [answers, reading]);

  const update = <K extends keyof OnboardingAnswers>(key: K, value: OnboardingAnswers[K]) =>
    setAnswers((prev) => ({ ...prev, [key]: value }));

  const togglePriority = (id: PriorityId) =>
    setAnswers((prev) => ({
      ...prev,
      priorities: prev.priorities.includes(id)
        ? prev.priorities.filter((p) => p !== id)
        : [...prev.priorities, id],
    }));

  const goTo = (next: StepIndex) => {
    if (next === 4) persistLead();
    setRestored(false);
    setStep(next);
  };

  // Save (or refresh) the lead for the consulting team only with consent.
  const persistLead = () => {
    if (!answers.consent) return;
    const existing = leadId ? readLeads().find((l) => l.id === leadId) : null;
    if (existing) {
      saveLead({
        ...existing,
        answers,
        reading,
        hookText: existing.hookApproved ? existing.hookText : reading.suggestedHook,
        history: [
          ...existing.history,
          { at: new Date().toISOString(), actor: 'persona', text: 'Ajustó sus respuestas.' },
          { at: new Date().toISOString(), actor: 'agente', text: 'Actualizó la lectura preliminar.' },
        ],
      });
      return;
    }
    const lead = createLead(answers, reading);
    saveLead(lead);
    setLeadId(lead.id);
  };

  const handleRestart = () => {
    setAnswers({ ...EMPTY_ANSWERS, priorities: sectorPriority ? [sectorPriority] : [] });
    setLeadId(null);
    setFileError(null);
    setRestored(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setStep(0);
  };

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFileError(null);
    if (!file) return;
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setFileError(`El archivo pesa más de ${MAX_FILE_MB} MB. Prueba con una versión más liviana.`);
      e.target.value = '';
      return;
    }
    update('file', {
      name: file.name,
      sizeKb: Math.max(1, Math.round(file.size / 1024)),
      declaredType: file.type || 'desconocido',
    });
  };

  const clearFile = () => {
    update('file', null);
    setFileError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const openStudio = () => {
    try {
      window.localStorage.removeItem(DRAFT_KEY);
    } catch {
      // ignore
    }
    router.push(studioHref);
  };

  const whatsappText = [
    'Hola Gabriani, acabo de pasar por el cotizador.',
    answers.businessName.trim() ? `Negocio: ${answers.businessName.trim()}` : null,
    answers.city ? `Ciudad: ${answers.city}` : null,
    answers.priorities.length
      ? `Me interesa: ${PRIORITIES.filter((p) => answers.priorities.includes(p.id))
          .map((p) => p.label)
          .join(', ')}`
      : null,
    answers.note.trim() ? `Comentario: ${answers.note.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');
  const whatsappUrl = `https://wa.me/593987532030?text=${encodeURIComponent(whatsappText)}`;

  const meta = STEPS[step];
  const skipHref = sectorScenario ? `/cotizador?estudio=1&sector=${sectorScenario.id}` : '/cotizador?estudio=1';

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#F6F3EE] text-[#1A1714]">
        {/* Header */}
        <header className="z-30 shrink-0 border-b border-[#DCD5CA] bg-[#F6F3EE]">
          <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
            <div className="flex shrink-0 items-center gap-5">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#5C544B] transition-colors hover:text-[#1A1714]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Volver</span>
              </Link>
              <span className="h-4 w-px bg-[#DCD5CA]" aria-hidden="true" />
              <Link
                href="/"
                className="font-serif text-lg font-medium tracking-[0.26em] text-[#1A1714] sm:text-xl"
              >
                GABRIANI
              </Link>
            </div>

            <Link
              href={skipHref}
              className="text-right text-[11px] font-medium uppercase tracking-[0.16em] text-[#5C544B] underline-offset-4 transition-colors hover:text-[#1A1714] hover:underline"
            >
              Ir directo al taller
            </Link>
          </div>

          {/* Progress */}
          <div className="mx-auto max-w-[1440px] px-4 pb-3 sm:px-6 lg:px-10">
            <ol className="grid grid-cols-5 gap-1.5" aria-label="Progreso del onboarding">
              {STEPS.map((s, i) => {
                const done = i < step;
                const current = i === step;
                return (
                  <li key={s.code} className="min-w-0">
                    <button
                      type="button"
                      onClick={() => (i <= step ? goTo(i as StepIndex) : undefined)}
                      disabled={i > step}
                      aria-current={current ? 'step' : undefined}
                      className="group block w-full text-left disabled:cursor-default"
                    >
                      <span className="block h-[3px] w-full overflow-hidden rounded-full bg-[#E2DBD0]">
                        <motion.span
                          className="block h-full rounded-full bg-[#183328]"
                          initial={false}
                          animate={{ width: done || current ? '100%' : '0%' }}
                          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </span>
                      <span
                        className={`mt-1.5 hidden truncate text-[10px] uppercase tracking-[0.16em] sm:block ${
                          current ? 'font-semibold text-[#1A1714]' : done ? 'text-[#183328]' : 'text-[#8A8178]'
                        }`}
                      >
                        <span className="mr-1 font-mono text-[#8C5A3C]">{s.code}</span>
                        {s.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <p className="mt-1.5 text-[11px] text-[#5C544B] sm:hidden">
              Paso {step + 1} de 5 · {meta.label}
            </p>
          </div>
        </header>

        <main className="mx-auto grid w-full max-w-[1440px] flex-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Narrative panel */}
          <section
            aria-labelledby="onboarding-heading"
            className="relative overflow-hidden bg-[#11241C] px-5 py-8 text-[#F6F3EE] sm:px-8 lg:px-12 lg:py-16"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#183328] opacity-70 blur-3xl"
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative lg:sticky lg:top-16"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#CFA972]">{meta.eyebrow}</p>
                <h1
                  id="onboarding-heading"
                  ref={headingRef}
                  tabIndex={-1}
                  className="mt-4 font-serif text-[clamp(2rem,4.4vw,3.4rem)] font-normal leading-[1.02] tracking-[-0.01em] text-[#F6F3EE] outline-none"
                >
                  {meta.title}
                </h1>
                <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#D9E3DC]">{meta.body}</p>

                {meta.why && (
                  <p className="mt-6 hidden max-w-md border-l border-[#CFA972]/60 pl-4 text-[13px] leading-relaxed text-[#B9C8BE] lg:block">
                    <span className="font-semibold text-[#ECE7DF]">Por qué lo preguntamos. </span>
                    {meta.why}
                  </p>
                )}

                {step === 0 && (
                  <ul className="mt-8 hidden max-w-md space-y-3 text-[14px] text-[#D9E3DC] lg:block">
                    {[
                      'Unos 2 minutos, sin registro.',
                      'No necesitas documentos ni términos técnicos.',
                      'Al final ves un primer mapa y abres el taller con una base.',
                    ].map((t) => (
                      <li key={t} className="flex items-start gap-3">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#CFA972]" aria-hidden="true" />
                        {t}
                      </li>
                    ))}
                  </ul>
                )}

                {restored && (
                  <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#183328] px-3 py-1.5 text-[12px] text-[#ECE7DF]">
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Retomamos donde lo dejaste.
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </section>

          {/* Interaction panel */}
          <section className="px-5 py-8 sm:px-8 lg:px-14 lg:py-16">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto max-w-2xl"
              >
                {step === 0 && (
                  <div>
                    <div className="rounded-2xl border border-[#DCD5CA] bg-[#FBF9F5] p-6 sm:p-8">
                      <Sparkles className="h-5 w-5 text-[#8C5A3C]" aria-hidden="true" />
                      <p className="mt-4 font-serif text-2xl leading-snug text-[#1A1714]">
                        Te preguntaremos quiénes son, qué quieres lograr y, si te apetece, algo de contexto.
                      </p>
                      <p className="mt-3 text-[15px] leading-relaxed text-[#5C544B]">
                        Con eso te mostramos una primera lectura y abrimos el cotizador con una pieza,
                        un cuero y una cantidad sugeridos. Todo se puede cambiar después.
                      </p>
                      {sectorScenario && (
                        <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#E4ECE6] px-3 py-1.5 text-[13px] text-[#183328]">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Vienes desde «{sectorScenario.title}»: ya lo dejamos marcado.
                        </p>
                      )}
                    </div>
                    <p className="mt-5 flex items-start gap-2 text-[13px] leading-relaxed text-[#5C544B]">
                      <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      Antes de guardar algo te pediremos permiso y te diremos para qué se usa.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <PrimaryButton onClick={() => goTo(1)}>Empezar</PrimaryButton>
                      <Link
                        href={skipHref}
                        className="px-2 py-3 text-[13px] font-medium text-[#5C544B] underline-offset-4 hover:text-[#1A1714] hover:underline"
                      >
                        Ya sé lo que quiero, ir al taller
                      </Link>
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div className="space-y-8">
                    <div>
                      <label htmlFor="ob-name" className="block text-[13px] font-semibold text-[#1A1714]">
                        Nombre del negocio o institución
                      </label>
                      <input
                        id="ob-name"
                        type="text"
                        autoComplete="organization"
                        value={answers.businessName}
                        onChange={(e) => update('businessName', e.target.value)}
                        placeholder="Ej. Café La Ronda, Universidad del Pacífico"
                        maxLength={80}
                        className="mt-2 w-full rounded-xl border border-[#DCD5CA] bg-white px-4 py-3.5 text-[16px] text-[#1A1714] placeholder:text-[#A29A90] transition-colors focus:border-[#183328] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183328]/25"
                      />
                    </div>

                    <fieldset>
                      <legend className="text-[13px] font-semibold text-[#1A1714]">¿A qué se dedican?</legend>
                      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                        {ACTIVITIES.map((act) => {
                          const selected = answers.activity === act.id;
                          return (
                            <button
                              key={act.id}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => update('activity', selected ? null : act.id)}
                              className={`flex items-start gap-3 rounded-xl border px-4 py-3.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183328]/40 ${
                                selected
                                  ? 'border-[#183328] bg-[#E4ECE6] shadow-[0_0_0_1px_#183328]'
                                  : 'border-[#DCD5CA] bg-white hover:border-[#B9AFA2]'
                              }`}
                            >
                              <Building2
                                className={`mt-0.5 h-4 w-4 shrink-0 ${selected ? 'text-[#183328]' : 'text-[#8A8178]'}`}
                                aria-hidden="true"
                              />
                              <span>
                                <span className="block text-[14px] font-medium text-[#1A1714]">{act.label}</span>
                                <span className="mt-0.5 block text-[12px] text-[#5C544B]">{act.example}</span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div>
                      <label htmlFor="ob-city" className="block text-[13px] font-semibold text-[#1A1714]">
                        ¿En qué ciudad están?
                      </label>
                      <select
                        id="ob-city"
                        value={answers.city}
                        onChange={(e) => update('city', e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#DCD5CA] bg-white px-4 py-3.5 text-[16px] text-[#1A1714] focus:border-[#183328] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183328]/25"
                      >
                        <option value="">Elige una ciudad</option>
                        {CITIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    <StepNav onBack={() => goTo(0)} onNext={() => goTo(2)} />
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-8">
                    <fieldset>
                      <legend className="text-[13px] font-semibold text-[#1A1714]">
                        Puedes elegir más de una
                      </legend>
                      <div className="mt-3 grid gap-3">
                        {PRIORITIES.map((p) => {
                          const selected = answers.priorities.includes(p.id);
                          const Icon = PRIORITY_ICONS[p.id];
                          return (
                            <button
                              key={p.id}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => togglePriority(p.id)}
                              className={`flex items-center gap-4 rounded-2xl border px-4 py-4 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183328]/40 sm:px-5 ${
                                selected
                                  ? 'border-[#183328] bg-[#E4ECE6] shadow-[0_0_0_1px_#183328]'
                                  : 'border-[#DCD5CA] bg-white hover:border-[#B9AFA2]'
                              }`}
                            >
                              <span
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${
                                  selected ? 'bg-[#183328] text-[#F6F3EE]' : 'bg-[#F1ECE4] text-[#8C5A3C]'
                                }`}
                              >
                                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block text-[15px] font-medium text-[#1A1714]">{p.label}</span>
                                <span className="mt-0.5 block text-[13px] text-[#5C544B]">{p.hint}</span>
                              </span>
                              <span
                                aria-hidden="true"
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                                  selected ? 'border-[#183328] bg-[#183328] text-white' : 'border-[#CFC6B9] bg-white'
                                }`}
                              >
                                {selected && <Check className="h-3.5 w-3.5" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div className="rounded-2xl border border-dashed border-[#DCD5CA] p-5">
                      <p className="text-[13px] font-semibold text-[#1A1714]">
                        Si ya lo sabes <span className="font-normal text-[#5C544B]">(opcional)</span>
                      </p>
                      <ChipGroup
                        label="¿Cuántas piezas, más o menos?"
                        options={VOLUME_RANGES}
                        value={answers.volume}
                        onChange={(v) => update('volume', v)}
                      />
                      <ChipGroup
                        label="¿Para cuándo?"
                        options={TIMINGS}
                        value={answers.timing}
                        onChange={(v) => update('timing', v)}
                      />
                    </div>

                    <StepNav onBack={() => goTo(1)} onNext={() => goTo(3)} />
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-7">
                    <div>
                      <label htmlFor="ob-note" className="block text-[13px] font-semibold text-[#1A1714]">
                        ¿Hay algo que deberíamos saber?
                      </label>
                      <p id="ob-note-hint" className="mt-1 text-[13px] text-[#5C544B]">
                        Una fecha especial, una pieza que ya no funciona, una idea que tengas en mente.
                      </p>
                      <textarea
                        id="ob-note"
                        aria-describedby="ob-note-hint"
                        rows={3}
                        maxLength={600}
                        value={answers.note}
                        onChange={(e) => update('note', e.target.value)}
                        placeholder="Ej. Abrimos una segunda sala en marzo y queremos cartas que duren."
                        className="mt-2 w-full resize-y rounded-xl border border-[#DCD5CA] bg-white px-4 py-3 text-[16px] text-[#1A1714] placeholder:text-[#A29A90] focus:border-[#183328] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183328]/25"
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="ob-web" className="block text-[13px] font-semibold text-[#1A1714]">
                          Sitio web o red social
                        </label>
                        <input
                          id="ob-web"
                          type="text"
                          inputMode="url"
                          autoComplete="url"
                          value={answers.website}
                          onChange={(e) => update('website', e.target.value)}
                          placeholder="tunegocio.ec o @tunegocio"
                          maxLength={120}
                          className="mt-2 w-full rounded-xl border border-[#DCD5CA] bg-white px-4 py-3.5 text-[16px] text-[#1A1714] placeholder:text-[#A29A90] focus:border-[#183328] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183328]/25"
                        />
                      </div>

                      <div>
                        <p className="block text-[13px] font-semibold text-[#1A1714]">Logo o referencia</p>
                        {answers.file ? (
                          <div className="mt-2 flex items-center gap-3 rounded-xl border border-[#183328]/40 bg-[#E4ECE6] px-4 py-3">
                            <Check className="h-4 w-4 shrink-0 text-[#183328]" aria-hidden="true" />
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[14px] font-medium text-[#1A1714]">
                                {answers.file.name}
                              </span>
                              <span className="block text-[12px] text-[#3E5A4C]">
                                Recibido · aún no revisamos su contenido
                              </span>
                            </span>
                            <button
                              type="button"
                              onClick={clearFile}
                              aria-label="Quitar archivo"
                              className="rounded-full p-1.5 text-[#3E5A4C] hover:bg-white/70"
                            >
                              <X className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="mt-2 flex w-full items-center gap-3 rounded-xl border border-dashed border-[#B9AFA2] bg-white px-4 py-3.5 text-left text-[14px] text-[#5C544B] transition-colors hover:border-[#183328] hover:text-[#1A1714] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183328]/40"
                          >
                            <FileUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                            Subir archivo (PNG, SVG, PDF)
                          </button>
                        )}
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*,.svg,.pdf"
                          onChange={handleFile}
                          className="sr-only"
                          tabIndex={-1}
                          aria-hidden="true"
                        />
                        {fileError && (
                          <p role="alert" className="mt-2 text-[12px] text-[#9A3B26]">
                            {fileError}
                          </p>
                        )}
                        <p className="mt-2 text-[12px] leading-relaxed text-[#5C544B]">
                          Solo para que el asesor vea tu marca. En esta versión el archivo no sale de tu
                          navegador; puedes colocarlo sobre la pieza en el taller.
                        </p>
                      </div>
                    </div>

                    {/* Consent */}
                    <div className="rounded-2xl border border-[#DCD5CA] bg-[#FBF9F5] p-5">
                      <div className="flex items-start gap-3">
                        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#183328]" aria-hidden="true" />
                        <div className="min-w-0">
                          <p className="text-[14px] font-semibold text-[#1A1714]">Qué hacemos con tus respuestas</p>
                          <ul className="mt-2 space-y-1 text-[13px] leading-relaxed text-[#5C544B]">
                            <li>· Las lee una persona del equipo comercial de Gabriani en Nayón.</li>
                            <li>· Sirven para preparar una propuesta, nada más. No las compartimos.</li>
                            <li>· Nadie te escribe automáticamente: un asesor revisa todo antes.</li>
                          </ul>
                          <label className="mt-4 flex cursor-pointer items-start gap-3">
                            <input
                              type="checkbox"
                              checked={answers.consent}
                              onChange={(e) => update('consent', e.target.checked)}
                              className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[#183328]"
                            />
                            <span className="text-[14px] text-[#1A1714]">
                              Acepto que un asesor de Gabriani revise mis respuestas para preparar una propuesta.
                            </span>
                          </label>
                          {!answers.consent && (
                            <p className="mt-2 pl-8 text-[12px] text-[#5C544B]">
                              Si no lo marcas, igual verás tu primer mapa; simplemente no lo guardamos para el equipo.
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <StepNav
                      onBack={() => goTo(2)}
                      onNext={() => goTo(4)}
                      nextLabel="Ver mi primer mapa"
                      onSkip={
                        !answers.note && !answers.website && !answers.file ? () => goTo(4) : undefined
                      }
                    />
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-6">
                    <div className="rounded-2xl bg-[#183328] p-6 text-[#F6F3EE] sm:p-8">
                      <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#CFA972]">
                        <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                        Primera lectura
                      </p>
                      <p className="mt-4 font-serif text-[clamp(1.6rem,3vw,2.2rem)] leading-[1.15] text-[#F6F3EE]">
                        {reading.focusPhrase}
                      </p>
                      {reading.followUpQuestion && (
                        <p className="mt-4 text-[14px] leading-relaxed text-[#D9E3DC]">
                          Una pregunta que nos ayudaría: <em>{reading.followUpQuestion}</em>
                        </p>
                      )}
                    </div>

                    <div>
                      <h2 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#5C544B]">
                        Tres cosas para empezar
                      </h2>
                      <ol className="mt-3 space-y-2.5">
                        {reading.firstActions.map((action, i) => (
                          <motion.li
                            key={action}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.15 + i * 0.08 }}
                            className="flex gap-4 rounded-xl border border-[#DCD5CA] bg-white px-4 py-3.5"
                          >
                            <span className="font-mono text-[12px] text-[#8C5A3C]">0{i + 1}</span>
                            <span className="text-[14px] leading-relaxed text-[#1A1714]">{action}</span>
                          </motion.li>
                        ))}
                      </ol>
                    </div>

                    <div className="rounded-xl border border-[#DCD5CA] bg-[#FBF9F5] px-4 py-3.5 text-[13px] leading-relaxed text-[#5C544B]">
                      {answers.consent ? (
                        <>
                          <span className="font-semibold text-[#1A1714]">Qué pasa ahora: </span>
                          un asesor revisará tus respuestas y esta lectura antes de escribirte. Nada se envía
                          de forma automática.
                        </>
                      ) : (
                        <>
                          <span className="font-semibold text-[#1A1714]">No guardamos tus respuestas </span>
                          para el equipo, porque no diste tu permiso. Puedes volver al paso 4 si cambias de idea.
                        </>
                      )}
                      <span className="mt-1 block text-[12px] text-[#8A8178]">
                        Versión de demostración: las respuestas solo se guardan en este navegador.
                      </span>
                    </div>

                    <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                      <PrimaryButton onClick={openStudio}>Abrir el taller con esta base</PrimaryButton>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1A1714]/20 px-5 py-3.5 text-[14px] font-medium text-[#1A1714] transition-colors hover:border-[#183328] hover:text-[#183328]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        Prefiero hablar con un asesor
                      </a>
                    </div>
                    <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-[#DCD5CA] pt-5">
                      <button
                        type="button"
                        onClick={() => goTo(3)}
                        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#5C544B] hover:text-[#1A1714]"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        Ajustar respuestas
                      </button>
                      <button
                        type="button"
                        onClick={handleRestart}
                        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#5C544B] hover:text-[#1A1714]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        Empezar de nuevo
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </section>
        </main>
      </div>
    </MotionConfig>
  );
}

function PrimaryButton({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#141210] px-6 py-3.5 text-[14px] font-medium text-[#F6F3EE] transition-colors hover:bg-[#183328] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183328] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F3EE]"
    >
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}

function StepNav({
  onBack,
  onNext,
  nextLabel = 'Continuar',
  onSkip,
}: {
  onBack: () => void;
  onNext: () => void;
  nextLabel?: string;
  onSkip?: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCD5CA] pt-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 rounded-full px-3 py-3 text-[14px] font-medium text-[#5C544B] hover:text-[#1A1714]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Atrás
      </button>
      <div className="flex flex-wrap items-center gap-2">
        {onSkip && (
          <button
            type="button"
            onClick={onSkip}
            className="rounded-full px-4 py-3 text-[14px] font-medium text-[#5C544B] underline-offset-4 hover:text-[#1A1714] hover:underline"
          >
            Saltar este paso
          </button>
        )}
        <PrimaryButton onClick={onNext}>{nextLabel}</PrimaryButton>
      </div>
    </div>
  );
}

function ChipGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { id: T; label: string }[];
  value: T | null;
  onChange: (v: T | null) => void;
}) {
  return (
    <fieldset className="mt-4">
      <legend className="text-[13px] text-[#5C544B]">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((o) => {
          const selected = value === o.id;
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(selected ? null : o.id)}
              className={`rounded-full border px-3.5 py-2 text-[13px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183328]/40 ${
                selected
                  ? 'border-[#183328] bg-[#183328] text-[#F6F3EE]'
                  : 'border-[#DCD5CA] bg-white text-[#1A1714] hover:border-[#B9AFA2]'
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
