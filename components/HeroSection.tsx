'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_IMAGES } from '@/lib/gabriani-data';
import EditorialImage from './EditorialImage';

const PROOF_METRICS = [
  { index: '01', value: 'Desde 2004', label: 'Oficio marroquinero en Nayón' },
  { index: '02', value: 'Artesanal a escala', label: 'Pedidos de 25 a 5,000 unidades' },
  { index: '03', value: 'Troquel en bronce', label: 'Bajo relieve y foil personalizado' },
  { index: '04', value: '10 – 15 días', label: 'Envíos asegurados a todo el Ecuador' },
];

export default function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[85vh] w-full flex-col justify-between overflow-hidden bg-[#141210] text-[#F6F3EE]"
    >
      {/* Full-Bleed Authentic Gabriani Workshop Photography */}
      <div className="absolute inset-0">
        <EditorialImage
          src={BRAND_IMAGES.heroWorkbench}
          alt="Carpeta en cuero genuino cosida a mano sobre mesa de trabajo tradicional en el taller de Gabriani en Nayón"
          priority
          sizes="100vw"
          className="object-cover object-center scale-[1.01] brightness-[0.72] contrast-[1.08]"
          fallbackLabel="Gabriani Taller Nayón"
        />
        {/* Measured Chiaroscuro Editorial Scrim for >= 7:1 contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#141210]/92 via-[#141210]/62 to-[#141210]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#141210]/94 via-transparent to-[#141210]/40"
        />
      </div>

      {/* Main Monumental Editorial Stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-6 pt-24 pb-14 lg:px-12 lg:pt-32 lg:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#CFA972]">
            Nayón, Ecuador · Producción Artesanal a Escala · Est. 2004
          </p>

          <h1 className="mt-5 font-serif text-[clamp(3rem,6.6vw,6rem)] font-normal leading-[0.97] tracking-[-0.015em] text-[#F6F3EE]">
            No automatizamos el arte;
            <span className="block italic font-light text-[#ECE7DF]">
              estructuramos el taller.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-relaxed text-[#F6F3EE]/84 sm:text-base lg:text-[17px]">
            Creamos piezas en cuero genuino y materiales de primer nivel personalizadas para
            empresas, hoteles, restaurantes e instituciones del Ecuador. Sobrio, sofisticado y
            hecho para durar.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link
              href="/cotizador"
              className="inline-flex items-center gap-3 bg-[#F6F3EE] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#141210] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#CFA972] hover:text-[#141210] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CFA972]"
            >
              Cotizar Pedido
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <a
              href="#boutique"
              className="inline-flex items-center gap-2 border-b border-[#F6F3EE]/45 pb-1 text-xs font-medium uppercase tracking-[0.18em] text-[#F6F3EE] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#CFA972] hover:text-[#CFA972]"
            >
              Explorar Boutique
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Hairline Quantitative Proof Ledger */}
      <div className="relative z-10 border-t border-[#F6F3EE]/16 bg-[#141210]/75 backdrop-blur-xs">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-x divide-[#F6F3EE]/12 px-6 lg:grid-cols-4 lg:px-12">
          {PROOF_METRICS.map((item) => (
            <div key={item.index} className="px-4 py-5 first:pl-0 last:pr-0 lg:px-7">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-[10px] text-[#CFA972] tabular-nums">
                  {item.index}
                </span>
                <p className="font-mono text-sm font-medium tracking-tight text-[#F6F3EE] tabular-nums sm:text-base">
                  {item.value}
                </p>
              </div>
              <p className="mt-1 text-[11px] leading-snug text-[#F6F3EE]/65">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
