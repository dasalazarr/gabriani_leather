import type { Metadata } from 'next';
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  IBM_Plex_Mono,
} from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const ibmMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Gabriani Ecuador — Marroquinería Corporativa y Artesanal desde 2004',
  description:
    'Producción artesanal a escala desde Nayón, Ecuador. Marroquinería corporativa a medida y boutique en cuero genuino. Sobrio. Sofisticado. Resistente.',
  openGraph: {
    title: 'Gabriani Ecuador — Marroquinería Corporativa y Artesanal desde 2004',
    description:
      'Producción artesanal a escala desde Nayón, Ecuador. Cotiza tu pedido corporativo a medida o explora nuestra boutique en cuero genuino.',
    type: 'website',
    locale: 'es_EC',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gabriani Ecuador — Marroquinería Corporativa y Artesanal desde 2004',
    description:
      'Producción artesanal a escala desde Nayón, Ecuador. Sobrio. Sofisticado. Resistente.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${cormorant.variable} ${jakarta.variable} ${ibmMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#F6F3EE] text-[#1A1714] font-sans selection:bg-[#141210] selection:text-[#F6F3EE]"
      >
        {children}
      </body>
    </html>
  );
}
