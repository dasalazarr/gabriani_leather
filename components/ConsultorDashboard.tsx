'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  Bot,
  Check,
  CheckCircle2,
  ClipboardCopy,
  FileQuestion,
  History,
  Inbox,
  Lock,
  MessageSquareText,
  Search,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import {
  ACTIVITIES,
  DEMO_ANSWERS,
  LEAD_STATUS_LABEL,
  PRIORITIES,
  TIMINGS,
  VOLUME_RANGES,
  buildPreliminaryReading,
  createLead,
  readLeads,
  writeLeads,
  type Lead,
  type LeadEvent,
  type LeadStatus,
  type SourcedItem,
} from '@/lib/cotizador-onboarding';

type Filter = 'todos' | LeadStatus;

const STATUS_STYLE: Record<LeadStatus, string> = {
  nuevo: 'bg-[#F3E6D6] text-[#6B3E26]',
  'en-revision': 'bg-[#E6E2F0] text-[#3D3566]',
  listo: 'bg-[#E4ECE6] text-[#183328]',
};

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat('es-EC', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function ConsultorDashboard() {
  // Rendered client-only (see app/cotizador/consultor), so reading storage here is safe.
  const [leads, setLeads] = useState<Lead[]>(() => readLeads());
  const loaded = true;
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('todos');
  const [selectedId, setSelectedId] = useState<string | null>(() => leads[0]?.id ?? null);
  const [copied, setCopied] = useState(false);

  const commit = (next: Lead[]) => {
    setLeads(next);
    writeLeads(next);
  };

  const patchLead = (id: string, patch: Partial<Lead>, event?: Omit<LeadEvent, 'at'>) => {
    commit(
      leads.map((l) =>
        l.id === id
          ? {
              ...l,
              ...patch,
              history: event ? [...l.history, { ...event, at: new Date().toISOString() }] : l.history,
            }
          : l
      )
    );
  };

  const addDemoLead = () => {
    const lead = createLead(DEMO_ANSWERS, buildPreliminaryReading(DEMO_ANSWERS), true);
    commit([lead, ...leads]);
    setSelectedId(lead.id);
  };

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads.filter((l) => {
      if (filter !== 'todos' && l.status !== filter) return false;
      if (!q) return true;
      return [l.id, l.answers.businessName, l.answers.city, l.answers.note]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [leads, query, filter]);

  const counts = useMemo(
    () => ({
      todos: leads.length,
      nuevo: leads.filter((l) => l.status === 'nuevo').length,
      'en-revision': leads.filter((l) => l.status === 'en-revision').length,
      listo: leads.filter((l) => l.status === 'listo').length,
    }),
    [leads]
  );

  const lead = leads.find((l) => l.id === selectedId) ?? null;

  const copyHook = async () => {
    if (!lead) return;
    try {
      await navigator.clipboard.writeText(lead.hookText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked in some frames.
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F3EE] text-[#1A1714]">
      <header className="border-b border-[#DCD5CA] bg-[#F6F3EE]">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-5">
            <Link
              href="/cotizador"
              className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#5C544B] hover:text-[#1A1714]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Cotizador</span>
            </Link>
            <span className="h-4 w-px bg-[#DCD5CA]" aria-hidden="true" />
            <p className="font-serif text-lg font-medium tracking-[0.26em]">GABRIANI</p>
            <span className="hidden rounded-full bg-[#183328] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F6F3EE] sm:inline">
              Consultoría
            </span>
          </div>
          <button
            type="button"
            onClick={addDemoLead}
            className="rounded-full border border-[#1A1714]/20 px-4 py-2 text-[12px] font-medium hover:border-[#183328] hover:text-[#183328]"
          >
            Añadir lead de ejemplo
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-10">
        <p className="flex items-start gap-2 rounded-xl border border-[#E6D3B8] bg-[#FBF3E7] px-4 py-3 text-[13px] leading-relaxed text-[#6B3E26]">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          Demostración: los leads se guardan solo en este navegador, la lectura la genera un conjunto de reglas
          (no un modelo de IA) y ningún mensaje se envía automáticamente.
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
          {/* Queue */}
          <aside aria-label="Cola de leads" className="min-w-0">
            <label className="relative block">
              <span className="sr-only">Buscar leads</span>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A8178]" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por nombre, ciudad o código"
                className="w-full rounded-xl border border-[#DCD5CA] bg-white py-3 pl-10 pr-4 text-[14px] placeholder:text-[#A29A90] focus:border-[#183328] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183328]/25"
              />
            </label>
            <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Filtrar por estado">
              {(['todos', 'nuevo', 'en-revision', 'listo'] as Filter[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                  className={`rounded-full px-3 py-1.5 text-[12px] transition-colors ${
                    filter === f ? 'bg-[#141210] text-[#F6F3EE]' : 'bg-[#ECE7DF] text-[#5C544B] hover:text-[#1A1714]'
                  }`}
                >
                  {f === 'todos' ? 'Todos' : LEAD_STATUS_LABEL[f]} · {counts[f]}
                </button>
              ))}
            </div>

            <ul className="mt-4 space-y-2">
              {loaded && visible.length === 0 && (
                <li className="rounded-xl border border-dashed border-[#DCD5CA] px-4 py-8 text-center text-[13px] text-[#5C544B]">
                  <Inbox className="mx-auto mb-2 h-5 w-5 text-[#8A8178]" aria-hidden="true" />
                  {leads.length === 0
                    ? 'Aún no hay leads. Completa el onboarding del cotizador con consentimiento o añade uno de ejemplo.'
                    : 'Ningún lead coincide con la búsqueda.'}
                </li>
              )}
              {visible.map((l) => {
                const active = l.id === selectedId;
                return (
                  <li key={l.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(l.id)}
                      aria-current={active ? 'true' : undefined}
                      className={`w-full rounded-xl border px-4 py-3 text-left transition-colors ${
                        active ? 'border-[#183328] bg-white shadow-[0_0_0_1px_#183328]' : 'border-[#DCD5CA] bg-white/60 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-[14px] font-medium">
                          {l.answers.businessName || 'Sin nombre'}
                        </span>
                        <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${STATUS_STYLE[l.status]}`}>
                          {LEAD_STATUS_LABEL[l.status]}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-[12px] text-[#5C544B]">
                        {[l.answers.city, ACTIVITIES.find((a) => a.id === l.answers.activity)?.label]
                          .filter(Boolean)
                          .join(' · ') || 'Sin ubicación ni actividad'}
                      </p>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#8A8178]">
                        {l.id} · {formatDate(l.createdAt)}
                        {l.isDemo ? ' · ejemplo' : ''}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Detail */}
          {lead ? (
            <section aria-label={`Lead ${lead.id}`} className="min-w-0 space-y-5">
              {/* Profile */}
              <div className="rounded-2xl border border-[#DCD5CA] bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C5A3C]">{lead.id}</p>
                    <h1 className="mt-1 font-serif text-3xl leading-tight">{lead.answers.businessName || 'Sin nombre'}</h1>
                    <p className="mt-1 text-[13px] text-[#5C544B]">
                      {[
                        ACTIVITIES.find((a) => a.id === lead.answers.activity)?.label ?? 'Actividad sin indicar',
                        lead.answers.city || 'Ciudad sin indicar',
                      ].join(' · ')}
                    </p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-[12px] font-medium ${STATUS_STYLE[lead.status]}`}>
                    {LEAD_STATUS_LABEL[lead.status]}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {lead.answers.priorities.length ? (
                    PRIORITIES.filter((p) => lead.answers.priorities.includes(p.id)).map((p) => (
                      <span key={p.id} className="rounded-full bg-[#F1ECE4] px-2.5 py-1 text-[12px] text-[#6B3E26]">
                        {p.label}
                      </span>
                    ))
                  ) : (
                    <span className="text-[12px] text-[#8A8178]">Sin prioridades elegidas</span>
                  )}
                </div>

                {/* Governance strip */}
                <dl className="mt-5 grid gap-3 border-t border-[#ECE7DF] pt-4 sm:grid-cols-3">
                  <div>
                    <dt className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-[#8A8178]">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> Consentimiento
                    </dt>
                    <dd className="mt-1 text-[13px]">
                      {lead.answers.consent ? 'Otorgado en el paso 4' : 'No otorgado'}
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-[#8A8178]">
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" /> Datos sensibles
                    </dt>
                    <dd className="mt-1 text-[13px]">
                      {lead.answers.file
                        ? `Archivo «${lead.answers.file.name}» · contenido sin verificar`
                        : 'Ninguno recibido'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.12em] text-[#8A8178]">Información disponible</dt>
                    <dd className="mt-1.5">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#ECE7DF]">
                        <div className="h-full rounded-full bg-[#183328]" style={{ width: `${lead.reading.completeness}%` }} />
                      </div>
                      <p className="mt-1 text-[12px] text-[#5C544B]">
                        {lead.reading.completeness}% · señal {lead.reading.confidence}, no certeza
                      </p>
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Layer 1: received */}
              <Layer
                icon={<Inbox className="h-4 w-4" aria-hidden="true" />}
                kicker="Capa 1"
                title="Lo que recibimos"
                note="Respuestas textuales de la persona."
              >
                <dl className="grid gap-x-6 gap-y-3 text-[13px] sm:grid-cols-2">
                  <Row label="Nombre" value={lead.answers.businessName} />
                  <Row label="Actividad" value={ACTIVITIES.find((a) => a.id === lead.answers.activity)?.label} />
                  <Row label="Ciudad" value={lead.answers.city} />
                  <Row label="Cantidad" value={VOLUME_RANGES.find((v) => v.id === lead.answers.volume)?.label} />
                  <Row label="Plazo" value={TIMINGS.find((t) => t.id === lead.answers.timing)?.label} />
                  <Row label="Sitio web" value={lead.answers.website} />
                  <Row label="Archivo" value={lead.answers.file ? `${lead.answers.file.name} (${lead.answers.file.sizeKb} KB, tipo declarado ${lead.answers.file.declaredType})` : undefined} />
                  <Row label="Comentario" value={lead.answers.note} wide />
                </dl>
              </Layer>

              {/* Layer 2: agent draft */}
              <Layer
                icon={<Bot className="h-4 w-4" aria-hidden="true" />}
                kicker="Capa 2 · Borrador"
                title="Lectura preliminar del agente"
                note="Organiza y resume. No decide ni contacta a nadie."
                tone="draft"
              >
                {lead.reading.incomplete && (
                  <p className="mb-4 rounded-lg bg-[#FBF3E7] px-3 py-2 text-[13px] text-[#6B3E26]">
                    Lectura incompleta: falta información para orientar con criterio.
                  </p>
                )}
                <div className="grid gap-5 md:grid-cols-3">
                  <SourcedList title="Hechos" items={lead.reading.facts} empty="Sin hechos registrados." />
                  <SourcedList title="Señales" items={lead.reading.signals} empty="Sin señales claras." />
                  <SourcedList title="Hipótesis" items={lead.reading.hypotheses} empty="Ninguna por ahora." />
                </div>
                <div className="mt-5 grid gap-4 border-t border-dashed border-[#DCD5CA] pt-4 md:grid-cols-2">
                  <div>
                    <p className="flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-[#5C544B]">
                      <FileQuestion className="h-3.5 w-3.5" aria-hidden="true" /> Qué falta para más confianza
                    </p>
                    {lead.reading.missing.length ? (
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {lead.reading.missing.map((m) => (
                          <li key={m} className="rounded-full border border-[#DCD5CA] px-2.5 py-1 text-[12px] text-[#5C544B]">
                            {m}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-2 text-[13px] text-[#5C544B]">Nada relevante.</p>
                    )}
                  </div>
                  {lead.reading.followUpQuestion && (
                    <div>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#5C544B]">
                        Pregunta de seguimiento sugerida
                      </p>
                      <p className="mt-2 text-[14px] italic text-[#1A1714]">{lead.reading.followUpQuestion}</p>
                    </div>
                  )}
                </div>
              </Layer>

              {/* Layer 3: human decision */}
              <Layer
                icon={<UserCheck className="h-4 w-4" aria-hidden="true" />}
                kicker="Capa 3"
                title="Decisión del consultor"
                note="Nada llega al lead sin tu aprobación."
              >
                <label htmlFor="hook" className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.1em] text-[#5C544B]">
                  <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
                  Primer gancho · lenguaje sugerido
                  {lead.hookApproved ? (
                    <span className="rounded-full bg-[#E4ECE6] px-2 py-0.5 text-[10px] normal-case tracking-normal text-[#183328]">
                      Aprobado
                    </span>
                  ) : (
                    <span className="rounded-full bg-[#F3E6D6] px-2 py-0.5 text-[10px] normal-case tracking-normal text-[#6B3E26]">
                      Sin aprobar
                    </span>
                  )}
                </label>
                <textarea
                  id="hook"
                  rows={3}
                  value={lead.hookText}
                  onChange={(e) =>
                    setLeads(
                      leads.map((l) => (l.id === lead.id ? { ...l, hookText: e.target.value, hookApproved: false } : l))
                    )
                  }
                  onBlur={() => writeLeads(leads)}
                  className="mt-2 w-full resize-y rounded-xl border border-[#DCD5CA] bg-[#FBF9F5] px-4 py-3 text-[15px] leading-relaxed focus:border-[#183328] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183328]/25"
                />
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={lead.contextRequested}
                    onClick={() =>
                      patchLead(
                        lead.id,
                        { contextRequested: true, status: 'en-revision' },
                        { actor: 'consultor', text: 'Marcó que hace falta pedir más contexto al lead.' }
                      )
                    }
                    className="rounded-full border border-[#1A1714]/20 px-4 py-2.5 text-[13px] font-medium hover:border-[#183328] disabled:cursor-default disabled:opacity-50"
                  >
                    {lead.contextRequested ? 'Contexto pedido' : 'Pedir más contexto'}
                  </button>
                  <button
                    type="button"
                    disabled={lead.status === 'en-revision'}
                    onClick={() =>
                      patchLead(
                        lead.id,
                        { status: 'en-revision', hookApproved: false },
                        { actor: 'consultor', text: 'Envió el lead a revisión.' }
                      )
                    }
                    className="rounded-full border border-[#1A1714]/20 px-4 py-2.5 text-[13px] font-medium hover:border-[#183328] disabled:cursor-default disabled:opacity-50"
                  >
                    Enviar a revisión
                  </button>
                  <button
                    type="button"
                    disabled={lead.status === 'listo' && lead.hookApproved}
                    onClick={() =>
                      patchLead(
                        lead.id,
                        { status: 'listo', hookApproved: true },
                        { actor: 'consultor', text: 'Aprobó el gancho y marcó el lead como listo para contactar.' }
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#141210] px-4 py-2.5 text-[13px] font-medium text-[#F6F3EE] hover:bg-[#183328] disabled:cursor-default disabled:bg-[#183328]"
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    {lead.status === 'listo' && lead.hookApproved ? 'Aprobado' : 'Aprobar y marcar listo'}
                  </button>
                  <button
                    type="button"
                    disabled={!lead.hookApproved}
                    onClick={copyHook}
                    title={lead.hookApproved ? undefined : 'Aprueba el gancho antes de usarlo'}
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[13px] font-medium text-[#183328] hover:underline disabled:cursor-not-allowed disabled:text-[#A29A90] disabled:no-underline"
                  >
                    {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <ClipboardCopy className="h-4 w-4" aria-hidden="true" />}
                    {copied ? 'Copiado' : 'Copiar gancho'}
                  </button>
                </div>
              </Layer>

              {/* Traceability */}
              <Layer icon={<History className="h-4 w-4" aria-hidden="true" />} kicker="Trazabilidad" title="Historial">
                <ol className="space-y-2.5">
                  {lead.history.map((h, i) => (
                    <li key={`${h.at}-${i}`} className="flex gap-3 text-[13px]">
                      <span className="w-20 shrink-0 font-mono text-[11px] uppercase tracking-[0.1em] text-[#8C5A3C]">
                        {h.actor}
                      </span>
                      <span className="min-w-0 flex-1 text-[#1A1714]">{h.text}</span>
                      <span className="hidden shrink-0 text-[11px] text-[#8A8178] sm:block">{formatDate(h.at)}</span>
                    </li>
                  ))}
                </ol>
              </Layer>
            </section>
          ) : (
            <section className="flex min-h-[320px] items-center justify-center rounded-2xl border border-dashed border-[#DCD5CA] p-8 text-center text-[14px] text-[#5C544B]">
              {loaded ? 'Selecciona un lead para ver su lectura.' : 'Cargando…'}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

function Layer({
  icon,
  kicker,
  title,
  note,
  tone,
  children,
}: {
  icon: React.ReactNode;
  kicker: string;
  title: string;
  note?: string;
  tone?: 'draft';
  children: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-2xl border p-5 sm:p-6 ${
        tone === 'draft' ? 'border-dashed border-[#B9AFA2] bg-[#FBF9F5]' : 'border-[#DCD5CA] bg-white'
      }`}
    >
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-[#8C5A3C]">{icon}</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8C5A3C]">{kicker}</span>
          <h2 className="text-[15px] font-semibold">{title}</h2>
        </div>
        {note && <p className="text-[12px] text-[#5C544B]">{note}</p>}
      </div>
      {children}
    </div>
  );
}

function Row({ label, value, wide }: { label: string; value?: string | null; wide?: boolean }) {
  return (
    <div className={wide ? 'sm:col-span-2' : undefined}>
      <dt className="text-[11px] uppercase tracking-[0.12em] text-[#8A8178]">{label}</dt>
      <dd className={`mt-0.5 break-words ${value ? 'text-[#1A1714]' : 'italic text-[#A29A90]'}`}>
        {value || 'Sin respuesta'}
      </dd>
    </div>
  );
}

function SourcedList({ title, items, empty }: { title: string; items: SourcedItem[]; empty: string }) {
  return (
    <div>
      <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#5C544B]">{title}</p>
      {items.length ? (
        <ul className="mt-2 space-y-2.5">
          {items.map((it, i) => (
            <li key={i} className="text-[13px] leading-relaxed">
              <span className="text-[#1A1714]">{it.text}</span>
              <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.1em] text-[#8C5A3C]">
                Fuente: {it.source}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-[13px] italic text-[#A29A90]">{empty}</p>
      )}
    </div>
  );
}
