'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#corporativo', label: 'Corporativo', isRoute: false },
  { href: '/cotizador', label: 'Cotizador', isRoute: true },
  { href: '#productos', label: 'Productos', isRoute: false },
  { href: '#nosotros', label: 'Nosotros', isRoute: false },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCD5CA] bg-[#F6F3EE]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 lg:px-12">
        {/* Zone 1: Wide-Tracked Couture Wordmark */}
        <a
          href="#inicio"
          className="font-serif text-[23px] font-medium tracking-[0.26em] text-[#1A1714] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B28A52]"
        >
          GABRIANI
        </a>

        {/* Zone 2: 4 Clean Editorial Navigation Links */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-10 md:flex"
        >
          {NAV_LINKS.map((link) =>
            link.isRoute ? (
              <Link
                key={link.href}
                href={link.href}
                className="relative py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5C544B] whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#1A1714] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B28A52] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#1A1714] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5C544B] whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#1A1714] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B28A52] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#1A1714] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            )
          )}
        </nav>

        {/* Zone 3: Sharp Architectural Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/cotizador"
            className="hidden bg-[#141210] px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F6F3EE] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#183328] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B28A52] sm:inline-flex"
          >
            Cotizar Pedido
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#DCD5CA] text-[#1A1714] transition-colors hover:bg-[#ECE7DF] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#DCD5CA] bg-[#F6F3EE] px-6 py-6 md:hidden">
          <nav className="flex flex-col" aria-label="Navegación móvil">
            {NAV_LINKS.map((link) =>
              link.isRoute ? (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-[#DCD5CA]/70 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#1A1714]"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-[#DCD5CA]/70 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#1A1714]"
                >
                  {link.label}
                </a>
              )
            )}
            <Link
              href="/cotizador"
              onClick={() => setMobileOpen(false)}
              className="mt-5 block w-full bg-[#141210] px-5 py-3.5 text-center text-[11px] font-medium uppercase tracking-[0.18em] text-[#F6F3EE] transition-colors hover:bg-[#183328]"
            >
              Cotizar Pedido
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
