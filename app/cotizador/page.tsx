import type { Metadata } from 'next';
import { Suspense } from 'react';
import AtelierQuoteStudio from '@/components/AtelierQuoteStudio';

export const metadata: Metadata = {
  title: 'Cotizador Inteligente — Gabriani Nayón, Ecuador',
  description:
    'Configura en vivo tus carpetas corporativas, porta menús, agendas o portatítulos en cuero genuino. Selecciona textura de piel, forro, hilo, herraje, troquel personalizado y genera tu proforma ejecutiva al instante.',
};

function StudioLoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#12100E] text-[#F6F3EE]">
      <div className="text-center">
        <p className="font-serif text-2xl tracking-[0.26em]">GABRIANI</p>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#CFA972]">
          Preparando taller interactivo...
        </p>
      </div>
    </div>
  );
}

export default function CotizadorPage() {
  return (
    <Suspense fallback={<StudioLoadingFallback />}>
      <AtelierQuoteStudio />
    </Suspense>
  );
}
