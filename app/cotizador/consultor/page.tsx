import type { Metadata } from 'next';
import ConsultorDashboardClient from '@/components/ConsultorDashboardClient';

export const metadata: Metadata = {
  title: 'Consultoría · Leads del cotizador — Gabriani',
  robots: { index: false, follow: false },
};

export default function ConsultorPage() {
  return <ConsultorDashboardClient />;
}
