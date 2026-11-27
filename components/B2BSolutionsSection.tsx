'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import {
  B2B_TESTIMONIALS,
  B2B_VERTICALS,
  BRAND_IMAGES,
} from '@/lib/gabriani-data';
import EditorialImage from './EditorialImage';

const LOOKBOOK_TRIPTYCH = [
  {
    src: BRAND_IMAGES.corporateReal,
    alt: 'Carpetas ejecutivas, estuches y llaveros personalizados en cuero por Gabriani',
    caption: '01 · Extensiones táctiles de la identidad de tu empresa',
    position: 'object-center',
  },
  {
    src: BRAND_IMAGES.menuRondador,
    alt: 'Porta menús en cuero envejecido con grabado dorado y negro para restaurante',
    caption: '02 · Acabados de alto tráfico para restaurantes y hoteles',
    position: 'object-center',
  },
  {
    src: BRAND_IMAGES.passportEcuador,
    alt: 'Portapasaporte ecuatoriano en cuero genuino con costura tradicional y bajo relieve',
    caption: '03 · Hecho a mano en Nayón con piel seleccionada',
    position: 'object-center',
  },
];

export default function B2BSolutionsSection() {
  return (
    <section id="corporativo" className="bg-[#F6F3EE]">
      {/* Band 1: 4-Column Tall Portrait Luxury Lookbook */}
      <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12 lg:py-24">
        <div className="flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#8C5A3C]">
              Soluciones Corporativas a Medida
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,3.8vw,3.5rem)] font-normal leading-[1.06] text-[#1A1714]">
              Piezas pensadas para estar a la altura de tu negocio.
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#5C544B] sm:text-sm">
            Elige tu sector para abrir el cotizador interactivo con la combinación recomendada de
            piel, forro, troquel y escala por volumen.
          </p>
        </div>

        {/* 4 Tall 3:4 Portrait Editorial Columns */}
        <div className="grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {B2B_VERTICALS.map((vertical) => (
            <article key={vertical.index} className="group flex flex-col">
              <Link
                href={`/cotizador?sector=${vertical.targetScenarioId}`}
                className="relative block aspect-[3/4] w-full overflow-hidden bg-[#ECE7DF] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B28A52]"
              >
                <EditorialImage
                  src={vertical.image}
                  alt={vertical.imageAlt}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  fallbackLabel={vertical.title}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#141210]/70 via-[#141210]/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 bg-[#F6F3EE] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#141210] opacity-0 translate-y-2 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  Configurar línea
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </Link>

              <div className="mt-4 flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1A1714]">
                      {vertical.title}
                    </h3>
                    <span className="font-mono text-[10px] text-[#8C5A3C] tabular-nums">
                      {vertical.index}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#5C544B]">
                    {vertical.outcome}
                  </p>
                </div>

                <div className="mt-4 border-t border-[#DCD5CA] pt-3">
                  <Link
                    href={`/cotizador?sector=${vertical.targetScenarioId}`}
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#183328] transition-colors hover:text-[#8C5A3C]"
                  >
                    Cotizar este sector
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Band 2: Full-Bleed Edge-to-Edge 3-Panel Editorial Triptych */}
      <div className="w-full">
        <div className="grid w-full grid-cols-1 gap-0 md:grid-cols-3">
          {LOOKBOOK_TRIPTYCH.map((panel) => (
            <div
              key={panel.caption}
              className="group relative h-[380px] overflow-hidden bg-[#141210] md:h-[500px] lg:h-[560px]"
            >
              <EditorialImage
                src={panel.src}
                alt={panel.alt}
                sizes="(max-width: 768px) 100vw, 33vw"
                className={`${panel.position} transition-transform duration-1000 ease-out group-hover:scale-[1.04]`}
                fallbackLabel="El Oficio Gabriani"
              />
            </div>
          ))}
        </div>

        {/* Quiet Gallery Caption Strip */}
        <div className="border-b border-[#DCD5CA] bg-[#F6F3EE]">
          <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-2 px-6 py-4 sm:flex-row sm:items-center lg:px-12">
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#1A1714]">
              El Oficio · Piel Seleccionada, Costura de Antaño &amp; Grabado en Bronce
            </span>
            <span className="font-mono text-[11px] text-[#5C544B]">
              Taller Nayón, Ecuador — Calidad sin atajos
            </span>
          </div>
        </div>
      </div>

      {/* Band 3: Attributable Institutional Proof */}
      <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8C5A3C]">
              Alianzas de Largo Plazo
            </p>
            <h3 className="mt-3 font-serif text-3xl font-normal leading-tight text-[#1A1714] lg:text-4xl">
              Presencia comprobada en empresas y mesas del Ecuador.
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-[#5C544B] sm:text-sm">
              Cada proyecto corporativo incluye asesoría de materiales y validación previa del
              grabado antes de pasar a línea de confección en Nayón.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:col-span-8">
            {B2B_TESTIMONIALS.map((item) => (
              <figure
                key={item.author}
                className="flex flex-col justify-between border-t border-[#1A1714]/20 pt-6"
              >
                <div>
                  <p className="font-mono text-[11px] text-[#8C5A3C] tabular-nums">
                    {item.metric}
                  </p>
                  <blockquote className="mt-5 font-serif text-2xl font-normal leading-[1.35] text-[#1A1714]">
                    “{item.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-8 border-t border-[#DCD5CA] pt-4 text-xs text-[#5C544B]">
                  <span className="font-semibold text-[#1A1714]">{item.author}</span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span>
                    {item.role}, {item.organization} ({item.city})
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
