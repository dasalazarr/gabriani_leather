'use client';

import { useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Copy,
  Eye,
  FileText,
  Layers,
  MessageSquare,
  Printer,
  RotateCcw,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import {
  B2B_ADDONS,
  B2B_PRODUCT_LINES,
  CLOSURE_STYLES,
  ECUADOR_CITIES,
  EMBOSSING_TECHNIQUES,
  HARDWARE_FINISHES,
  LEATHER_TONES,
  LINING_OPTIONS,
  LOGO_PLACEMENTS,
  LOGO_SCALES,
  MATERIAL_TEXTURES,
  QUOTE_SCENARIOS,
  STITCH_THREADS,
  VOLUME_TIERS,
  getNextTierHint,
  getTierForQuantity,
  type B2BProductId,
  type ClosureStyleId,
  type EmbossingId,
  type HardwareFinishId,
  type LeatherToneId,
  type LiningOptionId,
  type LogoPlacementId,
  type LogoScaleId,
  type MaterialTextureId,
  type ProductFormatId,
  type QuoteScenarioId,
  type StitchThreadId,
} from '@/lib/gabriani-data';
import EditorialImage from './EditorialImage';
import LeatherSpecimenStage, {
  type SpecimenViewMode,
  type StudioLightingMode,
} from './LeatherSpecimenStage';

type StudioStep = 1 | 2 | 3 | 4 | 5;

const STUDIO_STEPS: { id: StudioStep; code: string; label: string }[] = [
  { id: 1, code: '01', label: 'Pieza' },
  { id: 2, code: '02', label: 'Material' },
  { id: 3, code: '03', label: 'Sello' },
  { id: 4, code: '04', label: 'Volumen' },
  { id: 5, code: '05', label: 'Proforma' },
];

function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

function addBusinessDays(start: Date, days: number): Date {
  const result = new Date(start);
  let added = 0;
  while (added < days) {
    result.setDate(result.getDate() + 1);
    const dow = result.getDay();
    if (dow !== 0 && dow !== 6) {
      added += 1;
    }
  }
  return result;
}

function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function countBusinessDaysUntil(isoDate: string): number | null {
  if (!isoDate) return null;
  const target = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  const now = new Date();
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0);
  if (target <= cursor) return 0;
  let count = 0;
  while (cursor < target && count < 180) {
    cursor.setDate(cursor.getDate() + 1);
    const dow = cursor.getDay();
    if (dow !== 0 && dow !== 6) count += 1;
  }
  return count;
}

function resolveInitialPreset(
  sectorParam: string | null,
  piezaParam: string | null
) {
  const matchedScenario =
    QUOTE_SCENARIOS.find((s) => s.id === sectorParam) ?? QUOTE_SCENARIOS[0];
  const matchedProduct =
    B2B_PRODUCT_LINES.find((p) => p.id === piezaParam) ??
    B2B_PRODUCT_LINES.find((p) => p.id === matchedScenario.recommendedProductId) ??
    B2B_PRODUCT_LINES[0];

  const useProductDefaults = Boolean(
    piezaParam && B2B_PRODUCT_LINES.some((p) => p.id === piezaParam)
  );

  return {
    scenarioId: matchedScenario.id as QuoteScenarioId,
    productId: matchedProduct.id as B2BProductId,
    toneId: (useProductDefaults
      ? matchedProduct.defaultTone
      : matchedScenario.recommendedToneId) as LeatherToneId,
    textureId: (useProductDefaults
      ? matchedProduct.defaultTexture
      : matchedScenario.recommendedTextureId) as MaterialTextureId,
    liningId: (useProductDefaults
      ? matchedProduct.defaultLining
      : matchedScenario.recommendedLiningId) as LiningOptionId,
    closureId: (useProductDefaults
      ? matchedProduct.defaultClosure
      : matchedScenario.recommendedClosureId) as ClosureStyleId,
    embossingId: matchedScenario.recommendedEmbossingId as EmbossingId,
    quantity: matchedScenario.recommendedQty,
  };
}

interface CorporateContactForm {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  city: string;
  notes: string;
}

export default function AtelierQuoteStudio() {
  const searchParams = useSearchParams();
  const initialPreset = useMemo(
    () => resolveInitialPreset(searchParams.get('sector'), searchParams.get('pieza')),
    [searchParams]
  );
  // Optional hand-off from the onboarding (/cotizador?estudio=1&marca=…&ciudad=…&cantidad=…)
  const onboardingBrand = (searchParams.get('marca') ?? '').trim().slice(0, 40);
  const onboardingCity = searchParams.get('ciudad') ?? '';
  const onboardingQty = Number(searchParams.get('cantidad'));

  // Navigation & Stage State
  const [step, setStep] = useState<StudioStep>(1);
  const [viewMode, setViewMode] = useState<SpecimenViewMode>('exterior');
  const [lighting, setLighting] = useState<StudioLightingMode>('taller');

  // Deeply Parameterized Product Configuration
  const [activeScenarioId, setActiveScenarioId] = useState<QuoteScenarioId>(
    () => initialPreset.scenarioId
  );
  const [productId, setProductId] = useState<B2BProductId>(() => initialPreset.productId);
  const [formatId, setFormatId] = useState<ProductFormatId>('estandar');
  const [toneId, setToneId] = useState<LeatherToneId>(() => initialPreset.toneId);
  const [textureId, setTextureId] = useState<MaterialTextureId>(
    () => initialPreset.textureId
  );
  const [liningId, setLiningId] = useState<LiningOptionId>(() => initialPreset.liningId);
  const [threadId, setThreadId] = useState<StitchThreadId>('tono');
  const [hardwareId, setHardwareId] = useState<HardwareFinishId>('bronce-envejecido');
  const [closureId, setClosureId] = useState<ClosureStyleId>(() => initialPreset.closureId);
  const [embossingId, setEmbossingId] = useState<EmbossingId>(
    () => initialPreset.embossingId
  );

  // Branding & Logo Parameters
  const [brandMark, setBrandMark] = useState(() =>
    onboardingBrand ? onboardingBrand.toUpperCase() : 'TU EMPRESA'
  );
  const [brandSubline, setBrandSubline] = useState('');
  const [uploadedLogoUrl, setUploadedLogoUrl] = useState<string | null>(null);
  const [uploadedLogoName, setUploadedLogoName] = useState<string | null>(null);
  const [logoPlacement, setLogoPlacement] = useState<LogoPlacementId>('centro-clasico');
  const [logoScale, setLogoScale] = useState<LogoScaleId>('equilibrado');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Volume, Add-ons & Timeline
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [quantity, setQuantity] = useState<number>(() =>
    Number.isFinite(onboardingQty) && onboardingQty > 0
      ? Math.min(5000, Math.round(onboardingQty))
      : initialPreset.quantity
  );
  const [desiredDate, setDesiredDate] = useState<string>(() =>
    toIsoDate(addBusinessDays(new Date(), 18))
  );

  // Executive Proforma Submission State
  const [contact, setContact] = useState<CorporateContactForm>({
    fullName: '',
    company: onboardingBrand,
    email: '',
    phone: '',
    city: (ECUADOR_CITIES as readonly string[]).includes(onboardingCity) ? onboardingCity : 'Quito',
    notes: '',
  });
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof CorporateContactForm, string>>>(
    {}
  );
  const [proformaCode, setProformaCode] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Resolved Entities
  const product = useMemo(
    () => B2B_PRODUCT_LINES.find((p) => p.id === productId) ?? B2B_PRODUCT_LINES[0],
    [productId]
  );
  const format = useMemo(
    () => product.formats.find((f) => f.id === formatId) ?? product.formats[0],
    [product, formatId]
  );
  const tone = useMemo(
    () => LEATHER_TONES.find((t) => t.id === toneId) ?? LEATHER_TONES[0],
    [toneId]
  );
  const texture = useMemo(
    () => MATERIAL_TEXTURES.find((m) => m.id === textureId) ?? MATERIAL_TEXTURES[0],
    [textureId]
  );
  const lining = useMemo(
    () => LINING_OPTIONS.find((l) => l.id === liningId) ?? LINING_OPTIONS[0],
    [liningId]
  );
  const thread = useMemo(
    () => STITCH_THREADS.find((s) => s.id === threadId) ?? STITCH_THREADS[0],
    [threadId]
  );
  const hardware = useMemo(
    () => HARDWARE_FINISHES.find((h) => h.id === hardwareId) ?? HARDWARE_FINISHES[0],
    [hardwareId]
  );
  const closure = useMemo(
    () => CLOSURE_STYLES.find((c) => c.id === closureId) ?? CLOSURE_STYLES[0],
    [closureId]
  );
  const embossing = useMemo(
    () => EMBOSSING_TECHNIQUES.find((e) => e.id === embossingId) ?? EMBOSSING_TECHNIQUES[0],
    [embossingId]
  );
  const activeScenario = useMemo(
    () => QUOTE_SCENARIOS.find((s) => s.id === activeScenarioId) ?? QUOTE_SCENARIOS[0],
    [activeScenarioId]
  );

  // Pricing & Lead-Time Calculation Engine
  const safeQuantity = Math.max(product.minOrder, Math.min(5000, quantity || product.minOrder));
  const tier = useMemo(() => getTierForQuantity(safeQuantity), [safeQuantity]);
  const nextTierHint = useMemo(() => getNextTierHint(safeQuantity), [safeQuantity]);

  const addonsUnitTotal = useMemo(
    () =>
      B2B_ADDONS.filter((a) => selectedAddonIds.includes(a.id)).reduce(
        (sum, a) => sum + a.unitPrice,
        0
      ),
    [selectedAddonIds]
  );

  const standardLeadDays = product.leadDaysBase + tier.extraLeadDays;
  const businessDaysRequested = useMemo(
    () => countBusinessDaysUntil(desiredDate),
    [desiredDate]
  );
  const isPriorityProduction =
    businessDaysRequested !== null &&
    businessDaysRequested > 0 &&
    businessDaysRequested < standardLeadDays;

  const pricing = useMemo(() => {
    const basePiece = product.baseUnitPrice * format.priceMultiplier * texture.multiplier;
    const finishesSurcharge =
      lining.unitSurcharge +
      hardware.unitSurcharge +
      closure.unitSurcharge +
      embossing.unitSurcharge;
    const rawUnit = basePiece + finishesSurcharge + addonsUnitTotal;
    const discountedUnit = rawUnit * (1 - tier.discountRate);
    const subtotal = discountedUnit * safeQuantity;
    const priorityFee = isPriorityProduction ? Math.round(subtotal * 0.08) : 0;
    const setupFee = embossing.setupFee;
    const totalUsd = subtotal + setupFee + priorityFee;
    const volumeSavings = (rawUnit - discountedUnit) * safeQuantity;

    return {
      basePiece,
      finishesSurcharge,
      rawUnit,
      discountedUnit,
      subtotal,
      priorityFee,
      setupFee,
      totalUsd,
      volumeSavings,
    };
  }, [
    product.baseUnitPrice,
    format.priceMultiplier,
    texture.multiplier,
    lining.unitSurcharge,
    hardware.unitSurcharge,
    closure.unitSurcharge,
    embossing.unitSurcharge,
    embossing.setupFee,
    addonsUnitTotal,
    tier.discountRate,
    safeQuantity,
    isPriorityProduction,
  ]);

  // Handlers
  const applyScenario = (scenarioId: QuoteScenarioId) => {
    const matched = QUOTE_SCENARIOS.find((s) => s.id === scenarioId);
    if (!matched) return;
    setActiveScenarioId(scenarioId);
    setProductId(matched.recommendedProductId);
    setFormatId('estandar');
    setToneId(matched.recommendedToneId);
    setTextureId(matched.recommendedTextureId);
    setLiningId(matched.recommendedLiningId);
    setClosureId(matched.recommendedClosureId);
    setEmbossingId(matched.recommendedEmbossingId);
    setQuantity(matched.recommendedQty);
    setProformaCode(null);
  };

  const handleSelectProduct = (nextProductId: B2BProductId) => {
    const next = B2B_PRODUCT_LINES.find((p) => p.id === nextProductId);
    if (!next) return;
    setProductId(next.id);
    setFormatId('estandar');
    setToneId(next.defaultTone);
    setTextureId(next.defaultTexture);
    setLiningId(next.defaultLining);
    setClosureId(next.defaultClosure);
    if (quantity < next.minOrder) {
      setQuantity(next.minOrder);
    }
    setProformaCode(null);
  };

  const toggleAddon = (addonId: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
  };

  const handleLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (uploadedLogoUrl) {
      URL.revokeObjectURL(uploadedLogoUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setUploadedLogoUrl(nextUrl);
    setUploadedLogoName(file.name);
    setViewMode('exterior');
  };

  const handleClearLogo = () => {
    if (uploadedLogoUrl) {
      URL.revokeObjectURL(uploadedLogoUrl);
    }
    setUploadedLogoUrl(null);
    setUploadedLogoName(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleResetStudio = () => {
    handleClearLogo();
    applyScenario(activeScenarioId);
    setBrandMark('TU EMPRESA');
    setBrandSubline('');
    setThreadId('tono');
    setHardwareId('bronce-envejecido');
    setLogoPlacement('centro-clasico');
    setLogoScale('equilibrado');
    setSelectedAddonIds([]);
    setViewMode('exterior');
    setLighting('taller');
    setStep(1);
  };

  const buildSpecPlainText = (code: string) => {
    const selectedAddonsNames = B2B_ADDONS.filter((a) =>
      selectedAddonIds.includes(a.id)
    ).map((a) => a.name);

    const placementLabel =
      LOGO_PLACEMENTS.find((p) => p.id === logoPlacement)?.label ?? 'Centro Clásico';
    const scaleLabel =
      LOGO_SCALES.find((s) => s.id === logoScale)?.label ?? 'Equilibrado';

    return [
      `PROFORMA EJECUTIVA GABRIANI · ${code}`,
      `Taller Nayón, Ecuador · Est. 2004`,
      ``,
      `CLIENTE: ${contact.fullName} (${contact.company})`,
      `CIUDAD: ${contact.city} | TEL: ${contact.phone} | EMAIL: ${contact.email}`,
      ``,
      `ESPECIFICACIÓN TÉCNICA:`,
      `• Pieza: ${product.name} (${product.sku})`,
      `• Formato: ${format.label} (${format.dimensions})`,
      `• Material: ${texture.name} (Calibre ${texture.thicknessMm})`,
      `• Color de piel: ${tone.name}`,
      `• Forro interior: ${lining.name}`,
      `• Hilo de costura: ${thread.name}`,
      `• Cierre: ${closure.name}`,
      `• Herraje metálico: ${hardware.name}`,
      `• Grabado: ${embossing.name} (${placementLabel}, escala ${scaleLabel})`,
      `• Marca / Leyenda: ${brandMark.trim() || 'TU EMPRESA'}${brandSubline.trim() ? ` — ${brandSubline.trim()}` : ''}${uploadedLogoName ? ` [Archivo: ${uploadedLogoName}]` : ''}`,
      selectedAddonsNames.length > 0
        ? `• Complementos: ${selectedAddonsNames.join(', ')}`
        : null,
      ``,
      `VOLUMEN Y CRONOGRAMA:`,
      `• Cantidad: ${safeQuantity} unidades (${tier.label})`,
      `• Fecha objetivo: ${desiredDate}${isPriorityProduction ? ' (Producción prioritaria +8%)' : ` (Plazo estándar ~${standardLeadDays} días hábiles)`}`,
      ``,
      `RESUMEN ECONÓMICO (USD):`,
      `• Valor unitario estimado: ${formatUsd(pricing.discountedUnit)}`,
      `• Subtotal lote: ${formatUsd(pricing.subtotal)}`,
      `• Troquel / matriz única: ${formatUsd(pricing.setupFee)}`,
      pricing.priorityFee > 0
        ? `• Prioridad de taller (+8%): ${formatUsd(pricing.priorityFee)}`
        : null,
      `• TOTAL ESTIMADO (antes de IVA): ${formatUsd(pricing.totalUsd)}`,
      contact.notes.trim() ? `\nNOTAS: ${contact.notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleProformaSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Partial<Record<keyof CorporateContactForm, string>> = {};
    if (!contact.fullName.trim()) errs.fullName = 'Ingresa tu nombre completo.';
    if (!contact.company.trim()) errs.company = 'Indica tu empresa o institución.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim())) {
      errs.email = 'Ingresa un correo electrónico válido.';
    }
    if (contact.phone.replace(/\D/g, '').length < 9) {
      errs.phone = 'Ingresa un número de WhatsApp o teléfono válido.';
    }

    if (Object.keys(errs).length > 0) {
      setFormErrors(errs);
      return;
    }

    setFormErrors({});
    const randomSuffix = String(Math.floor(1000 + Math.random() * 9000));
    setProformaCode(`PRO-GAB-2026-${randomSuffix}`);
  };

  const handleCopyProforma = async () => {
    if (!proformaCode) return;
    try {
      await navigator.clipboard.writeText(buildSpecPlainText(proformaCode));
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2600);
    } catch {
      // Ignore clipboard failures in restricted frames
    }
  };

  const whatsappUrl = proformaCode
    ? `https://wa.me/593987532030?text=${encodeURIComponent(buildSpecPlainText(proformaCode))}`
    : '#';

  const scrollPanelTop = () => {
    const el = document.getElementById('studio-controls-scroll');
    if (el) el.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToStep = (next: StudioStep) => {
    setStep(next);
    scrollPanelTop();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#F6F3EE] text-[#1A1714] lg:h-screen lg:overflow-hidden">
        {/* Strict 3-Zone Immersive Studio Header */}
        <header className="no-print z-30 shrink-0 border-b border-[#DCD5CA] bg-[#F6F3EE]">
          <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
            {/* Zone 1: Back + Wordmark */}
            <div className="flex items-center gap-5 shrink-0">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#5C544B] whitespace-nowrap transition-colors hover:text-[#1A1714]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Volver</span>
              </Link>
              <span className="h-4 w-px bg-[#DCD5CA]" aria-hidden="true" />
              <Link
                href="/"
                className="font-serif text-lg font-medium tracking-[0.26em] text-[#1A1714] whitespace-nowrap sm:text-xl"
              >
                GABRIANI
              </Link>
            </div>

            {/* Zone 2: 5-Step Interactive Studio Navigator */}
            <nav
              aria-label="Pasos del cotizador"
              className="hidden items-center gap-6 xl:flex"
            >
              {STUDIO_STEPS.map((item) => {
                const isActive = step === item.id;
                const isDone = step > item.id || Boolean(proformaCode);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goToStep(item.id)}
                    className={`relative py-2 text-[11px] uppercase tracking-[0.18em] whitespace-nowrap transition-colors ${
                      isActive
                        ? 'font-semibold text-[#1A1714]'
                        : isDone
                          ? 'text-[#183328] hover:text-[#1A1714]'
                          : 'text-[#5C544B] hover:text-[#1A1714]'
                    }`}
                  >
                    <span className="mr-1.5 font-mono text-[10px] text-[#8C5A3C] tabular-nums">
                      {item.code}
                    </span>
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-[15px] h-[2px] bg-[#1A1714]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Live Total + Single Primary Action */}
            <div className="flex items-center gap-4 shrink-0">
              <div className="hidden text-right sm:block">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#5C544B]">
                  Est. {safeQuantity} uds
                </p>
                <p className="font-mono text-sm font-semibold text-[#1A1714] tabular-nums">
                  {formatUsd(pricing.totalUsd)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => goToStep(5)}
                className="bg-[#141210] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F6F3EE] whitespace-nowrap transition-colors hover:bg-[#183328]"
              >
                {proformaCode ? 'Ver Proforma' : 'Generar Proforma'}
              </button>
            </div>
          </div>

          {/* Compact Mobile / Tablet Step Strip */}
          <div className="flex overflow-x-auto border-t border-[#DCD5CA] bg-[#ECE7DF]/50 px-4 xl:hidden">
            {STUDIO_STEPS.map((item) => {
              const isActive = step === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToStep(item.id)}
                  className={`flex-1 border-b-2 px-3 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] whitespace-nowrap transition-colors ${
                    isActive
                      ? 'border-[#1A1714] text-[#1A1714]'
                      : 'border-transparent text-[#5C544B]'
                  }`}
                >
                  <span className="mr-1 font-mono text-[#8C5A3C]">{item.code}</span>
                  {item.label}
                </button>
              );
            })}
          </div>
        </header>

        {/* Full-Viewport Split Interactive Atelier */}
        <main className="flex flex-1 flex-col lg:flex-row lg:overflow-hidden">
          {/* LEFT 56%: Fixed Immersive Live Specimen Stage */}
          <section
            aria-label="Muestra en vivo de marroquinería"
            className="no-print h-[520px] w-full shrink-0 border-b border-[#DCD5CA] lg:h-full lg:w-[56%] lg:border-r lg:border-b-0"
          >
            <LeatherSpecimenStage
              product={product}
              format={format}
              tone={tone}
              texture={texture}
              lining={lining}
              thread={thread}
              hardware={hardware}
              closure={closure}
              embossing={embossing}
              brandMark={brandMark}
              brandSubline={brandSubline}
              uploadedLogoUrl={uploadedLogoUrl}
              logoPlacement={logoPlacement}
              logoScale={logoScale}
              viewMode={viewMode}
              lighting={lighting}
              quantity={safeQuantity}
              onChangeViewMode={setViewMode}
              onChangeLighting={setLighting}
            />
          </section>

          {/* RIGHT 44%: Scrollable Parameterization Panel + Sticky Footer */}
          <section className="flex flex-1 flex-col bg-[#F6F3EE] lg:h-full lg:w-[44%] lg:overflow-hidden">
            <div
              id="studio-controls-scroll"
              className="flex-1 overflow-y-auto px-5 py-7 sm:px-8 lg:px-9"
            >
              <AnimatePresence mode="wait">
                {/* STEP 01: PIEZA, ESCENARIO Y FORMATO */}
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-8"
                  >
                    <div className="flex items-start justify-between gap-4 border-b border-[#DCD5CA] pb-5">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C5A3C]">
                          Paso 01 / 05 · Taller Nayón
                        </p>
                        <h1 className="mt-1.5 font-serif text-3xl font-normal text-[#1A1714]">
                          Elige la pieza y su formato
                        </h1>
                      </div>
                      <button
                        type="button"
                        onClick={handleResetStudio}
                        title="Restablecer configuración"
                        className="inline-flex items-center gap-1.5 border border-[#DCD5CA] px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#5C544B] transition-colors hover:border-[#1A1714] hover:text-[#1A1714]"
                      >
                        <RotateCcw className="h-3 w-3" />
                        Reiniciar
                      </button>
                    </div>

                    {/* Sector Quick Presets */}
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A1714]">
                        Recetas recomendadas por sector
                      </p>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        {QUOTE_SCENARIOS.map((sc) => {
                          const active = activeScenarioId === sc.id;
                          return (
                            <button
                              key={sc.id}
                              type="button"
                              onClick={() => applyScenario(sc.id)}
                              className={`border px-3.5 py-2.5 text-left transition-colors ${
                                active
                                  ? 'border-[#183328] bg-[#183328] text-[#F6F3EE]'
                                  : 'border-[#DCD5CA] bg-transparent text-[#1A1714] hover:border-[#1A1714]'
                              }`}
                            >
                              <span
                                className={`font-mono text-[10px] ${
                                  active ? 'text-[#CFA972]' : 'text-[#8C5A3C]'
                                }`}
                              >
                                {sc.index}
                              </span>
                              <p className="mt-0.5 text-xs font-medium leading-snug">
                                {sc.title}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                      <p className="mt-3 bg-[#ECE7DF] px-4 py-3 text-xs leading-relaxed text-[#5C544B]">
                        {activeScenario.rationale}
                      </p>
                    </div>

                    {/* Product Line Selector */}
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A1714]">
                        Línea de producto
                      </p>
                      <div className="mt-3 space-y-2.5">
                        {B2B_PRODUCT_LINES.map((line) => {
                          const selected = line.id === productId;
                          return (
                            <button
                              key={line.id}
                              type="button"
                              onClick={() => handleSelectProduct(line.id)}
                              className={`flex w-full items-center gap-4 border p-3 text-left transition-colors ${
                                selected
                                  ? 'border-[#1A1714] bg-[#ECE7DF]'
                                  : 'border-[#DCD5CA] bg-transparent hover:border-[#1A1714]/50'
                              }`}
                            >
                              <div className="relative h-14 w-14 shrink-0 overflow-hidden bg-[#141210]">
                                <EditorialImage
                                  src={line.image}
                                  alt={line.name}
                                  sizes="56px"
                                  fallbackLabel={line.sku}
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-baseline justify-between gap-2">
                                  <p className="truncate text-xs font-semibold text-[#1A1714]">
                                    {line.name}
                                  </p>
                                  <span className="font-mono text-xs font-medium text-[#183328] tabular-nums shrink-0">
                                    desde {formatUsd(line.baseUnitPrice)}
                                  </span>
                                </div>
                                <p className="mt-0.5 line-clamp-1 text-[11px] text-[#5C544B]">
                                  {line.specs}
                                </p>
                                <p className="mt-1 font-mono text-[10px] text-[#8C5A3C] tabular-nums">
                                  Mín. {line.minOrder} uds · {line.vertical}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Physical Format & Dimensions */}
                    <div>
                      <div className="flex items-baseline justify-between">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A1714]">
                          Formato físico y dimensiones
                        </p>
                        <span className="font-mono text-[10px] text-[#8C5A3C] tabular-nums">
                          {format.dimensions}
                        </span>
                      </div>
                      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {product.formats.map((fmt) => {
                          const selected = fmt.id === format.id;
                          return (
                            <button
                              key={fmt.id}
                              type="button"
                              onClick={() => setFormatId(fmt.id)}
                              className={`border p-3 text-left transition-colors ${
                                selected
                                  ? 'border-[#1A1714] bg-[#141210] text-[#F6F3EE]'
                                  : 'border-[#DCD5CA] bg-transparent text-[#1A1714] hover:border-[#1A1714]'
                              }`}
                            >
                              <p className="text-xs font-medium">{fmt.label}</p>
                              <p
                                className={`mt-1 font-mono text-[10px] tabular-nums ${
                                  selected ? 'text-[#CFA972]' : 'text-[#5C544B]'
                                }`}
                              >
                                {fmt.dimensions}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Complement Add-ons */}
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A1714]">
                        Complementos de presentación (opcional)
                      </p>
                      <div className="mt-3 space-y-2">
                        {B2B_ADDONS.map((addon) => {
                          const checked = selectedAddonIds.includes(addon.id);
                          return (
                            <button
                              key={addon.id}
                              type="button"
                              onClick={() => toggleAddon(addon.id)}
                              className={`flex w-full items-center justify-between gap-3 border px-3.5 py-3 text-left transition-colors ${
                                checked
                                  ? 'border-[#183328] bg-[#ECE7DF]'
                                  : 'border-[#DCD5CA] hover:border-[#1A1714]/50'
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <span
                                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border ${
                                    checked
                                      ? 'border-[#183328] bg-[#183328] text-[#F6F3EE]'
                                      : 'border-[#5C544B]/50'
                                  }`}
                                >
                                  {checked && <Check className="h-3 w-3" />}
                                </span>
                                <div>
                                  <p className="text-xs font-medium text-[#1A1714]">
                                    {addon.name}
                                  </p>
                                  <p className="text-[11px] text-[#5C544B]">{addon.detail}</p>
                                </div>
                              </div>
                              <span className="font-mono text-xs text-[#183328] tabular-nums shrink-0">
                                +{formatUsd(addon.unitPrice)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 02: PIEL, COLOR, FORRO, HILO, CIERRE Y HERRAJES */}
                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-8"
                  >
                    <div className="border-b border-[#DCD5CA] pb-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C5A3C]">
                        Paso 02 / 05 · Curtiembre y Acabados
                      </p>
                      <h2 className="mt-1.5 font-serif text-3xl font-normal text-[#1A1714]">
                        Piel, forro interior y herrajes
                      </h2>
                      <p className="mt-1.5 text-xs text-[#5C544B]">
                        Cada selección adapta el grano, el interior y los componentes metálicos en
                        la muestra en vivo.
                      </p>
                    </div>

                    {/* 1. Material Texture */}
                    <div>
                      <div className="flex items-baseline justify-between">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A1714]">
                          Tipo y grano de piel
                        </p>
                        <button
                          type="button"
                          onClick={() => setViewMode('macro')}
                          className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8C5A3C] hover:text-[#1A1714]"
                        >
                          <Sparkles className="h-3 w-3" />
                          Ver grano en macro
                        </button>
                      </div>
                      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {MATERIAL_TEXTURES.map((mat) => {
                          const selected = mat.id === textureId;
                          return (
                            <button
                              key={mat.id}
                              type="button"
                              onClick={() => setTextureId(mat.id)}
                              className={`flex items-start gap-3 border p-3 text-left transition-colors ${
                                selected
                                  ? 'border-[#1A1714] bg-[#ECE7DF]'
                                  : 'border-[#DCD5CA] hover:border-[#1A1714]/50'
                              }`}
                            >
                              <span
                                aria-hidden="true"
                                className={`h-11 w-11 shrink-0 border border-black/20 ${mat.cssClass}`}
                                style={{ backgroundColor: tone.hex }}
                              />
                              <div className="min-w-0 flex-1">
                                <div className="flex items-baseline justify-between gap-1">
                                  <p className="text-xs font-semibold text-[#1A1714]">
                                    {mat.shortName}
                                  </p>
                                  <span className="font-mono text-[10px] text-[#8C5A3C] tabular-nums">
                                    {mat.thicknessMm}
                                  </span>
                                </div>
                                <p className="mt-1 text-[11px] leading-snug text-[#5C544B]">
                                  {mat.subtitle}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 2. Leather Color Tone */}
                    <div>
                      <div className="flex items-baseline justify-between">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A1714]">
                          Tono de curtiembre
                        </p>
                        <span className="font-mono text-[11px] text-[#183328]">
                          {tone.name}
                        </span>
                      </div>
                      <div className="mt-3 grid grid-cols-5 gap-2">
                        {LEATHER_TONES.map((item) => {
                          const selected = item.id === toneId;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setToneId(item.id)}
                              className={`flex flex-col items-center border p-2 transition-colors ${
                                selected
                                  ? 'border-[#1A1714] bg-[#ECE7DF]'
                                  : 'border-[#DCD5CA] hover:border-[#1A1714]/50'
                              }`}
                            >
                              <span
                                className={`h-9 w-full border border-black/20 ${texture.cssClass}`}
                                style={{ backgroundColor: item.hex }}
                              />
                              <span className="mt-1.5 text-center text-[10px] font-medium leading-tight text-[#1A1714]">
                                {item.name.split(' ')[0]}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      <p className="mt-2 text-[11px] text-[#5C544B]">{tone.description}</p>
                    </div>

                    {/* 3. Interior Lining */}
                    <div>
                      <div className="flex items-baseline justify-between">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A1714]">
                          Forro interior
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setViewMode(viewMode === 'interior' ? 'exterior' : 'interior')
                          }
                          className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#183328] hover:text-[#8C5A3C]"
                        >
                          <Layers className="h-3 w-3" />
                          {viewMode === 'interior' ? 'Volver a exterior' : 'Abrir interior'}
                        </button>
                      </div>
                      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {LINING_OPTIONS.map((item) => {
                          const selected = item.id === liningId;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => {
                                setLiningId(item.id);
                                setViewMode('interior');
                              }}
                              className={`flex items-center gap-3 border p-2.5 text-left transition-colors ${
                                selected
                                  ? 'border-[#1A1714] bg-[#ECE7DF]'
                                  : 'border-[#DCD5CA] hover:border-[#1A1714]/50'
                              }`}
                            >
                              <span
                                className={`h-8 w-8 shrink-0 border border-black/15 ${
                                  item.id === 'seda-marfil' ? '' : 'texture-suede'
                                }`}
                                style={{ backgroundColor: item.hex }}
                              />
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-xs font-medium text-[#1A1714]">
                                  {item.name}
                                </p>
                                <p className="font-mono text-[10px] text-[#5C544B] tabular-nums">
                                  {item.unitSurcharge > 0
                                    ? `+${formatUsd(item.unitSurcharge)}/ud`
                                    : 'Incluido'}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 4. Stitch Thread */}
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A1714]">
                        Hilo de costura manual
                      </p>
                      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {STITCH_THREADS.map((item) => {
                          const selected = item.id === threadId;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setThreadId(item.id)}
                              className={`flex items-center gap-2 border px-3 py-2 text-left transition-colors ${
                                selected
                                  ? 'border-[#1A1714] bg-[#141210] text-[#F6F3EE]'
                                  : 'border-[#DCD5CA] text-[#1A1714] hover:border-[#1A1714]'
                              }`}
                            >
                              <span
                                className="h-3 w-3 shrink-0 rounded-full border border-black/25"
                                style={{
                                  backgroundColor: item.hex ?? tone.stitchHex,
                                }}
                              />
                              <span className="truncate text-[11px] font-medium">
                                {item.name}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 5. Closure & Metal Hardware */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A1714]">
                          Sistema de cierre
                        </p>
                        <div className="mt-3 space-y-2">
                          {CLOSURE_STYLES.map((item) => {
                            const selected = item.id === closureId;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => {
                                  setClosureId(item.id);
                                  if (viewMode === 'interior') setViewMode('exterior');
                                }}
                                className={`w-full border px-3 py-2.5 text-left transition-colors ${
                                  selected
                                    ? 'border-[#1A1714] bg-[#ECE7DF]'
                                    : 'border-[#DCD5CA] hover:border-[#1A1714]/50'
                                }`}
                              >
                                <div className="flex items-baseline justify-between gap-2">
                                  <p className="text-xs font-medium text-[#1A1714]">
                                    {item.name}
                                  </p>
                                  <span className="font-mono text-[10px] text-[#8C5A3C] tabular-nums">
                                    {item.unitSurcharge > 0
                                      ? `+${formatUsd(item.unitSurcharge)}`
                                      : 'Base'}
                                  </span>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A1714]">
                          Herraje metálico
                        </p>
                        <div className="mt-3 space-y-2">
                          {HARDWARE_FINISHES.map((item) => {
                            const selected = item.id === hardwareId;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => {
                                  setHardwareId(item.id);
                                  if (viewMode === 'interior') setViewMode('exterior');
                                }}
                                className={`flex w-full items-center justify-between gap-2 border px-3 py-2.5 text-left transition-colors ${
                                  selected
                                    ? 'border-[#1A1714] bg-[#ECE7DF]'
                                    : 'border-[#DCD5CA] hover:border-[#1A1714]/50'
                                }`}
                              >
                                <div className="flex items-center gap-2.5">
                                  <span
                                    className="h-4 w-4 shrink-0 rounded-full border border-black/25"
                                    style={{
                                      background:
                                        item.id === 'sin-herraje'
                                          ? 'transparent'
                                          : `radial-gradient(circle at 30% 30%, ${item.highlightHex}, ${item.hex})`,
                                    }}
                                  />
                                  <span className="text-xs font-medium text-[#1A1714]">
                                    {item.name}
                                  </span>
                                </div>
                                <span className="font-mono text-[10px] text-[#8C5A3C] tabular-nums">
                                  {item.unitSurcharge > 0
                                    ? `+${formatUsd(item.unitSurcharge)}`
                                    : 'Base'}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 03: SELLO, LOGOTIPO Y DISPOSICIÓN */}
                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-8"
                  >
                    <div className="border-b border-[#DCD5CA] pb-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C5A3C]">
                        Paso 03 / 05 · Identidad de Marca
                      </p>
                      <h2 className="mt-1.5 font-serif text-3xl font-normal text-[#1A1714]">
                        Troquelado, logotipo y posición
                      </h2>
                      <p className="mt-1.5 text-xs text-[#5C544B]">
                        Escribe el nombre de tu institución o sube tu logotipo en PNG/SVG para
                        previsualizar el troquel en tiempo real.
                      </p>
                    </div>

                    {/* Text & Subline Inputs */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="studio-brand-mark"
                          className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A1714]"
                        >
                          Nombre o siglas a grabar
                        </label>
                        <input
                          id="studio-brand-mark"
                          type="text"
                          maxLength={28}
                          value={brandMark}
                          onChange={(e) => {
                            setBrandMark(e.target.value);
                            if (viewMode === 'interior') setViewMode('exterior');
                          }}
                          placeholder="Ej. EL RONDADOR / BANCO ANDES"
                          className="mt-2 w-full border border-[#DCD5CA] bg-[#F6F3EE] px-3.5 py-2.5 text-sm text-[#1A1714] focus:border-[#1A1714] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="studio-brand-subline"
                          className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A1714]"
                        >
                          Línea secundaria (opcional)
                        </label>
                        <input
                          id="studio-brand-subline"
                          type="text"
                          maxLength={32}
                          value={brandSubline}
                          onChange={(e) => {
                            setBrandSubline(e.target.value);
                            if (viewMode === 'interior') setViewMode('exterior');
                          }}
                          placeholder="Ej. DIRECTORIO 2026 · QUITO"
                          className="mt-2 w-full border border-[#DCD5CA] bg-[#F6F3EE] px-3.5 py-2.5 text-sm text-[#1A1714] focus:border-[#1A1714] focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Upload Custom Logo (PNG / SVG) */}
                    <div className="border border-dashed border-[#8C5A3C]/50 bg-[#ECE7DF]/55 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold text-[#1A1714]">
                            Previsualizar tu logotipo real (PNG o SVG)
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#5C544B]">
                            Se adapta automáticamente al acabado de bajo relieve o foil metálico.
                          </p>
                        </div>

                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/png,image/svg+xml,image/webp"
                          onChange={handleLogoUpload}
                          className="hidden"
                          id="logo-file-upload"
                        />

                        {uploadedLogoUrl ? (
                          <div className="flex items-center gap-2">
                            <span className="max-w-[140px] truncate font-mono text-[10px] text-[#183328]">
                              {uploadedLogoName}
                            </span>
                            <button
                              type="button"
                              onClick={handleClearLogo}
                              className="inline-flex items-center gap-1 border border-[#1A1714]/25 bg-[#F6F3EE] px-2.5 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#1A1714] hover:border-[#1A1714]"
                            >
                              <X className="h-3 w-3" />
                              Quitar
                            </button>
                          </div>
                        ) : (
                          <label
                            htmlFor="logo-file-upload"
                            className="inline-flex cursor-pointer items-center gap-2 bg-[#141210] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F6F3EE] transition-colors hover:bg-[#183328]"
                          >
                            <Upload className="h-3.5 w-3.5 text-[#CFA972]" />
                            Subir logo
                          </label>
                        )}
                      </div>
                    </div>

                    {/* Embossing Technique Selector */}
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A1714]">
                        Técnica de grabado
                      </p>
                      <div className="mt-3 space-y-2">
                        {EMBOSSING_TECHNIQUES.map((tech) => {
                          const selected = tech.id === embossingId;
                          return (
                            <button
                              key={tech.id}
                              type="button"
                              onClick={() => {
                                setEmbossingId(tech.id);
                                if (viewMode === 'interior') setViewMode('exterior');
                              }}
                              className={`flex w-full items-start justify-between gap-3 border p-3 text-left transition-colors ${
                                selected
                                  ? 'border-[#1A1714] bg-[#ECE7DF]'
                                  : 'border-[#DCD5CA] hover:border-[#1A1714]/50'
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <span
                                  className="mt-0.5 h-5 w-5 shrink-0 border border-black/25"
                                  style={{ backgroundColor: tech.previewColor }}
                                />
                                <div>
                                  <p className="text-xs font-semibold text-[#1A1714]">
                                    {tech.name}
                                  </p>
                                  <p className="mt-0.5 text-[11px] text-[#5C544B]">
                                    {tech.subtitle}
                                  </p>
                                </div>
                              </div>
                              <div className="text-right font-mono text-[10px] text-[#5C544B] tabular-nums shrink-0">
                                <p className="font-medium text-[#183328]">
                                  {tech.unitSurcharge > 0
                                    ? `+${formatUsd(tech.unitSurcharge)}/ud`
                                    : 'Base'}
                                </p>
                                <p>Matriz {formatUsd(tech.setupFee)}</p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Placement & Scale Controls */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A1714]">
                          Posición en portada
                        </p>
                        <div className="mt-3 space-y-2">
                          {LOGO_PLACEMENTS.map((pos) => {
                            const selected = pos.id === logoPlacement;
                            return (
                              <button
                                key={pos.id}
                                type="button"
                                onClick={() => {
                                  setLogoPlacement(pos.id);
                                  setViewMode('exterior');
                                }}
                                className={`w-full border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                                  selected
                                    ? 'border-[#1A1714] bg-[#141210] text-[#F6F3EE]'
                                    : 'border-[#DCD5CA] text-[#1A1714] hover:border-[#1A1714]'
                                }`}
                              >
                                {pos.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A1714]">
                          Escala del troquel
                        </p>
                        <div className="mt-3 space-y-2">
                          {LOGO_SCALES.map((sc) => {
                            const selected = sc.id === logoScale;
                            return (
                              <button
                                key={sc.id}
                                type="button"
                                onClick={() => {
                                  setLogoScale(sc.id);
                                  setViewMode('exterior');
                                }}
                                className={`flex w-full items-center justify-between border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                                  selected
                                    ? 'border-[#1A1714] bg-[#141210] text-[#F6F3EE]'
                                    : 'border-[#DCD5CA] text-[#1A1714] hover:border-[#1A1714]'
                                }`}
                              >
                                <span>{sc.label}</span>
                                <span className="font-mono text-[10px] opacity-70 tabular-nums">
                                  {Math.round(sc.factor * 100)}%
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 04: VOLUMEN, ESCALA Y FECHA DE ENTREGA */}
                {step === 4 && (
                  <motion.div
                    key="step-4"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-8"
                  >
                    <div className="border-b border-[#DCD5CA] pb-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C5A3C]">
                        Paso 04 / 05 · Escala y Cronograma
                      </p>
                      <h2 className="mt-1.5 font-serif text-3xl font-normal text-[#1A1714]">
                        Volumen del lote y entrega
                      </h2>
                      <p className="mt-1.5 text-xs text-[#5C544B]">
                        Los descuentos por producción artesanal a escala se aplican automáticamente
                        en nuestro taller de Nayón.
                      </p>
                    </div>

                    {/* Volume Tier Quick Selectors */}
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A1714]">
                        Escala de volumen
                      </p>
                      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {VOLUME_TIERS.map((vt) => {
                          const active = tier.id === vt.id;
                          return (
                            <button
                              key={vt.id}
                              type="button"
                              onClick={() =>
                                setQuantity(Math.max(product.minOrder, vt.defaultQty))
                              }
                              className={`border p-3 text-left transition-colors ${
                                active
                                  ? 'border-[#183328] bg-[#183328] text-[#F6F3EE]'
                                  : 'border-[#DCD5CA] text-[#1A1714] hover:border-[#1A1714]'
                              }`}
                            >
                              <p className="font-mono text-xs font-medium tabular-nums">
                                {vt.label}
                              </p>
                              <p
                                className={`mt-1 text-[10px] uppercase tracking-[0.14em] ${
                                  active ? 'text-[#CFA972]' : 'text-[#8C5A3C]'
                                }`}
                              >
                                {vt.discountRate > 0
                                  ? `-${Math.round(vt.discountRate * 100)}% escala`
                                  : 'Tarifa base'}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Exact Quantity Control */}
                    <div className="border border-[#DCD5CA] bg-[#ECE7DF]/45 p-5">
                      <div className="flex items-center justify-between gap-4">
                        <label
                          htmlFor="studio-qty-input"
                          className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1A1714]"
                        >
                          Cantidad exacta (unidades)
                        </label>
                        <input
                          id="studio-qty-input"
                          type="number"
                          min={product.minOrder}
                          max={5000}
                          value={quantity}
                          onChange={(e) => {
                            const val = parseInt(e.target.value, 10);
                            setQuantity(Number.isNaN(val) ? product.minOrder : val);
                          }}
                          className="w-28 border border-[#1A1714]/30 bg-[#F6F3EE] px-3 py-1.5 text-right font-mono text-base font-semibold text-[#1A1714] tabular-nums focus:border-[#1A1714] focus:outline-none"
                        />
                      </div>

                      <input
                        type="range"
                        aria-label="Selector deslizante de cantidad"
                        min={product.minOrder}
                        max={600}
                        step={5}
                        value={Math.min(600, safeQuantity)}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        className="mt-4 w-full accent-[#183328]"
                      />

                      <div className="mt-1.5 flex justify-between font-mono text-[10px] text-[#5C544B] tabular-nums">
                        <span>Mín. {product.minOrder} uds</span>
                        <span>150 uds (-22%)</span>
                        <span>500+ uds (-30%)</span>
                      </div>

                      {/* Automated Volume Breakpoint Nudge */}
                      {nextTierHint && (
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCD5CA] pt-4">
                          <p className="text-xs text-[#183328]">
                            Estás a{' '}
                            <strong className="font-mono tabular-nums">
                              {nextTierHint.targetQty - safeQuantity} unidades
                            </strong>{' '}
                            de desbloquear el{' '}
                            <strong>{nextTierHint.nextDiscountPercent}% de descuento</strong> por
                            escala.
                          </p>
                          <button
                            type="button"
                            onClick={() => setQuantity(nextTierHint.targetQty)}
                            className="bg-[#183328] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F6F3EE] transition-colors hover:bg-[#141210]"
                          >
                            Ajustar a {nextTierHint.targetQty} uds
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Delivery Date & Capacity Feasibility */}
                    <div className="border border-[#DCD5CA] p-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <label
                          htmlFor="studio-delivery-date"
                          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#1A1714]"
                        >
                          <Calendar className="h-4 w-4 text-[#8C5A3C]" />
                          Fecha estimada de entrega
                        </label>
                        <input
                          id="studio-delivery-date"
                          type="date"
                          value={desiredDate}
                          min={toIsoDate(addBusinessDays(new Date(), 5))}
                          onChange={(e) => setDesiredDate(e.target.value)}
                          className="border border-[#DCD5CA] bg-[#F6F3EE] px-3 py-1.5 font-mono text-xs text-[#1A1714] focus:border-[#1A1714] focus:outline-none"
                        />
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-[#5C544B]">
                        {isPriorityProduction ? (
                          <span className="text-[#8C3B2B]">
                            Plazo ajustado ({businessDaysRequested} días hábiles vs.{' '}
                            {standardLeadDays} estándar). Se asignará línea prioritaria en Nayón
                            (+8% sobre subtotal).
                          </span>
                        ) : (
                          <span>
                            Tiempo estándar de confección para {safeQuantity} uds:{' '}
                            <strong className="font-mono text-[#183328] tabular-nums">
                              {standardLeadDays} días hábiles
                            </strong>{' '}
                            con despacho asegurado a todo el Ecuador.
                          </span>
                        )}
                      </p>
                    </div>

                    {/* Transparent Financial Breakdown */}
                    <div className="border border-[#1A1714]/20 bg-[#ECE7DF]/55 p-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A1714]">
                        Desglose transparente (USD)
                      </p>
                      <dl className="mt-4 space-y-2 text-xs">
                        <div className="flex justify-between">
                          <dt className="text-[#5C544B]">
                            Pieza base ({format.label} · {texture.shortName})
                          </dt>
                          <dd className="font-mono text-[#1A1714] tabular-nums">
                            {formatUsd(pricing.basePiece)}/ud
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-[#5C544B]">
                            Forro, cierre, herraje y técnica de grabado
                          </dt>
                          <dd className="font-mono text-[#1A1714] tabular-nums">
                            +{formatUsd(pricing.finishesSurcharge)}/ud
                          </dd>
                        </div>
                        {addonsUnitTotal > 0 && (
                          <div className="flex justify-between">
                            <dt className="text-[#5C544B]">Complementos seleccionados</dt>
                            <dd className="font-mono text-[#1A1714] tabular-nums">
                              +{formatUsd(addonsUnitTotal)}/ud
                            </dd>
                          </div>
                        )}
                        {tier.discountRate > 0 && (
                          <div className="flex justify-between text-[#183328]">
                            <dt>
                              Descuento por volumen ({Math.round(tier.discountRate * 100)}%)
                            </dt>
                            <dd className="font-mono font-medium tabular-nums">
                              -{formatUsd(pricing.volumeSavings)}
                            </dd>
                          </div>
                        )}
                        <div className="flex justify-between border-t border-[#DCD5CA] pt-2.5">
                          <dt className="text-[#5C544B]">
                            Subtotal ({safeQuantity} uds × {formatUsd(pricing.discountedUnit)})
                          </dt>
                          <dd className="font-mono font-medium text-[#1A1714] tabular-nums">
                            {formatUsd(pricing.subtotal)}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-[#5C544B]">
                            Troquel / matriz única ({embossing.name})
                          </dt>
                          <dd className="font-mono text-[#1A1714] tabular-nums">
                            {formatUsd(pricing.setupFee)}
                          </dd>
                        </div>
                        {pricing.priorityFee > 0 && (
                          <div className="flex justify-between text-[#8C3B2B]">
                            <dt>Producción prioritaria (+8%)</dt>
                            <dd className="font-mono tabular-nums">
                              {formatUsd(pricing.priorityFee)}
                            </dd>
                          </div>
                        )}
                        <div className="flex items-baseline justify-between border-t border-[#1A1714]/25 pt-3">
                          <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1A1714]">
                            Total Estimado (antes de IVA)
                          </dt>
                          <dd className="font-mono text-lg font-semibold text-[#183328] tabular-nums">
                            {formatUsd(pricing.totalUsd)}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </motion.div>
                )}

                {/* STEP 05: PROFORMA EJECUTIVA */}
                {step === 5 && (
                  <motion.div
                    key="step-5"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    {!proformaCode ? (
                      <>
                        <div className="border-b border-[#DCD5CA] pb-5">
                          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C5A3C]">
                            Paso 05 / 05 · Emisión de Proforma
                          </p>
                          <h2 className="mt-1.5 font-serif text-3xl font-normal text-[#1A1714]">
                            Genera tu proforma ejecutiva
                          </h2>
                          <p className="mt-1.5 text-xs text-[#5C544B]">
                            Recibe al instante la ficha técnica completa lista para aprobación
                            interna o envío directo a nuestro taller en Nayón.
                          </p>
                        </div>

                        {/* Compact Configured Spec Recap */}
                        <div className="border border-[#DCD5CA] bg-[#ECE7DF]/55 p-4 text-xs">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-semibold text-[#1A1714]">
                              {product.name} · {format.label}
                            </span>
                            <span className="font-mono font-semibold text-[#183328] tabular-nums">
                              {formatUsd(pricing.totalUsd)}
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] text-[#5C544B]">
                            {texture.shortName} en {tone.name} · Forro {lining.name} ·{' '}
                            {embossing.name} · {safeQuantity} uds
                          </p>
                        </div>

                        <form onSubmit={handleProformaSubmit} noValidate className="space-y-4">
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                              <label
                                htmlFor="pf-name"
                                className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A1714]"
                              >
                                Nombre y apellido *
                              </label>
                              <input
                                id="pf-name"
                                type="text"
                                value={contact.fullName}
                                onChange={(e) =>
                                  setContact((c) => ({ ...c, fullName: e.target.value }))
                                }
                                placeholder="Ej. Andrea Espinosa"
                                className="mt-1.5 w-full border border-[#DCD5CA] bg-[#F6F3EE] px-3.5 py-2.5 text-sm focus:border-[#1A1714] focus:outline-none"
                              />
                              {formErrors.fullName && (
                                <p className="mt-1 text-[11px] text-[#8C3B2B]">
                                  {formErrors.fullName}
                                </p>
                              )}
                            </div>

                            <div>
                              <label
                                htmlFor="pf-company"
                                className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A1714]"
                              >
                                Empresa / Institución *
                              </label>
                              <input
                                id="pf-company"
                                type="text"
                                value={contact.company}
                                onChange={(e) =>
                                  setContact((c) => ({ ...c, company: e.target.value }))
                                }
                                placeholder="Ej. Grupo Pacífico S.A."
                                className="mt-1.5 w-full border border-[#DCD5CA] bg-[#F6F3EE] px-3.5 py-2.5 text-sm focus:border-[#1A1714] focus:outline-none"
                              />
                              {formErrors.company && (
                                <p className="mt-1 text-[11px] text-[#8C3B2B]">
                                  {formErrors.company}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                              <label
                                htmlFor="pf-email"
                                className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A1714]"
                              >
                                Correo electrónico *
                              </label>
                              <input
                                id="pf-email"
                                type="email"
                                value={contact.email}
                                onChange={(e) =>
                                  setContact((c) => ({ ...c, email: e.target.value }))
                                }
                                placeholder="compras@empresa.com.ec"
                                className="mt-1.5 w-full border border-[#DCD5CA] bg-[#F6F3EE] px-3.5 py-2.5 text-sm focus:border-[#1A1714] focus:outline-none"
                              />
                              {formErrors.email && (
                                <p className="mt-1 text-[11px] text-[#8C3B2B]">
                                  {formErrors.email}
                                </p>
                              )}
                            </div>

                            <div>
                              <label
                                htmlFor="pf-phone"
                                className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A1714]"
                              >
                                WhatsApp / Teléfono *
                              </label>
                              <input
                                id="pf-phone"
                                type="tel"
                                value={contact.phone}
                                onChange={(e) =>
                                  setContact((c) => ({ ...c, phone: e.target.value }))
                                }
                                placeholder="099 123 4567"
                                className="mt-1.5 w-full border border-[#DCD5CA] bg-[#F6F3EE] px-3.5 py-2.5 text-sm focus:border-[#1A1714] focus:outline-none"
                              />
                              {formErrors.phone && (
                                <p className="mt-1 text-[11px] text-[#8C3B2B]">
                                  {formErrors.phone}
                                </p>
                              )}
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="pf-city"
                              className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A1714]"
                            >
                              Ciudad de entrega en Ecuador
                            </label>
                            <select
                              id="pf-city"
                              value={contact.city}
                              onChange={(e) =>
                                setContact((c) => ({ ...c, city: e.target.value }))
                              }
                              className="mt-1.5 w-full border border-[#DCD5CA] bg-[#F6F3EE] px-3.5 py-2.5 text-sm focus:border-[#1A1714] focus:outline-none"
                            >
                              {ECUADOR_CITIES.map((city) => (
                                <option key={city} value={city}>
                                  {city}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label
                              htmlFor="pf-notes"
                              className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A1714]"
                            >
                              Observaciones o detalles del arte (opcional)
                            </label>
                            <textarea
                              id="pf-notes"
                              rows={3}
                              value={contact.notes}
                              onChange={(e) =>
                                setContact((c) => ({ ...c, notes: e.target.value }))
                              }
                              placeholder="Ej. Requerimos muestra física previa o entrega fraccionada en dos sucursales."
                              className="mt-1.5 w-full border border-[#DCD5CA] bg-[#F6F3EE] px-3.5 py-2.5 text-sm focus:border-[#1A1714] focus:outline-none"
                            />
                          </div>

                          <button
                            type="submit"
                            className="inline-flex w-full items-center justify-center gap-2 bg-[#141210] px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F6F3EE] transition-colors hover:bg-[#183328]"
                          >
                            <FileText className="h-4 w-4 text-[#CFA972]" />
                            Emitir Proforma Formal
                          </button>
                        </form>
                      </>
                    ) : (
                      /* PRINTABLE FORMAL PROFORMA RESULT */
                      <div className="print-proposal-only border border-[#1A1714]/25 bg-white p-6 text-[#1A1714]">
                        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DCD5CA] pb-4">
                          <div>
                            <p className="font-serif text-2xl font-medium tracking-[0.22em]">
                              GABRIANI
                            </p>
                            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8C5A3C]">
                              Taller Nayón, Ecuador · Est. 2004
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-mono text-xs font-semibold text-[#183328] tabular-nums">
                              {proformaCode}
                            </p>
                            <p className="text-[11px] text-[#5C544B]">
                              Validez: 15 días calendario
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-3 border-b border-[#DCD5CA] pb-4 text-xs">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.14em] text-[#5C544B]">
                              Cliente
                            </p>
                            <p className="mt-0.5 font-semibold">{contact.fullName}</p>
                            <p className="text-[#5C544B]">{contact.company}</p>
                          </div>
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.14em] text-[#5C544B]">
                              Contacto &amp; Destino
                            </p>
                            <p className="mt-0.5 font-mono text-[11px]">{contact.phone}</p>
                            <p className="text-[#5C544B]">
                              {contact.city} · {contact.email}
                            </p>
                          </div>
                        </div>

                        {/* Complete Parameterized Technical Sheet */}
                        <dl className="mt-4 space-y-1.5 border-b border-[#DCD5CA] pb-4 text-xs">
                          <div className="flex justify-between gap-4">
                            <dt className="text-[#5C544B]">Pieza y formato</dt>
                            <dd className="text-right font-medium">
                              {product.name} · {format.label} ({format.dimensions})
                            </dd>
                          </div>
                          <div className="flex justify-between gap-4">
                            <dt className="text-[#5C544B]">Piel y color</dt>
                            <dd className="text-right font-medium">
                              {texture.shortName} ({texture.thicknessMm}) · {tone.name}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-4">
                            <dt className="text-[#5C544B]">Forro e hilo</dt>
                            <dd className="text-right font-medium">
                              {lining.name} · Hilo {thread.name}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-4">
                            <dt className="text-[#5C544B]">Cierre y herraje</dt>
                            <dd className="text-right font-medium">
                              {closure.name} · {hardware.name}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-4">
                            <dt className="text-[#5C544B]">Grabado</dt>
                            <dd className="text-right font-medium">
                              {embossing.name} · “{brandMark.trim() || 'TU EMPRESA'}”
                            </dd>
                          </div>
                          <div className="flex justify-between gap-4">
                            <dt className="text-[#5C544B]">Cantidad y plazo</dt>
                            <dd className="text-right font-mono font-medium tabular-nums">
                              {safeQuantity} uds · Entrega {desiredDate}
                            </dd>
                          </div>
                        </dl>

                        <div className="mt-4 flex items-baseline justify-between">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.16em] text-[#5C544B]">
                              Unitario Est.: {formatUsd(pricing.discountedUnit)}
                            </p>
                            <p className="text-xs font-semibold uppercase tracking-[0.14em]">
                              Total Proforma (antes de IVA)
                            </p>
                          </div>
                          <p className="font-mono text-2xl font-semibold text-[#183328] tabular-nums">
                            {formatUsd(pricing.totalUsd)}
                          </p>
                        </div>

                        {/* Actions */}
                        <div className="no-print mt-6 space-y-2.5 border-t border-[#DCD5CA] pt-5">
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-full items-center justify-center gap-2 bg-[#183328] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F6F3EE] transition-colors hover:bg-[#141210]"
                          >
                            <MessageSquare className="h-4 w-4 text-[#CFA972]" />
                            Enviar Proforma al Taller (WhatsApp)
                          </a>

                          <div className="grid grid-cols-2 gap-2.5">
                            <button
                              type="button"
                              onClick={() => window.print()}
                              className="inline-flex items-center justify-center gap-2 border border-[#1A1714] px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1A1714] transition-colors hover:bg-[#ECE7DF]"
                            >
                              <Printer className="h-3.5 w-3.5" />
                              Imprimir / PDF
                            </button>

                            <button
                              type="button"
                              onClick={handleCopyProforma}
                              className="inline-flex items-center justify-center gap-2 border border-[#DCD5CA] px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1A1714] transition-colors hover:border-[#1A1714]"
                            >
                              {copiedSummary ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-[#183328]" />
                                  Copiado
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" />
                                  Copiar ficha
                                </>
                              )}
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => setProformaCode(null)}
                            className="w-full pt-1 text-center text-[11px] text-[#5C544B] underline-offset-4 hover:text-[#1A1714] hover:underline"
                          >
                            Editar datos o modificar parámetros
                          </button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Sticky Bottom Studio Bar inside Right Column */}
            <div className="no-print shrink-0 border-t border-[#DCD5CA] bg-[#F6F3EE] px-5 py-4 sm:px-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5C544B] tabular-nums">
                    {formatUsd(pricing.discountedUnit)} / ud · {safeQuantity} uds
                  </p>
                  <p className="font-mono text-lg font-semibold text-[#183328] tabular-nums">
                    {formatUsd(pricing.totalUsd)}
                    <span className="ml-1.5 font-sans text-[10px] font-normal text-[#5C544B]">
                      est. + IVA
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={() => goToStep((step - 1) as StudioStep)}
                      className="inline-flex items-center gap-1.5 border border-[#DCD5CA] px-4 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#1A1714] transition-colors hover:border-[#1A1714]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      Atrás
                    </button>
                  )}

                  {step < 5 ? (
                    <button
                      type="button"
                      onClick={() => goToStep((step + 1) as StudioStep)}
                      className="inline-flex items-center gap-2 bg-[#141210] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F6F3EE] transition-colors hover:bg-[#183328]"
                    >
                      Siguiente
                      <ArrowRight className="h-3.5 w-3.5 text-[#CFA972]" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setViewMode(viewMode === 'exterior' ? 'interior' : 'exterior')
                      }
                      className="inline-flex items-center gap-1.5 border border-[#1A1714] px-4 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#1A1714] transition-colors hover:bg-[#ECE7DF]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      {viewMode === 'exterior' ? 'Ver Interior' : 'Ver Exterior'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </MotionConfig>
  );
}
