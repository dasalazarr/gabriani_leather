'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Layers, Sliders, Sparkles, FileText } from 'lucide-react';
import { BRAND_IMAGES, QUOTE_SCENARIOS } from '@/lib/gabriani-data';
import EditorialImage from './EditorialImage';

const STUDIO_CAPABILITIES = [
  {
    icon: Layers,
    code: '01',
    title: 'Pieles, forros e hilos en vivo',
    detail: 'Compara 4 texturas de piel, 5 tonos de curtiembre, gamuzas interiores y herrajes.',
  },
  {
    icon: Sliders,
    code: '02',
    title: 'Formato y medidas exactas',
    detail: 'Ajusta silueta, dimensiones en cm, sistema de cierre y complementos de presentación.',
  },
  {
    icon: Sparkles,
    code: '03',
    title: 'Troquel y logotipo real',
    detail: 'Sube tu logo PNG/SVG o escribe tu marca en bajo relieve, oro mate, bronce o negro.',
  },
  {
    icon: FileText,
    code: '04',
    title: 'Proforma ejecutiva al instante',
    detail: 'Descuentos automáticos por volumen, fecha de entrega y PDF listo para aprobación.',
  },
];

export default function AtelierCotizadorTeaser() {
  return (
    <section id="cotizador" className="bg-[#141210] text-[#F6F3EE]">
      {/* Edge-to-Edge Real Leather Macro Diptych */}
      <div className="grid w-full grid-cols-1 gap-0 md:grid-cols-2">
        <div className="relative h-[320px] overflow-hidden bg-[#1D1A17] md:h-[420px]">
          <EditorialImage
            src={BRAND_IMAGES.menuRondador}
            alt="Detalle macro de porta menús en cuero envejecido con grabado dorado y negro de Gabriani"
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
            fallbackLabel="Grabado & Textura Gabriani"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#141210]/70 via-transparent to-transparent"
          />
          <p className="absolute bottom-5 left-6 font-mono text-[10px] uppercase tracking-[0.2em] text-[#CFA972] lg:left-10">
            Cuero Pull-Up Envejecido · Hot Stamping Negro &amp; Oro Mate
          </p>
        </div>

        <div className="relative h-[320px] overflow-hidden bg-[#1D1A17] md:h-[420px]">
          <EditorialImage
            src={BRAND_IMAGES.corporateReal}
            alt="Carpetas corporativas con interior en gamuza mostaza, llaveros y estuches hechos a mano en Nayón"
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
            fallbackLabel="Forros & Herrajes de Taller"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#141210]/70 via-transparent to-transparent"
          />
          <p className="absolute bottom-5 left-6 font-mono text-[10px] uppercase tracking-[0.2em] text-[#CFA972] lg:left-10">
            Forro en Gamuza Mostaza · Costura de Antaño · Herraje Sólido
          </p>
        </div>
      </div>

      {/* Architectural Invitation to Standalone Interactive Studio */}
      <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#CFA972]">
              Estudio Interactivo · Taller Nayón
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.4rem,4.4vw,4rem)] font-normal leading-[1.04] text-[#F6F3EE]">
              Diseña tu pieza en vivo y obtén tu proforma al instante.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#F6F3EE]/75 sm:text-base">
              Llevamos la mesa de corte de nuestro taller a una experiencia dedicada. Parametriza
              formato, textura de piel, forro interior, costura, herraje y troquel con vista
              exterior, interior y detalle macro en tiempo real.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link
                href="/cotizador"
                className="inline-flex items-center gap-3 bg-[#F6F3EE] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#141210] whitespace-nowrap transition-colors duration-200 hover:bg-[#CFA972]"
              >
                Abrir Cotizador Inteligente
                <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="font-mono text-[11px] text-[#F6F3EE]/55">
                Pedidos corporativos desde 25 unidades · Sin registro previo
              </span>
            </div>
          </div>

          {/* Quick-Launch Sector Links into /cotizador?sector=... */}
          <div className="border-t border-[#F6F3EE]/15 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#CFA972]">
              Iniciar desde una receta recomendada
            </p>
            <div className="mt-4 divide-y divide-[#F6F3EE]/12 border-y border-[#F6F3EE]/12">
              {QUOTE_SCENARIOS.map((scenario) => (
                <Link
                  key={scenario.id}
                  href={`/cotizador?sector=${scenario.id}`}
                  className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-[#CFA972]"
                >
                  <div>
                    <span className="mr-3 font-mono text-[10px] text-[#CFA972]/80 tabular-nums">
                      {scenario.index}
                    </span>
                    <span className="text-sm font-medium text-[#F6F3EE] group-hover:text-[#CFA972]">
                      {scenario.title}
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#F6F3EE]/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#CFA972]" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Parameterized Capabilities Ledger */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#F6F3EE]/12 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {STUDIO_CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div key={cap.code}>
                <div className="flex items-center gap-2.5 text-[#CFA972]">
                  <Icon className="h-4 w-4" />
                  <span className="font-mono text-[10px] tracking-[0.18em] tabular-nums">
                    {cap.code}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-xl font-normal text-[#F6F3EE]">
                  {cap.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#F6F3EE]/68">
                  {cap.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
