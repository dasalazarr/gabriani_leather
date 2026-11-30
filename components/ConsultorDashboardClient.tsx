'use client';

import dynamic from 'next/dynamic';

// Client-only: leads live in this browser's localStorage (demo).
const ConsultorDashboard = dynamic(() => import('./ConsultorDashboard'), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-[#F6F3EE]" />,
});

export default function ConsultorDashboardClient() {
  return <ConsultorDashboard />;
}
