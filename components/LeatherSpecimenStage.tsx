'use client';

import { useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { Eye, Layers, Sparkles, Sun, Flame, LampDesk } from 'lucide-react';
import type {
  B2BProductLine,
  ClosureStyleOption,
  EmbossingTechnique,
  HardwareFinishOption,
  LeatherTone,
  LiningOption,
  LogoPlacementId,
  LogoScaleId,
  MaterialTextureOption,
  ProductFormatOption,
  StitchThreadOption,
} from '@/lib/gabriani-data';
import { LOGO_SCALES } from '@/lib/gabriani-data';

export type SpecimenViewMode = 'exterior' | 'interior' | 'macro';
export type StudioLightingMode = 'taller' | 'dia' | 'sala';

interface LeatherSpecimenStageProps {
  product: B2BProductLine;
  format: ProductFormatOption;
  tone: LeatherTone;
  texture: MaterialTextureOption;
  lining: LiningOption;
  thread: StitchThreadOption;
  hardware: HardwareFinishOption;
  closure: ClosureStyleOption;
  embossing: EmbossingTechnique;
  brandMark: string;
  brandSubline: string;
  uploadedLogoUrl: string | null;
  logoPlacement: LogoPlacementId;
  logoScale: LogoScaleId;
  viewMode: SpecimenViewMode;
  lighting: StudioLightingMode;
  quantity: number;
  onChangeViewMode: (mode: SpecimenViewMode) => void;
  onChangeLighting: (lighting: StudioLightingMode) => void;
}

const VIEW_MODES: { id: SpecimenViewMode; label: string; icon: typeof Eye }[] = [
  { id: 'exterior', label: 'Exterior', icon: Eye },
  { id: 'interior', label: 'Interior', icon: Layers },
  { id: 'macro', label: 'Detalle Macro', icon: Sparkles },
];

const LIGHTING_MODES: { id: StudioLightingMode; label: string; icon: typeof Sun }[] = [
  { id: 'taller', label: 'Taller', icon: LampDesk },
  { id: 'dia', label: 'Luz Día', icon: Sun },
  { id: 'sala', label: 'Sala', icon: Flame },
];

function getEmbossingTextStyle(embossing: EmbossingTechnique): React.CSSProperties {
  switch (embossing.id) {
    case 'bajo-relieve':
      return {
        color: 'rgba(12, 8, 5, 0.72)',
        textShadow:
          '0 1px 0 rgba(255, 255, 255, 0.16), 0 -1px 2px rgba(0, 0, 0, 0.72)',
      };
    case 'oro-mate':
      return {
        color: '#E3C58A',
        textShadow:
          '0 1px 2px rgba(0, 0, 0, 0.65), 0 0 12px rgba(227, 197, 138, 0.18)',
      };
    case 'bronce':
      return {
        color: '#C7985E',
        textShadow:
          '0 1px 2px rgba(0, 0, 0, 0.68), 0 -1px 0 rgba(255, 224, 178, 0.2)',
      };
    case 'negro-foil':
      return {
        color: '#100E0C',
        textShadow: '0 1px 0 rgba(255, 255, 255, 0.14)',
      };
    case 'laser':
      return {
        color: 'rgba(22, 15, 10, 0.88)',
        textShadow: '0 0 1px rgba(0, 0, 0, 0.5)',
      };
  }
}

function getEmbossingLogoFilter(embossingId: EmbossingTechnique['id']): string {
  switch (embossingId) {
    case 'oro-mate':
      return 'brightness(0) saturate(100%) invert(82%) sepia(24%) saturate(560%) hue-rotate(4deg) brightness(98%) contrast(92%) drop-shadow(0 1px 2px rgba(0,0,0,0.65))';
    case 'bronce':
      return 'brightness(0) saturate(100%) invert(66%) sepia(32%) saturate(600%) hue-rotate(354deg) brightness(90%) contrast(90%) drop-shadow(0 1px 2px rgba(0,0,0,0.65))';
    case 'negro-foil':
      return 'brightness(0) contrast(120%) drop-shadow(0 1px 0 rgba(255,255,255,0.14))';
    case 'laser':
      return 'brightness(0) opacity(0.84)';
    case 'bajo-relieve':
    default:
      return 'brightness(0) opacity(0.62) drop-shadow(0 1px 0 rgba(255,255,255,0.18))';
  }
}

function getLightingBackdrop(lighting: StudioLightingMode): string {
  switch (lighting) {
    case 'dia':
      return 'radial-gradient(ellipse at 50% 25%, rgba(246, 243, 238, 0.14) 0%, rgba(20, 18, 16, 0.0) 64%)';
    case 'sala':
      return 'radial-gradient(ellipse at 30% 25%, rgba(207, 169, 114, 0.20) 0%, rgba(110, 62, 32, 0.08) 44%, rgba(16, 13, 11, 0) 72%)';
    case 'taller':
    default:
      return 'radial-gradient(ellipse at 28% 20%, rgba(235, 200, 148, 0.17) 0%, rgba(20, 18, 16, 0) 66%)';
  }
}

function getSpecimenDimensionsPx(
  widthCm: number,
  heightCm: number,
  isInterior: boolean
): { width: number; height: number } {
  const ratio = widthCm / heightCm;
  if (isInterior) {
    // Open two-panel spread
    const spreadRatio = (widthCm * 2) / heightCm;
    const maxW = 540;
    const maxH = 340;
    let w = maxW;
    let h = w / spreadRatio;
    if (h > maxH) {
      h = maxH;
      w = h * spreadRatio;
    }
    return { width: Math.round(w), height: Math.round(h) };
  }

  const maxW = 340;
  const maxH = 395;
  let w = 285;
  let h = w / ratio;
  if (h > maxH) {
    h = maxH;
    w = h * ratio;
  }
  if (w > maxW) {
    w = maxW;
    h = w / ratio;
  }
  return { width: Math.round(w), height: Math.round(h) };
}

export default function LeatherSpecimenStage({
  product,
  format,
  tone,
  texture,
  lining,
  thread,
  hardware,
  closure,
  embossing,
  brandMark,
  brandSubline,
  uploadedLogoUrl,
  logoPlacement,
  logoScale,
  viewMode,
  lighting,
  quantity,
  onChangeViewMode,
  onChangeLighting,
}: LeatherSpecimenStageProps) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, sheenX: 30, sheenY: 25 });

  const activeStitchColor = thread.hex ?? tone.stitchHex;
  const scaleFactor =
    LOGO_SCALES.find((s) => s.id === logoScale)?.factor ?? 1.0;
  const displayBrand = brandMark.trim() || 'TU EMPRESA';
  const hasHardware = hardware.id !== 'sin-herraje';
  const isInterior = viewMode === 'interior';
  const isMacro = viewMode === 'macro';

  const dims = getSpecimenDimensionsPx(format.widthCm, format.heightCm, isInterior);

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    if (isMacro) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-normY * 9).toFixed(2)),
      rotateY: Number((normX * 11).toFixed(2)),
      sheenX: Math.round((normX + 0.5) * 100),
      sheenY: Math.round((normY + 0.5) * 100),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, sheenX: 30, sheenY: 25 });
  };

  const placementContainerClass =
    logoPlacement === 'centro-superior'
      ? 'items-center justify-start pt-10 text-center'
      : logoPlacement === 'esquina-inferior'
        ? 'items-end justify-end pb-7 pr-7 text-right'
        : 'items-center justify-center text-center';

  const embossingStyle = getEmbossingTextStyle(embossing);

  return (
    <div className="relative flex h-full min-h-[500px] flex-col justify-between overflow-hidden bg-[#12100E] text-[#F6F3EE] studio-stage-grid select-none">
      {/* Ambient Lighting Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{ backgroundImage: getLightingBackdrop(lighting) }}
      />

      {/* Top Stage Controls Bar */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#F6F3EE]/10 bg-[#12100E]/75 px-5 py-3.5 backdrop-blur-xs lg:px-7">
        {/* View Mode Switcher */}
        <div
          role="tablist"
          aria-label="Modo de inspección de la muestra"
          className="inline-flex border border-[#F6F3EE]/15 bg-[#1A1714]"
        >
          {VIEW_MODES.map((mode) => {
            const Icon = mode.icon;
            const active = viewMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeViewMode(mode.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors ${
                  active
                    ? 'bg-[#F6F3EE] text-[#141210]'
                    : 'text-[#F6F3EE]/70 hover:text-[#F6F3EE]'
                }`}
              >
                <Icon className="h-3 w-3" />
                {mode.label}
              </button>
            );
          })}
        </div>

        {/* Lighting Switcher */}
        <div
          role="group"
          aria-label="Iluminación de estudio"
          className="inline-flex items-center gap-1 border border-[#F6F3EE]/15 bg-[#1A1714] p-0.5"
        >
          {LIGHTING_MODES.map((item) => {
            const Icon = item.icon;
            const active = lighting === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeLighting(item.id)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? 'bg-[#CFA972]/20 text-[#CFA972]'
                    : 'text-[#F6F3EE]/55 hover:text-[#F6F3EE]/90'
                }`}
              >
                <Icon className="h-3 w-3" />
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Central Interactive Specimen Stage */}
      <div
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-8 lg:px-10"
        style={{ perspective: '1250px' }}
      >
        {/* Subtle Desk Surface Shadow Plane */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-72 w-72 rounded-full blur-3xl transition-all duration-500"
          style={{
            background:
              lighting === 'dia'
                ? 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(207,169,114,0.14) 0%, transparent 72%)',
          }}
        />

        {/* Animated Physical Specimen Wrapper */}
        <motion.div
          layout
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
          style={{
            transform: isMacro
              ? 'scale(1.22)'
              : `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
            transition: 'transform 180ms ease-out',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Architectural Dimension Rulers (Exterior Mode) */}
          {viewMode === 'exterior' && (
            <>
              {/* Top Width Callout */}
              <div
                aria-hidden="true"
                className="mb-3 flex items-center justify-between gap-2 font-mono text-[10px] text-[#F6F3EE]/55 tabular-nums"
              >
                <span className="h-2 w-px bg-[#CFA972]/50" />
                <span className="h-px flex-1 bg-[#F6F3EE]/18" />
                <span className="px-1.5 tracking-[0.12em] text-[#CFA972]">
                  {format.widthCm} cm
                </span>
                <span className="h-px flex-1 bg-[#F6F3EE]/18" />
                <span className="h-2 w-px bg-[#CFA972]/50" />
              </div>

              {/* Left Height Callout */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-7 -left-10 bottom-0 hidden flex-col items-center justify-between font-mono text-[10px] text-[#F6F3EE]/55 tabular-nums sm:flex"
              >
                <span className="h-px w-2 bg-[#CFA972]/50" />
                <span className="w-px flex-1 bg-[#F6F3EE]/18" />
                <span className="-rotate-90 py-2 whitespace-nowrap tracking-[0.12em] text-[#CFA972]">
                  {format.heightCm} cm
                </span>
                <span className="w-px flex-1 bg-[#F6F3EE]/18" />
                <span className="h-px w-2 bg-[#CFA972]/50" />
              </div>
            </>
          )}

          {/* MODE 1: EXTERIOR VIEW */}
          {viewMode === 'exterior' && (
            <div className="relative flex items-center">
              {/* Main Leather Body */}
              <div
                className={`relative overflow-hidden transition-all duration-500 ${texture.cssClass}`}
                style={{
                  width: `${dims.width}px`,
                  height: `${dims.height}px`,
                  maxWidth: '82vw',
                  backgroundColor: tone.hex,
                  boxShadow:
                    '0 32px 70px -18px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.16), inset -4px 0 14px rgba(0, 0, 0, 0.28), inset 6px 0 16px rgba(0, 0, 0, 0.32)',
                }}
              >
                {/* Interactive Dynamic Specular Sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle at ${tilt.sheenX}% ${tilt.sheenY}%, rgba(255,255,255,${
                      texture.id === 'liso-satinado'
                        ? '0.16'
                        : texture.id === 'pull-up-envejecido'
                          ? '0.13'
                          : '0.09'
                    }) 0%, transparent 56%)`,
                  }}
                />

                {/* Outer Burnished Bevel Border */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 border border-black/35"
                />

                {/* Perimeter Hand Saddle Stitching */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[10px]"
                  style={{
                    border: `1.25px dashed ${activeStitchColor}`,
                    opacity: 0.78,
                  }}
                />

                {/* Product-Specific Structural Details */}
                {product.id === 'porta-menu' && (
                  <>
                    {/* Double Vertical Stitched Spine (El Rondador Signature) */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-[22%] w-[2px] bg-black/45 shadow-[1px_0_0_rgba(255,255,255,0.12)]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-[10px] left-[19.5%] border-l"
                      style={{
                        borderColor: activeStitchColor,
                        borderStyle: 'dashed',
                        opacity: 0.72,
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-[10px] left-[24.5%] border-l"
                      style={{
                        borderColor: activeStitchColor,
                        borderStyle: 'dashed',
                        opacity: 0.72,
                      }}
                    />
                    {/* Subtle Binding Screw-Post Rivets */}
                    {hasHardware && (
                      <>
                        <span
                          aria-hidden="true"
                          className="absolute top-[18%] left-[10%] h-2.5 w-2.5 rounded-full shadow-md"
                          style={{
                            background: `radial-gradient(circle at 30% 30%, ${hardware.highlightHex}, ${hardware.hex})`,
                          }}
                        />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-[18%] left-[10%] h-2.5 w-2.5 rounded-full shadow-md"
                          style={{
                            background: `radial-gradient(circle at 30% 30%, ${hardware.highlightHex}, ${hardware.hex})`,
                          }}
                        />
                      </>
                    )}
                  </>
                )}

                {product.id === 'carpeta-directorio' && (
                  <>
                    {/* Executive Spine Crease */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-5 w-px bg-black/35 shadow-[1px_0_0_rgba(255,255,255,0.08)]"
                    />
                    {/* Hidden Magnetic Flap Crease */}
                    {closure.id === 'imantado-oculto' && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-[10px] right-7 w-px bg-black/25 shadow-[1px_0_0_rgba(255,255,255,0.08)]"
                      />
                    )}
                  </>
                )}

                {product.id === 'agenda-ejecutiva' && (
                  <>
                    {/* Bound Book Spine Shadow */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-4 w-px bg-black/40 shadow-[1px_0_0_rgba(255,255,255,0.1)]"
                    />
                    {/* Bookmark Ribbon Peeking at Bottom */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-[22%] h-5 w-2.5 opacity-90 shadow-md"
                      style={{ backgroundColor: lining.hex }}
                    />
                  </>
                )}

                {product.id === 'portatitulo-solemne' && (
                  <>
                    {/* Ceremonial Double Blind Frame */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-[22px] border border-black/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                    />
                    {/* Optional Corner Metallic Protectors */}
                    {hasHardware && (
                      <>
                        <span
                          aria-hidden="true"
                          className="absolute top-0 right-0 h-5 w-5 border-t-2 border-r-2"
                          style={{ borderColor: hardware.highlightHex }}
                        />
                        <span
                          aria-hidden="true"
                          className="absolute right-0 bottom-0 h-5 w-5 border-r-2 border-b-2"
                          style={{ borderColor: hardware.highlightHex }}
                        />
                      </>
                    )}
                  </>
                )}

                {product.id === 'set-viaje-vip' && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-[16px] bottom-[22%] h-px bg-black/30 shadow-[0_1px_0_rgba(255,255,255,0.09)]"
                  />
                )}

                {/* Closure: Strap & Metallic Snap Clasp */}
                {closure.id === 'correa-broche' && (
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-1/2 right-0 flex h-11 w-[74px] -translate-y-1/2 items-center justify-start pl-3 shadow-[-6px_6px_16px_rgba(0,0,0,0.45)] ${texture.cssClass}`}
                    style={{
                      backgroundColor: tone.hex,
                      borderTop: '1px solid rgba(255,255,255,0.16)',
                      borderBottom: '1px solid rgba(0,0,0,0.45)',
                      borderLeft: '1px solid rgba(0,0,0,0.4)',
                    }}
                  >
                    <div
                      className="pointer-events-none absolute inset-[4px]"
                      style={{
                        borderTop: `1px dashed ${activeStitchColor}`,
                        borderBottom: `1px dashed ${activeStitchColor}`,
                        borderLeft: `1px dashed ${activeStitchColor}`,
                        opacity: 0.72,
                      }}
                    />
                    {hasHardware ? (
                      <span
                        className="relative z-10 h-4 w-4 rounded-full shadow-[0_2px_5px_rgba(0,0,0,0.65)]"
                        style={{
                          background: `radial-gradient(circle at 30% 28%, ${hardware.highlightHex} 0%, ${hardware.hex} 68%, #221A10 100%)`,
                        }}
                      />
                    ) : (
                      <span className="relative z-10 h-3 w-3 rounded-full border border-black/40 bg-black/25" />
                    )}
                  </div>
                )}

                {/* Live Embossed Brand Mark / Custom Uploaded Logo */}
                <div
                  className={`relative z-10 flex h-full w-full flex-col px-7 transition-all duration-300 ${placementContainerClass} ${
                    product.id === 'porta-menu' ? 'pl-[28%]' : ''
                  }`}
                >
                  <div
                    className="flex flex-col transition-transform duration-300"
                    style={{
                      transform: `scale(${scaleFactor})`,
                      transformOrigin:
                        logoPlacement === 'esquina-inferior'
                          ? 'bottom right'
                          : 'center center',
                    }}
                  >
                    {uploadedLogoUrl ? (
                      <div className="flex flex-col items-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={uploadedLogoUrl}
                          alt="Logotipo personalizado sobre muestra de cuero"
                          className="max-h-20 max-w-[165px] object-contain transition-all duration-300"
                          style={{
                            filter: getEmbossingLogoFilter(embossing.id),
                          }}
                        />
                        {brandSubline.trim() && (
                          <span
                            className="mt-2 font-mono text-[9px] uppercase tracking-[0.26em]"
                            style={embossingStyle}
                          >
                            {brandSubline.trim()}
                          </span>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-col">
                        <span
                          className="font-serif text-[22px] font-semibold uppercase leading-tight tracking-[0.22em] break-words sm:text-[24px]"
                          style={embossingStyle}
                        >
                          {displayBrand}
                        </span>
                        {brandSubline.trim() && (
                          <span
                            className="mt-1.5 font-sans text-[9px] font-medium uppercase tracking-[0.3em]"
                            style={embossingStyle}
                          >
                            {brandSubline.trim()}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Subtle Gabriani Maker Stamp on Bottom Left */}
                {logoPlacement !== 'esquina-inferior' && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-5 bottom-4 font-mono text-[8px] uppercase tracking-[0.26em] text-black/35"
                  >
                    NAYÓN · EC
                  </span>
                )}
              </div>

              {/* Paper Block Depth Edge for Agenda Ejecutiva */}
              {product.id === 'agenda-ejecutiva' && (
                <div
                  aria-hidden="true"
                  className="h-[94%] w-3 border-y border-r border-[#C8BEAE] bg-gradient-to-r from-[#E6DFD2] via-[#F7F3EA] to-[#DDD4C3] shadow-lg"
                />
              )}
            </div>
          )}

          {/* MODE 2: INTERIOR SPREAD VIEW */}
          {viewMode === 'interior' && (
            <div
              className={`relative grid grid-cols-2 overflow-hidden p-[10px] transition-all duration-500 ${texture.cssClass}`}
              style={{
                width: `${dims.width}px`,
                height: `${dims.height}px`,
                maxWidth: '88vw',
                backgroundColor: tone.hex,
                boxShadow:
                  '0 32px 72px -18px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255,255,255,0.16)',
              }}
            >
              {/* Outer Leather Rim Stitch */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[5px]"
                style={{
                  border: `1px dashed ${activeStitchColor}`,
                  opacity: 0.72,
                }}
              />

              {/* Central Fold Spine Shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-7 -translate-x-1/2 bg-gradient-to-r from-black/35 via-black/55 to-black/35"
              />

              {/* LEFT INTERIOR PANEL (Lining Material) */}
              <div
                className={`relative flex flex-col justify-between p-4 transition-colors duration-500 ${
                  lining.id === 'seda-marfil' ? '' : 'texture-suede'
                }`}
                style={{ backgroundColor: lining.hex, color: lining.inkHex }}
              >
                {product.id === 'carpeta-directorio' && (
                  <>
                    {/* Top Gusset Document Flap */}
                    <div
                      className={`h-[44%] w-full border-r border-b border-black/25 p-3 ${texture.cssClass}`}
                      style={{ backgroundColor: tone.hex }}
                    >
                      <div
                        className="h-full w-full"
                        style={{
                          border: `1px dashed ${activeStitchColor}`,
                          opacity: 0.65,
                        }}
                      />
                    </div>
                    {/* 3 Angled Business Card Slots */}
                    <div className="space-y-1.5">
                      {[1, 2, 3].map((slot) => (
                        <div
                          key={slot}
                          className={`h-6 w-[84%] border-t border-black/30 shadow-sm ${texture.cssClass}`}
                          style={{ backgroundColor: tone.hex }}
                        />
                      ))}
                    </div>
                  </>
                )}

                {product.id === 'agenda-ejecutiva' && (
                  <div className="flex h-full flex-col justify-between">
                    <div
                      className={`h-full w-[55%] border-r border-black/25 p-2.5 ${texture.cssClass}`}
                      style={{ backgroundColor: tone.hex }}
                    >
                      <div
                        className="h-full w-full"
                        style={{
                          border: `1px dashed ${activeStitchColor}`,
                          opacity: 0.6,
                        }}
                      />
                    </div>
                  </div>
                )}

                {product.id === 'porta-menu' && (
                  <div className="flex h-full flex-col items-center justify-center border border-black/15 p-3 text-center">
                    <span className="font-serif text-xs uppercase tracking-[0.22em] opacity-75">
                      {displayBrand}
                    </span>
                    <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] opacity-55">
                      CARTA · TALLER NAYÓN
                    </span>
                  </div>
                )}

                {product.id === 'portatitulo-solemne' && (
                  <div className="relative flex h-full items-center justify-center border border-black/10 p-3">
                    <span className="font-serif text-xs italic opacity-60">
                      Forro {lining.name}
                    </span>
                  </div>
                )}

                {product.id === 'set-viaje-vip' && (
                  <div className="relative flex h-full items-center justify-center bg-[#F4EFE4] p-3 text-center text-[#1A1714] shadow-inner">
                    <div className="border border-[#B28A52]/40 px-2.5 py-4">
                      <p className="font-serif text-[9px] uppercase tracking-[0.2em] text-[#5C544B]">
                        República del Ecuador
                      </p>
                      <div className="mx-auto my-2 h-6 w-6 rounded-full border border-[#B28A52]/50" />
                      <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#183328]">
                        PASAPORTE
                      </p>
                    </div>
                  </div>
                )}

                <span className="relative z-10 mt-2 font-mono text-[8px] uppercase tracking-[0.16em] opacity-70">
                  {lining.name}
                </span>
              </div>

              {/* RIGHT INTERIOR PANEL */}
              <div
                className={`relative flex flex-col justify-between p-4 transition-colors duration-500 ${
                  lining.id === 'seda-marfil' ? '' : 'texture-suede'
                }`}
                style={{ backgroundColor: lining.hex, color: lining.inkHex }}
              >
                {(product.id === 'carpeta-directorio' ||
                  product.id === 'agenda-ejecutiva') && (
                  <div className="relative flex h-full w-full flex-col justify-between bg-[#F7F3EA] p-4 text-[#1A1714] shadow-md">
                    <div className="border-b border-[#DCD5CA] pb-2">
                      <p className="font-serif text-[10px] uppercase tracking-[0.2em] text-[#5C544B]">
                        {displayBrand}
                      </p>
                    </div>
                    <div className="my-auto space-y-2.5">
                      {[1, 2, 3, 4, 5, 6].map((line) => (
                        <div key={line} className="h-px w-full bg-[#DCD5CA]" />
                      ))}
                    </div>
                    <p className="font-mono text-[8px] text-[#8C5A3C]">
                      PAPEL MARFIL 90G · RECARGABLE
                    </p>
                  </div>
                )}

                {(product.id === 'porta-menu' ||
                  product.id === 'portatitulo-solemne') && (
                  <div className="relative flex h-full w-full items-center justify-center bg-[#F7F3EA] p-4 text-center text-[#1A1714] shadow-md">
                    {/* 4 Mitered Leather Corner Ribbons */}
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-0 h-5 w-5 border-t-[10px] border-l-[10px]"
                      style={{ borderColor: tone.hex }}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-0 right-0 h-5 w-5 border-t-[10px] border-r-[10px]"
                      style={{ borderColor: tone.hex }}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-5 w-5 border-b-[10px] border-l-[10px]"
                      style={{ borderColor: tone.hex }}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 h-5 w-5 border-r-[10px] border-b-[10px]"
                      style={{ borderColor: tone.hex }}
                    />
                    <div>
                      <p className="font-serif text-xs uppercase tracking-[0.18em]">
                        {product.id === 'porta-menu' ? 'Menú Degustación' : 'Certificado Oficial'}
                      </p>
                      <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.16em] text-[#5C544B]">
                        {format.dimensions}
                      </p>
                    </div>
                  </div>
                )}

                {product.id === 'set-viaje-vip' && (
                  <div className="relative flex h-full items-center justify-end">
                    <div
                      className={`flex h-full w-[78%] flex-col items-center justify-center border-l border-black/30 p-3 shadow-lg ${texture.cssClass}`}
                      style={{ backgroundColor: tone.hex }}
                    >
                      <span
                        className="font-serif text-xs uppercase tracking-[0.2em]"
                        style={embossingStyle}
                      >
                        {displayBrand.slice(0, 12)}
                      </span>
                    </div>
                  </div>
                )}

                {/* Central Pen Loop for Directorio */}
                {product.id === 'carpeta-directorio' && (
                  <div
                    aria-hidden="true"
                    className={`absolute top-1/2 -left-3 z-30 h-9 w-5 -translate-y-1/2 border border-black/35 shadow-md ${texture.cssClass}`}
                    style={{ backgroundColor: tone.hex }}
                  />
                )}
              </div>
            </div>
          )}

          {/* MODE 3: MACRO TACTILE INSPECTION VIEW */}
          {viewMode === 'macro' && (
            <div
              className={`relative h-[310px] w-[360px] max-w-[82vw] overflow-hidden border border-[#F6F3EE]/15 shadow-2xl transition-all duration-500 ${texture.cssClass}`}
              style={{
                backgroundColor: tone.hex,
                boxShadow:
                  '0 34px 80px -15px rgba(0,0,0,0.9), inset 0 0 60px rgba(0,0,0,0.38)',
              }}
            >
              {/* Magnified Saddle Stitch Corner */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-6 right-6 bottom-[-40px] left-[-40px]"
                style={{
                  borderTop: `2.5px dashed ${activeStitchColor}`,
                  borderRight: `2.5px dashed ${activeStitchColor}`,
                  opacity: 0.9,
                }}
              />

              {/* Magnified Embossed Corner Mark */}
              <div className="absolute inset-0 flex flex-col items-start justify-end p-8">
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#F6F3EE]/70">
                  Inspección 2.5× · Calibre {texture.thicknessMm}
                </span>
                <p
                  className="mt-2 font-serif text-3xl font-semibold uppercase tracking-[0.22em]"
                  style={embossingStyle}
                >
                  {displayBrand.slice(0, 14)}
                </p>
                <p className="mt-2 font-mono text-[10px] text-[#F6F3EE]/75">
                  {texture.name} · Hilo {thread.name}
                </p>
              </div>

              {/* Magnified Hardware Stud Corner */}
              {hasHardware && (
                <div
                  aria-hidden="true"
                  className="absolute top-12 right-12 flex h-11 w-11 items-center justify-center rounded-full shadow-[0_6px_16px_rgba(0,0,0,0.65)]"
                  style={{
                    background: `radial-gradient(circle at 30% 28%, ${hardware.highlightHex} 0%, ${hardware.hex} 64%, #1A130A 100%)`,
                  }}
                >
                  <span className="h-6 w-6 rounded-full border border-black/25" />
                </div>
              )}
            </div>
          )}
        </motion.div>

        {/* Quiet Gesture Hint */}
        <p className="mt-6 font-mono text-[10px] tracking-[0.16em] text-[#F6F3EE]/45">
          {viewMode === 'exterior'
            ? 'Mueve el cursor sobre la pieza para apreciar el reflejo de la piel'
            : viewMode === 'interior'
              ? `Vista interior abierta · Forro ${lining.name}`
              : `Textura ${texture.shortName} · Calibre ${texture.thicknessMm} · ${embossing.name}`}
        </p>
      </div>

      {/* Bottom Quiet Architectural Spec Strip */}
      <div className="relative z-20 border-t border-[#F6F3EE]/10 bg-[#12100E]/90 px-5 py-3.5 lg:px-7">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[11px]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#F6F3EE]/80">
            <span className="font-medium text-[#F6F3EE]">{product.name}</span>
            <span className="text-[#F6F3EE]/30" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-[#CFA972] tabular-nums">
              {format.label} ({format.dimensions})
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] text-[#F6F3EE]/60 tabular-nums">
            <span>{texture.shortName}</span>
            <span aria-hidden="true">·</span>
            <span>{tone.name}</span>
            <span aria-hidden="true">·</span>
            <span>{embossing.name}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#F6F3EE]">{quantity} uds</span>
          </div>
        </div>
      </div>
    </div>
  );
}
