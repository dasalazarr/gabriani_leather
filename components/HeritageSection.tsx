'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BRAND_IMAGES } from '@/lib/gabriani-data';
import EditorialImage from './EditorialImage';

const IDENTITY_PILLARS = [
  {
    index: '01',
    title: 'Nuestro Propósito',
    copy: 'Nacimos con una pasión clara: crear piezas que cuenten una historia de prestigio y durabilidad. Sabemos que los objetos que acompañan a tu negocio —desde el porta menú que recibe a tus comensales hasta la carpeta que llevas a una reunión importante— deben estar a la altura de tu profesionalismo. Por eso, cada producto que sale de nuestro taller lleva consigo un compromiso inquebrantable con la calidad.',
  },
  {
    index: '02',
    title: 'Nuestra Misión',
    copy: 'Proveer a profesionales, empresas y al sector hotelero y gastronómico con artículos personalizados de primer nivel que eleven su presentación corporativa. Nos enfocamos en ofrecer soluciones a medida que combinen funcionalidad superior con una estética impecable.',
  },
  {
    index: '03',
    title: 'Nuestra Visión',
    copy: 'Ser el aliado estratégico y referente en manufactura corporativa en Ecuador, reconocidos por nuestra capacidad de fusionar la tradición artesanal, el uso de materiales premium y las necesidades del diseño moderno.',
  },
];

const DIFFERENTIATORS = [
  {
    index: '01',
    title: 'Hecho a mano, hecho para durar',
    description:
      'Utilizamos técnicas de antaño porque sabemos que garantizan una resistencia insuperable.',
  },
  {
    index: '02',
    title: 'Diseño centrado en tu marca',
    description:
      'No solo hacemos productos; creamos extensiones de la identidad de tu empresa, personalizadas hasta el último detalle.',
  },
  {
    index: '03',
    title: 'Calidad sin atajos',
    description:
      'Desde la selección del material hasta el acabado final, nuestro estándar es la excelencia.',
  },
];

export default function HeritageSection() {
  return (
    <section id="nosotros" className="bg-[#F6F3EE]">
      {/* Band 1: Full-Bleed Dramatic Monochrome Campaign Banner */}
      <div className="relative flex min-h-[68vh] w-full items-center justify-center overflow-hidden bg-[#141210] px-6 py-24 text-center text-[#F6F3EE]">
        <div className="absolute inset-0">
          <EditorialImage
            src={BRAND_IMAGES.atelierMacro}
            alt="Manos artesanas trabajando cuero genuino con sello de bronce en el taller de Gabriani en Nayón"
            sizes="100vw"
            className="object-cover object-center grayscale contrast-[1.22] brightness-[0.38]"
            fallbackLabel="Taller Gabriani Nayón · 2004"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#141210]/85 via-[#141210]/35 to-[#141210]/70"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#CFA972]">
            Sobre Nosotros · Taller Nayón · Est. 2004
          </p>

          <h2 className="mt-6 font-serif text-[clamp(2.5rem,5.4vw,4.7rem)] font-normal leading-[1.06] text-[#F6F3EE]">
            “No automatizamos el arte;
            <span className="block italic font-light text-[#ECE7DF]">
              estructuramos el taller.”
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-[#F6F3EE]/85 sm:text-base">
            En Gabriani hemos desafiado los límites de la fabricación tradicional desarrollando un
            modelo único: la <strong className="font-medium text-[#F6F3EE]">producción artesanal a escala</strong>.
            Gracias a la sólida experiencia de nuestro equipo y a la optimización de nuestros
            procesos, tenemos la capacidad de responder a grandes demandas del mercado sin caer
            jamás en la frialdad de la producción en masa.
          </p>

          <p className="mx-auto mt-4 max-w-xl font-serif text-lg italic text-[#CFA972] sm:text-xl">
            Nos alejamos de la producción en masa sin alma. Creemos en el valor del trabajo bien
            hecho, donde cada corte tiene un propósito.
          </p>
        </div>
      </div>

      {/* Band 2: Propósito, Misión y Visión (Architectural 3-Column Editorial Gallery) */}
      <div className="border-b border-[#DCD5CA] bg-[#F6F3EE]">
        <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-14">
            {IDENTITY_PILLARS.map((item) => (
              <div key={item.index} className="border-t border-[#1A1714]/25 pt-6">
                <span className="font-mono text-[11px] text-[#8C5A3C] tabular-nums">
                  {item.index}
                </span>
                <h3 className="mt-3 font-serif text-3xl font-normal text-[#1A1714]">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#5C544B]">
                  {item.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Band 3: Lo que nos diferencia + Closing Signature Manifesto */}
      <div className="border-b border-[#DCD5CA] bg-[#ECE7DF]/55">
        <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12 lg:py-24">
          <div className="flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#8C5A3C]">
                Lo que nos diferencia
              </p>
              <h3 className="mt-3 font-serif text-3xl font-normal text-[#1A1714] sm:text-4xl">
                Tradición marroquinera con estándar empresarial.
              </h3>
            </div>

            <Link
              href="/cotizador"
              className="inline-flex items-center gap-3 self-start bg-[#141210] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F6F3EE] whitespace-nowrap transition-colors duration-200 hover:bg-[#183328] lg:self-auto"
            >
              Cotizar Pedido
              <ArrowRight className="h-3.5 w-3.5 text-[#CFA972]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#DCD5CA] border-y border-[#DCD5CA] md:grid-cols-3 md:divide-x md:divide-y-0">
            {DIFFERENTIATORS.map((pillar) => (
              <div
                key={pillar.index}
                className="py-9 md:px-8 md:first:pl-0 md:last:pr-0 lg:px-10"
              >
                <span className="font-mono text-[11px] text-[#8C5A3C] tabular-nums">
                  {pillar.index}
                </span>
                <h4 className="mt-3 font-serif text-2xl font-normal text-[#1A1714]">
                  {pillar.title}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-[#5C544B]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          {/* Monumental Closing Signature */}
          <div className="mt-16 text-center">
            <p className="font-serif text-[clamp(1.6rem,3.6vw,3rem)] font-medium tracking-[0.2em] text-[#1A1714]">
              SOBRIO. SOFISTICADO. RESISTENTE.{' '}
              <span className="text-[#8C5A3C]">GABRIANI.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
