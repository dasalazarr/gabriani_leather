'use client';

import dynamic from 'next/dynamic';
import { useSearchParams } from 'next/navigation';
import AtelierQuoteStudio from './AtelierQuoteStudio';

// Client-only: the onboarding restores a saved draft from localStorage on first render.
const CotizadorOnboarding = dynamic(() => import('./CotizadorOnboarding'), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-[#F6F3EE]" />,
});

/**
 * /cotizador always opens with the diagnostic onboarding.
 * The studio opens with ?estudio=1 (set by the onboarding or "Ir directo al taller").
 */
export default function CotizadorEntry() {
  const searchParams = useSearchParams();
  if (searchParams.get('estudio') === '1') {
    return <AtelierQuoteStudio />;
  }
  return <CotizadorOnboarding sector={searchParams.get('sector')} />;
}
