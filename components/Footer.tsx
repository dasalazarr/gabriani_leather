'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

export default function Footer() {
  const [dossierEmail, setDossierEmail] = useState('');
  const [dossierError, setDossierError] = useState<string | null>(null);
  const [dossierSent, setDossierSent] = useState(false);

  const handleDossierSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dossierEmail.trim())) {
      setDossierError('Ingresa un correo electrónico válido.');
      return;
    }
    setDossierError(null);
    setDossierSent(true);
    setDossierEmail('');
  };

  return (
    <footer className="bg-[#F6F3EE] text-[#1A1714]">
      {/* Minimalist Centered Corporate Dossier Strip */}
      <div className="border-b border-[#DCD5CA] px-6 py-20 text-center lg:py-24">
        <div className="mx-auto max-w-xl">
          <h2 className="font-serif text-3xl font-normal text-[#1A1714] sm:text-4xl">
            Recibe nuestro Catálogo Corporativo 2026
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-[#5C544B] sm:text-sm">
            Muestrario digital de cueros seleccionados, escalas por volumen y calendario de
            producción de nuestro taller en Nayón.
          </p>

          {dossierSent ? (
            <div className="mt-8 inline-flex items-center gap-2 border border-[#183328] bg-[#ECE7DF] px-5 py-3 text-xs font-medium text-[#183328]">
              <Check className="h-4 w-4" />
              Solicitud registrada. Te enviaremos el catálogo de taller en los próximos minutos.
            </div>
          ) : (
            <form onSubmit={handleDossierSubmit} noValidate className="mx-auto mt-8 max-w-md">
              <div className="flex items-center border-b border-[#1A1714]/35 pb-2 focus-within:border-[#1A1714]">
                <label htmlFor="dossier-email" className="sr-only">
                  Introduce tu correo electrónico
                </label>
                <input
                  id="dossier-email"
                  type="email"
                  value={dossierEmail}
                  onChange={(e) => {
                    setDossierEmail(e.target.value);
                    if (dossierError) setDossierError(null);
                  }}
                  placeholder="Introduce aquí tu correo electrónico"
                  className="w-full bg-transparent text-center text-xs text-[#1A1714] placeholder:text-[#5C544B]/65 focus:outline-none sm:text-left sm:text-sm"
                />
                <button
                  type="submit"
                  aria-label="Solicitar catálogo corporativo"
                  className="ml-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A1714] whitespace-nowrap shrink-0 hover:text-[#8C5A3C]"
                >
                  Solicitar
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              {dossierError && (
                <p className="mt-2 text-xs text-[#8C3B2B]">{dossierError}</p>
              )}
            </form>
          )}
        </div>
      </div>

      {/* Serene 4-Column Architectural Footer */}
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-serif text-xl font-medium tracking-[0.24em] text-[#1A1714]">
              GABRIANI
            </p>
            <p className="mt-1.5 font-mono text-[10px] tracking-[0.18em] text-[#8C5A3C]">
              EST. 2004 · NAYÓN, ECUADOR
            </p>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#5C544B]">
              Nos alejamos de la producción en masa sin alma. Creemos en el valor del trabajo bien
              hecho, donde cada corte tiene un propósito.
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A1714]">
              Soluciones
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-[#5C544B]">
              <li>
                <Link
                  href="/cotizador?sector=directorio-regalos"
                  className="transition-colors hover:text-[#1A1714]"
                >
                  Empresas y Directorio
                </Link>
              </li>
              <li>
                <Link
                  href="/cotizador?sector=hoteleria-gastronomia"
                  className="transition-colors hover:text-[#1A1714]"
                >
                  Hotelería y Gastronomía
                </Link>
              </li>
              <li>
                <Link
                  href="/cotizador?sector=graduacion-institucional"
                  className="transition-colors hover:text-[#1A1714]"
                >
                  Instituciones y Protocolo
                </Link>
              </li>
              <li>
                <Link href="/cotizador" className="transition-colors hover:text-[#1A1714]">
                  Cotizador Inteligente
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A1714]">
              Boutique &amp; Taller
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-[#5C544B]">
              <li>
                <a href="#boutique" className="transition-colors hover:text-[#1A1714]">
                  Piezas en Stock
                </a>
              </li>
              <li>
                <a href="#boutique" className="transition-colors hover:text-[#1A1714]">
                  Grabado de Iniciales
                </a>
              </li>
              <li>
                <a href="#nosotros" className="transition-colors hover:text-[#1A1714]">
                  Sobre Nosotros
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A1714]">
              Taller Nayón
            </p>
            <dl className="mt-4 space-y-2.5 text-xs text-[#5C544B]">
              <div>
                <dt className="sr-only">Dirección</dt>
                <dd>Huayna Cápac y 19 de Diciembre · Nayón, Ecuador</dd>
              </div>
              <div>
                <dt className="sr-only">Correo electrónico</dt>
                <dd>
                  <a
                    href="mailto:info@gabrianiec.com"
                    className="transition-colors hover:text-[#1A1714]"
                  >
                    info@gabrianiec.com
                  </a>
                </dd>
              </div>
              <div>
                <dt className="sr-only">Teléfono</dt>
                <dd className="font-mono text-[#1A1714] tabular-nums">+593 98 753 2030</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-[#DCD5CA] pt-7 text-[11px] text-[#5C544B] sm:flex-row sm:items-center">
          <p>Nayón, Ecuador · Sobrio. Sofisticado. Resistente.</p>
          <p>© {new Date().getFullYear()} Gabriani Ecuador. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
