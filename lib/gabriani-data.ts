import type { StaticImageData } from 'next/image';

import heroLeatherImg from '@/src/assets/images/hero_gabriani_leather_1795714498800.jpg';
import academicDiplomaImg from '@/src/assets/images/b2b_academic_diploma_1795714501958.jpg';
import atelierCraftImg from '@/src/assets/images/atelier_quito_craft_1795714505189.jpg';
import corporateStudioImg from '@/src/assets/images/b2b_corporate_suite_1795714500053.jpg';
import hospitalityStudioImg from '@/src/assets/images/b2b_hospitality_menu_1795714500269.jpg';

export type BrandImageSource = StaticImageData | string;

export const BRAND_IMAGES = {
  // Authentic Gabriani photographs uploaded by the brand
  heroWorkbench: '/assets/aistudio/image_c92b7585.png',
  corporateReal: '/assets/aistudio/image_c455ff4f.png',
  passportEcuador: '/assets/aistudio/image_b3f59186.png',
  menuRondador: '/assets/aistudio/image_420d230e.png',
  // Complementary studio photography
  agendaEditorial: heroLeatherImg,
  academicDiploma: academicDiplomaImg,
  atelierMacro: atelierCraftImg,
  corporateStudio: corporateStudioImg,
  hospitalityStudio: hospitalityStudioImg,
} as const;

export type LeatherToneId =
  | 'cuero-crudo'
  | 'verde-bosque'
  | 'vino-burdeos'
  | 'ebano'
  | 'suela-curtida';

export interface LeatherTone {
  id: LeatherToneId;
  name: string;
  hex: string;
  stitchHex: string;
  description: string;
}

export const LEATHER_TONES: LeatherTone[] = [
  {
    id: 'cuero-crudo',
    name: 'Cuero Crudo',
    hex: '#8C5A3C',
    stitchHex: '#CFA972',
    description: 'Cognac natural de curtición vegetal que desarrolla una pátina cálida y única.',
  },
  {
    id: 'verde-bosque',
    name: 'Verde Bosque',
    hex: '#183328',
    stitchHex: '#93A89C',
    description: 'Tono insignia institucional de alta sobriedad para directorios y protocolo.',
  },
  {
    id: 'vino-burdeos',
    name: 'Vino Burdeos',
    hex: '#5A2229',
    stitchHex: '#CFA972',
    description: 'Borgoña profundo muy apreciado en carpetas ejecutivas y portadocumentos.',
  },
  {
    id: 'ebano',
    name: 'Ébano Cuero',
    hex: '#1A1714',
    stitchHex: '#7A7066',
    description: 'Negro profundo de veta mate para banca privada, eventos y alta dirección.',
  },
  {
    id: 'suela-curtida',
    name: 'Suela Curtida',
    hex: '#6B3E26',
    stitchHex: '#B68A63',
    description: 'Castaño intenso tradicional de nuestro taller en Nayón.',
  },
];

export type MaterialTextureId =
  | 'full-grain-pebble'
  | 'pull-up-envejecido'
  | 'liso-satinado'
  | 'eco-arquitectonico';

export interface MaterialTextureOption {
  id: MaterialTextureId;
  name: string;
  shortName: string;
  subtitle: string;
  cssClass: string;
  multiplier: number;
  thicknessMm: string;
}

export const MATERIAL_TEXTURES: MaterialTextureOption[] = [
  {
    id: 'full-grain-pebble',
    name: 'Cuero Full-Grain Grano Natural',
    shortName: 'Full-Grain Natural',
    subtitle: 'Flor entera con grano orgánico visible y alta resistencia estructural.',
    cssClass: 'texture-pebble',
    multiplier: 1.0,
    thicknessMm: '1.8 mm',
  },
  {
    id: 'pull-up-envejecido',
    name: 'Cuero Pull-Up Envejecido',
    shortName: 'Pull-Up Envejecido',
    subtitle: 'Acabado encerado con matices cálidos que acentúa la pátina artesanal.',
    cssClass: 'texture-pullup',
    multiplier: 1.08,
    thicknessMm: '2.0 mm',
  },
  {
    id: 'liso-satinado',
    name: 'Cuero Liso Ejecutivo',
    shortName: 'Liso Ejecutivo',
    subtitle: 'Poro fino satinado de sobriedad contemporánea para directorios.',
    cssClass: 'texture-smooth',
    multiplier: 1.04,
    thicknessMm: '1.6 mm',
  },
  {
    id: 'eco-arquitectonico',
    name: 'Cuero Ecológico Arquitectónico',
    shortName: 'Eco Arquitectónico',
    subtitle: 'Trama cruzada de alto tráfico; excelente relación volumen-presupuesto.',
    cssClass: 'texture-eco',
    multiplier: 0.68,
    thicknessMm: '1.5 mm',
  },
];

export type LiningOptionId =
  | 'gamuza-mostaza'
  | 'gamuza-arena'
  | 'gamuza-carbon'
  | 'seda-marfil';

export interface LiningOption {
  id: LiningOptionId;
  name: string;
  hex: string;
  inkHex: string;
  unitSurcharge: number;
  note: string;
}

export const LINING_OPTIONS: LiningOption[] = [
  {
    id: 'gamuza-mostaza',
    name: 'Gamuza Mostaza Taller',
    hex: '#B8872E',
    inkHex: '#231A0B',
    unitSurcharge: 1.8,
    note: 'Contraste cálido insignia de nuestras carpetas ejecutivas.',
  },
  {
    id: 'gamuza-arena',
    name: 'Gamuza Arena Cruda',
    hex: '#C8B496',
    inkHex: '#2A231B',
    unitSurcharge: 1.5,
    note: 'Tono mineral luminoso que armoniza con cualquier curtiembre.',
  },
  {
    id: 'gamuza-carbon',
    name: 'Gamuza Carbón Mate',
    hex: '#282421',
    inkHex: '#E8E2D8',
    unitSurcharge: 1.5,
    note: 'Interior monocromático de máxima discreción y resistencia a manchas.',
  },
  {
    id: 'seda-marfil',
    name: 'Seda Institucional Marfil',
    hex: '#EFEAE0',
    inkHex: '#2A231B',
    unitSurcharge: 0,
    note: 'Acabado clásico para portatítulos ceremoniales y agendas.',
  },
];

export type StitchThreadId = 'tono' | 'lino-crudo' | 'bronce-encerado' | 'ebano';

export interface StitchThreadOption {
  id: StitchThreadId;
  name: string;
  hex: string | null; // null = tone-on-tone derived from leather
  swatchHex: string;
}

export const STITCH_THREADS: StitchThreadOption[] = [
  { id: 'tono', name: 'Tono sobre tono', hex: null, swatchHex: '#7A6F63' },
  { id: 'lino-crudo', name: 'Lino Crudo', hex: '#E5D9C3', swatchHex: '#E5D9C3' },
  { id: 'bronce-encerado', name: 'Bronce Encerado', hex: '#C99E5C', swatchHex: '#C99E5C' },
  { id: 'ebano', name: 'Ébano Mate', hex: '#12100E', swatchHex: '#12100E' },
];

export type HardwareFinishId = 'bronce-envejecido' | 'oro-satinado' | 'niquel-oscuro' | 'sin-herraje';

export interface HardwareFinishOption {
  id: HardwareFinishId;
  name: string;
  hex: string;
  highlightHex: string;
  unitSurcharge: number;
}

export const HARDWARE_FINISHES: HardwareFinishOption[] = [
  {
    id: 'bronce-envejecido',
    name: 'Bronce Envejecido',
    hex: '#9E7840',
    highlightHex: '#DFC18A',
    unitSurcharge: 1.2,
  },
  {
    id: 'oro-satinado',
    name: 'Oro Satinado',
    hex: '#C9A55A',
    highlightHex: '#F3DFB0',
    unitSurcharge: 1.6,
  },
  {
    id: 'niquel-oscuro',
    name: 'Níquel Oscuro',
    hex: '#595C61',
    highlightHex: '#A6AAB2',
    unitSurcharge: 1.2,
  },
  {
    id: 'sin-herraje',
    name: 'Corte Limpio (Sin Herraje)',
    hex: 'transparent',
    highlightHex: 'transparent',
    unitSurcharge: 0,
  },
];

export type ClosureStyleId = 'correa-broche' | 'imantado-oculto' | 'abierto-limpio';

export interface ClosureStyleOption {
  id: ClosureStyleId;
  name: string;
  subtitle: string;
  unitSurcharge: number;
}

export const CLOSURE_STYLES: ClosureStyleOption[] = [
  {
    id: 'correa-broche',
    name: 'Correa con Broche Metálico',
    subtitle: 'Lengüeta cosida a mano con botón sólido en el lomo frontal.',
    unitSurcharge: 2.2,
  },
  {
    id: 'imantado-oculto',
    name: 'Cierre Imantado Oculto',
    subtitle: 'Solapa magnética limpia sin herrajes expuestos.',
    unitSurcharge: 1.5,
  },
  {
    id: 'abierto-limpio',
    name: 'Perfil Abierto Arquitectónico',
    subtitle: 'Silueta pura sin cierre, ideal para menús y portatítulos.',
    unitSurcharge: 0,
  },
];

export type EmbossingId = 'bajo-relieve' | 'oro-mate' | 'bronce' | 'negro-foil' | 'laser';

export interface EmbossingTechnique {
  id: EmbossingId;
  name: string;
  subtitle: string;
  unitSurcharge: number;
  setupFee: number;
  previewColor: string;
}

export const EMBOSSING_TECHNIQUES: EmbossingTechnique[] = [
  {
    id: 'bajo-relieve',
    name: 'Bajo Relieve Seco',
    subtitle: 'Troquel de bronce a presión y calor sin pigmento (elegancia discreta)',
    unitSurcharge: 0,
    setupFee: 45,
    previewColor: 'rgba(10, 7, 5, 0.65)',
  },
  {
    id: 'oro-mate',
    name: 'Hot Stamping Oro Mate',
    subtitle: 'Foil metálico dorado satinado sobre troquel de precisión',
    unitSurcharge: 1.4,
    setupFee: 55,
    previewColor: '#DEC086',
  },
  {
    id: 'bronce',
    name: 'Hot Stamping Bronce',
    subtitle: 'Acabado bronce envejecido exclusivo del taller',
    unitSurcharge: 1.4,
    setupFee: 55,
    previewColor: '#C2935B',
  },
  {
    id: 'negro-foil',
    name: 'Hot Stamping Negro',
    subtitle: 'Alto contraste nítido ideal sobre cuero cognac o suela curtida',
    unitSurcharge: 1.2,
    setupFee: 50,
    previewColor: '#12100E',
  },
  {
    id: 'laser',
    name: 'Grabado Láser de Precisión',
    subtitle: 'Ideal para escudos complejos o personalización individual con nombre',
    unitSurcharge: 1.85,
    setupFee: 25,
    previewColor: 'rgba(20, 14, 10, 0.80)',
  },
];

export type LogoPlacementId = 'centro-superior' | 'centro-clasico' | 'esquina-inferior';

export const LOGO_PLACEMENTS: { id: LogoPlacementId; label: string }[] = [
  { id: 'centro-superior', label: 'Centro Superior' },
  { id: 'centro-clasico', label: 'Centro Clásico' },
  { id: 'esquina-inferior', label: 'Esquina Inferior' },
];

export type LogoScaleId = 'discreto' | 'equilibrado' | 'protagonista';

export const LOGO_SCALES: { id: LogoScaleId; label: string; factor: number }[] = [
  { id: 'discreto', label: 'Discreto', factor: 0.82 },
  { id: 'equilibrado', label: 'Equilibrado', factor: 1.0 },
  { id: 'protagonista', label: 'Protagonista', factor: 1.22 },
];

export type ProductFormatId = 'estandar' | 'ejecutivo' | 'compacto';

export interface ProductFormatOption {
  id: ProductFormatId;
  label: string;
  dimensions: string;
  priceMultiplier: number;
  widthCm: number;
  heightCm: number;
}

export type B2BProductId =
  | 'carpeta-directorio'
  | 'agenda-ejecutiva'
  | 'porta-menu'
  | 'portatitulo-solemne'
  | 'set-viaje-vip';

export interface B2BProductLine {
  id: B2BProductId;
  sku: string;
  name: string;
  vertical: string;
  baseUnitPrice: number;
  minOrder: number;
  specs: string;
  dimensions: string;
  image: BrandImageSource;
  defaultTone: LeatherToneId;
  defaultTexture: MaterialTextureId;
  defaultLining: LiningOptionId;
  defaultClosure: ClosureStyleId;
  leadDaysBase: number;
  formats: ProductFormatOption[];
}

export const B2B_PRODUCT_LINES: B2BProductLine[] = [
  {
    id: 'carpeta-directorio',
    sku: 'GAB-CORP-01',
    name: 'Carpeta Portadocumentos de Directorio',
    vertical: 'Empresas y Alta Dirección',
    baseUnitPrice: 44.0,
    minOrder: 25,
    specs: 'Interior forrado en gamuza, tarjetero integrado, porta bolígrafo y solapa para documentos.',
    dimensions: '24 × 32 cm (A4)',
    image: BRAND_IMAGES.corporateReal,
    defaultTone: 'vino-burdeos',
    defaultTexture: 'liso-satinado',
    defaultLining: 'gamuza-mostaza',
    defaultClosure: 'correa-broche',
    leadDaysBase: 12,
    formats: [
      { id: 'estandar', label: 'Estándar A4', dimensions: '24 × 32 cm', priceMultiplier: 1.0, widthCm: 24, heightCm: 32 },
      { id: 'ejecutivo', label: 'Ejecutivo + Laptop 14"', dimensions: '26 × 36 cm', priceMultiplier: 1.18, widthCm: 26, heightCm: 36 },
      { id: 'compacto', label: 'Compacto A5', dimensions: '18 × 24 cm', priceMultiplier: 0.84, widthCm: 18, heightCm: 24 },
    ],
  },
  {
    id: 'agenda-ejecutiva',
    sku: 'GAB-CORP-02',
    name: 'Agenda Ejecutiva 2026',
    vertical: 'Empresas y Alta Dirección',
    baseUnitPrice: 28.5,
    minOrder: 25,
    specs: 'Papel marfil 90g cosido a hilo, bolsillo interno, cinta marcadora y cubierta recargable.',
    dimensions: '15 × 21.5 cm (A5)',
    image: BRAND_IMAGES.agendaEditorial,
    defaultTone: 'verde-bosque',
    defaultTexture: 'full-grain-pebble',
    defaultLining: 'gamuza-arena',
    defaultClosure: 'correa-broche',
    leadDaysBase: 10,
    formats: [
      { id: 'estandar', label: 'Ejecutiva A5', dimensions: '15 × 21.5 cm', priceMultiplier: 1.0, widthCm: 15, heightCm: 21.5 },
      { id: 'ejecutivo', label: 'Escritorio B5', dimensions: '18 × 25 cm', priceMultiplier: 1.15, widthCm: 18, heightCm: 25 },
      { id: 'compacto', label: 'Bolsillo A6', dimensions: '11 × 16 cm', priceMultiplier: 0.82, widthCm: 11, heightCm: 16 },
    ],
  },
  {
    id: 'porta-menu',
    sku: 'GAB-HOSP-03',
    name: 'Porta Menú Gastronómico',
    vertical: 'Hotelería y Gastronomía',
    baseUnitPrice: 34.0,
    minOrder: 25,
    specs: 'Lomo doble cosido, tornillería en bronce oculta y acabado protector contra humedad y grasa.',
    dimensions: '23 × 31 cm',
    image: BRAND_IMAGES.menuRondador,
    defaultTone: 'cuero-crudo',
    defaultTexture: 'pull-up-envejecido',
    defaultLining: 'gamuza-carbon',
    defaultClosure: 'abierto-limpio',
    leadDaysBase: 12,
    formats: [
      { id: 'estandar', label: 'Carta Principal A4', dimensions: '23 × 31 cm', priceMultiplier: 1.0, widthCm: 23, heightCm: 31 },
      { id: 'ejecutivo', label: 'Carta Vinos Larga', dimensions: '17 × 34 cm', priceMultiplier: 1.06, widthCm: 17, heightCm: 34 },
      { id: 'compacto', label: 'Postres / Portacuenta', dimensions: '14 × 22 cm', priceMultiplier: 0.72, widthCm: 14, heightCm: 22 },
    ],
  },
  {
    id: 'portatitulo-solemne',
    sku: 'GAB-INST-04',
    name: 'Portatítulo Solemne Institucional',
    vertical: 'Instituciones y Protocolo',
    baseUnitPrice: 24.0,
    minOrder: 30,
    specs: 'Estructura rígida acolchada, esquineros de seda interior y escudo institucional en portada.',
    dimensions: '23 × 31.5 cm',
    image: BRAND_IMAGES.academicDiploma,
    defaultTone: 'verde-bosque',
    defaultTexture: 'eco-arquitectonico',
    defaultLining: 'seda-marfil',
    defaultClosure: 'abierto-limpio',
    leadDaysBase: 10,
    formats: [
      { id: 'estandar', label: 'Diploma A4 Vertical', dimensions: '23 × 31.5 cm', priceMultiplier: 1.0, widthCm: 23, heightCm: 31.5 },
      { id: 'ejecutivo', label: 'Título Panorámico', dimensions: '33 × 24 cm', priceMultiplier: 1.12, widthCm: 33, heightCm: 24 },
      { id: 'compacto', label: 'Certificado Media Carta', dimensions: '17 × 23 cm', priceMultiplier: 0.84, widthCm: 17, heightCm: 23 },
    ],
  },
  {
    id: 'set-viaje-vip',
    sku: 'GAB-VIAJ-05',
    name: 'Portapasaporte Ecuador & Viaje VIP',
    vertical: 'Viaje y Regalos VIP',
    baseUnitPrice: 36.0,
    minOrder: 25,
    specs: 'Perfil delgado a la medida del pasaporte ecuatoriano con ranuras de tarjetas y pase de abordar.',
    dimensions: '10 × 14 cm',
    image: BRAND_IMAGES.passportEcuador,
    defaultTone: 'suela-curtida',
    defaultTexture: 'pull-up-envejecido',
    defaultLining: 'gamuza-arena',
    defaultClosure: 'abierto-limpio',
    leadDaysBase: 10,
    formats: [
      { id: 'estandar', label: 'Pasaporte Clásico', dimensions: '10 × 14 cm', priceMultiplier: 1.0, widthCm: 10, heightCm: 14 },
      { id: 'ejecutivo', label: 'Organizador de Vuelo', dimensions: '12 × 22 cm', priceMultiplier: 1.28, widthCm: 12, heightCm: 22 },
      { id: 'compacto', label: 'Tarjetero Ejecutivo', dimensions: '8 × 10.5 cm', priceMultiplier: 0.74, widthCm: 8, heightCm: 10.5 },
    ],
  },
];

export type QuoteScenarioId =
  | 'directorio-regalos'
  | 'hoteleria-gastronomia'
  | 'graduacion-institucional'
  | 'viaje-vip';

export interface QuoteScenario {
  id: QuoteScenarioId;
  index: string;
  title: string;
  subtitle: string;
  recommendedProductId: B2BProductId;
  recommendedToneId: LeatherToneId;
  recommendedTextureId: MaterialTextureId;
  recommendedLiningId: LiningOptionId;
  recommendedEmbossingId: EmbossingId;
  recommendedClosureId: ClosureStyleId;
  recommendedQty: number;
  rationale: string;
}

export const QUOTE_SCENARIOS: QuoteScenario[] = [
  {
    id: 'directorio-regalos',
    index: '01',
    title: 'Empresas y Directorio',
    subtitle: 'Carpetas ejecutivas, agendas anuales y detalles de fidelización para clientes clave.',
    recommendedProductId: 'carpeta-directorio',
    recommendedToneId: 'vino-burdeos',
    recommendedTextureId: 'liso-satinado',
    recommendedLiningId: 'gamuza-mostaza',
    recommendedEmbossingId: 'bajo-relieve',
    recommendedClosureId: 'correa-broche',
    recommendedQty: 100,
    rationale:
      'Recomendación Nayón: Cuero Liso en Vino Burdeos con forro en Gamuza Mostaza y bajo relieve seco para presencia sobria de directorio.',
  },
  {
    id: 'hoteleria-gastronomia',
    index: '02',
    title: 'Hotelería y Gastronomía',
    subtitle: 'Porta menús, portacuentas y piezas de mesa hechos para resistir el servicio diario.',
    recommendedProductId: 'porta-menu',
    recommendedToneId: 'cuero-crudo',
    recommendedTextureId: 'pull-up-envejecido',
    recommendedLiningId: 'gamuza-carbon',
    recommendedEmbossingId: 'negro-foil',
    recommendedClosureId: 'abierto-limpio',
    recommendedQty: 50,
    rationale:
      'Recomendación Nayón: Cuero Pull-Up Envejecido en Cuero Crudo, costura reforzada y hot stamping negro o dorado para lectura impecable en sala.',
  },
  {
    id: 'graduacion-institucional',
    index: '03',
    title: 'Instituciones y Protocolo',
    subtitle: 'Portatítulos solemnes y carpetas ceremoniales con el escudo oficial.',
    recommendedProductId: 'portatitulo-solemne',
    recommendedToneId: 'verde-bosque',
    recommendedTextureId: 'eco-arquitectonico',
    recommendedLiningId: 'seda-marfil',
    recommendedEmbossingId: 'oro-mate',
    recommendedClosureId: 'abierto-limpio',
    recommendedQty: 150,
    rationale:
      'Recomendación Nayón: Estructura rígida en Verde Bosque con interior en Seda Marfil y troquel oficial en Oro Mate.',
  },
  {
    id: 'viaje-vip',
    index: '04',
    title: 'Viaje y Regalos VIP',
    subtitle: 'Portapasaportes, organizadores de vuelo y accesorios para socios y congresos.',
    recommendedProductId: 'set-viaje-vip',
    recommendedToneId: 'suela-curtida',
    recommendedTextureId: 'pull-up-envejecido',
    recommendedLiningId: 'gamuza-arena',
    recommendedEmbossingId: 'bajo-relieve',
    recommendedClosureId: 'abierto-limpio',
    recommendedQty: 60,
    rationale:
      'Recomendación Nayón: Portapasaporte en Suela Curtida Pull-Up con bajo relieve profundo y costura en bronce encerado.',
  },
];

export interface B2BComplementAddon {
  id: string;
  name: string;
  unitPrice: number;
  detail: string;
}

export const B2B_ADDONS: B2BComplementAddon[] = [
  {
    id: 'llavero-cuero',
    name: 'Llavero en cuero con logo grabado',
    unitPrice: 4.5,
    detail: 'Herraje metálico al tono del pedido',
  },
  {
    id: 'caja-rigida',
    name: 'Estuche rígido de presentación con sello',
    unitPrice: 3.8,
    detail: 'Cartulina texturizada mate lista para obsequio',
  },
  {
    id: 'personalizacion-nominal',
    name: 'Grabado individual de nombre por destinatario',
    unitPrice: 2.25,
    detail: 'Iniciales o nombre completo en cada pieza',
  },
];

export interface VolumeTier {
  id: string;
  label: string;
  minQty: number;
  maxQty: number | null;
  defaultQty: number;
  discountRate: number;
  extraLeadDays: number;
}

export const VOLUME_TIERS: VolumeTier[] = [
  { id: 't1', label: '25 – 49 uds', minQty: 25, maxQty: 49, defaultQty: 30, discountRate: 0, extraLeadDays: 0 },
  { id: 't2', label: '50 – 149 uds', minQty: 50, maxQty: 149, defaultQty: 100, discountRate: 0.12, extraLeadDays: 2 },
  { id: 't3', label: '150 – 499 uds', minQty: 150, maxQty: 499, defaultQty: 250, discountRate: 0.22, extraLeadDays: 4 },
  { id: 't4', label: '500+ uds', minQty: 500, maxQty: null, defaultQty: 500, discountRate: 0.30, extraLeadDays: 7 },
];

export function getTierForQuantity(qty: number): VolumeTier {
  if (qty >= 500) return VOLUME_TIERS[3];
  if (qty >= 150) return VOLUME_TIERS[2];
  if (qty >= 50) return VOLUME_TIERS[1];
  return VOLUME_TIERS[0];
}

export function getNextTierHint(qty: number): { targetQty: number; nextDiscountPercent: number } | null {
  if (qty >= 35 && qty < 50) return { targetQty: 50, nextDiscountPercent: 12 };
  if (qty >= 120 && qty < 150) return { targetQty: 150, nextDiscountPercent: 22 };
  if (qty >= 420 && qty < 500) return { targetQty: 500, nextDiscountPercent: 30 };
  return null;
}

export interface B2BVertical {
  index: string;
  title: string;
  outcome: string;
  deliverables: string;
  targetProductId: B2BProductId;
  targetScenarioId: QuoteScenarioId;
  image: BrandImageSource;
  imageAlt: string;
}

export const B2B_VERTICALS: B2BVertical[] = [
  {
    index: '01.',
    title: 'Empresas y Directorio',
    outcome:
      'Carpetas, portadocumentos, llaveros y kits de eventos que proyectan solidez en cada reunión estratégica.',
    deliverables: 'Carpetas A4 · Agendas 2026 · Llaveros y estuches corporativos',
    targetProductId: 'carpeta-directorio',
    targetScenarioId: 'directorio-regalos',
    image: BRAND_IMAGES.corporateReal,
    imageAlt: 'Carpetas ejecutivas, llaveros de cuero y estuches corporativos personalizados de Gabriani',
  },
  {
    index: '02.',
    title: 'Hotelería y Gastronomía',
    outcome:
      'Porta menús, portacuentas y piezas de mesa con carácter que reciben a tus comensales y resisten el ritmo diario.',
    deliverables: 'Porta menús · Portacuentas · Posavasos y señalética de sala',
    targetProductId: 'porta-menu',
    targetScenarioId: 'hoteleria-gastronomia',
    image: BRAND_IMAGES.menuRondador,
    imageAlt: 'Porta menús en cuero cognac envejecido con grabado en negro y oro mate para restaurante',
  },
  {
    index: '03.',
    title: 'Instituciones y Protocolo',
    outcome:
      'Portatítulos solemnes y portarretratos ceremoniales con troqueles fieles al escudo oficial de tu institución.',
    deliverables: 'Portatítulos en cuero · Portarretratos · Carpetas de graduación',
    targetProductId: 'portatitulo-solemne',
    targetScenarioId: 'graduacion-institucional',
    image: BRAND_IMAGES.academicDiploma,
    imageAlt: 'Portatítulo institucional y portarretrato ceremonial en cuero verde bosque repujado',
  },
  {
    index: '04.',
    title: 'Viaje y Regalos VIP',
    outcome:
      'Portapasaportes y accesorios de viaje confeccionados a mano para acompañar a tus clientes y socios dentro y fuera del país.',
    deliverables: 'Portapasaportes · Identificadores de equipaje · Tarjeteros',
    targetProductId: 'set-viaje-vip',
    targetScenarioId: 'viaje-vip',
    image: BRAND_IMAGES.passportEcuador,
    imageAlt: 'Portapasaporte ecuatoriano en cuero genuino café oscuro con costura artesanal y bajo relieve',
  },
];

export interface Testimonial {
  quote: string;
  metric: string;
  author: string;
  role: string;
  organization: string;
  city: string;
}

export const B2B_TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Dejamos atrás los artículos promocionales descartables y confiamos nuestras carpetas y agendas corporativas al taller de Gabriani en Nayón. La nitidez del bajo relieve y la puntualidad en la entrega de 320 piezas superaron las expectativas del directorio.',
    metric: '320 piezas entregadas en 12 días hábiles · 0 reprocesos',
    author: 'María Fernanda Orbe',
    role: 'Gerente de Relaciones Corporativas',
    organization: 'Andes Capital & Fideicomisos',
    city: 'Quito',
  },
  {
    quote:
      'Buscábamos porta menús y portacuentas con carácter que soportaran el servicio intenso de todos los días. Tras dieciocho meses en mesa, la piel se conserva impecable y nuestros clientes siempre destacan el detalle.',
    metric: '85 porta menús en servicio continuo · 18 meses comprobados',
    author: 'Sebastián Chiriboga',
    role: 'Director de Hospitalidad',
    organization: 'Casa Altiplano Hotel & Bistro',
    city: 'Cuenca',
  },
];

export type BoutiqueCategory = 'Todas' | 'Escritorio' | 'Viaje' | 'Accesorios';

export interface BoutiqueProduct {
  id: string;
  sku: string;
  name: string;
  category: Exclude<BoutiqueCategory, 'Todas'>;
  material: string;
  price: number;
  dimensions: string;
  shortDescription: string;
  craftNote: string;
  availableTones: LeatherToneId[];
  defaultTone: LeatherToneId;
  image: BrandImageSource;
  imageAlt: string;
  inStock: boolean;
}

export const BOUTIQUE_PRODUCTS: BoutiqueProduct[] = [
  {
    id: 'btq-portapasaporte',
    sku: 'BTQ-VIA-01',
    name: 'Portapasaporte Ecuador',
    category: 'Viaje',
    material: 'Cuero Genuino Full-Grain',
    price: 36,
    dimensions: '10 × 14 cm · Ranuras para pasaporte, tarjetas y pase de abordar',
    shortDescription:
      'Diseñado a la medida exacta del pasaporte ecuatoriano e internacional, con costura manual y perfil delgado de bolsillo.',
    craftNote: 'Bordes bruñidos a mano y costura encerada en nuestro taller de Nayón.',
    availableTones: ['suela-curtida', 'cuero-crudo', 'ebano'],
    defaultTone: 'suela-curtida',
    image: BRAND_IMAGES.passportEcuador,
    imageAlt: 'Portapasaporte en cuero genuino suela curtida con pasaporte de la República del Ecuador',
    inStock: true,
  },
  {
    id: 'btq-agenda-2026',
    sku: 'BTQ-ESC-02',
    name: 'Agenda Artesanal 2026',
    category: 'Escritorio',
    material: 'Cuero Curtido Vegetal',
    price: 42,
    dimensions: '15 × 21.5 cm · 240 páginas papel marfil 90g',
    shortDescription:
      'Encuadernación cosida a hilo con cubierta en piel genuina y cierre metálico en bronce envejecido.',
    craftNote: 'Confeccionada pieza a pieza sin procesos en serie.',
    availableTones: ['verde-bosque', 'cuero-crudo', 'vino-burdeos'],
    defaultTone: 'verde-bosque',
    image: BRAND_IMAGES.agendaEditorial,
    imageAlt: 'Agenda artesanal 2026 en cuero verde bosque junto a carpeta en piel cognac',
    inStock: true,
  },
  {
    id: 'btq-carpeta-ejecutiva',
    sku: 'BTQ-ESC-03',
    name: 'Portafolios Ejecutivo A4',
    category: 'Escritorio',
    material: 'Cuero Genuino con Forro Gamuza',
    price: 78,
    dimensions: '24 × 32 cm · Compatible con documentos A4 y tablet/laptop 13"',
    shortDescription:
      'Estructura sobria y resistente pensada para juntas directivas, contratos y viajes de trabajo.',
    craftNote: 'Corte individual de piel seleccionada y cierre de broche en latón.',
    availableTones: ['vino-burdeos', 'ebano', 'suela-curtida'],
    defaultTone: 'vino-burdeos',
    image: BRAND_IMAGES.corporateReal,
    imageAlt: 'Portafolios ejecutivo en cuero vino burdeos y ébano con interior en gamuza',
    inStock: true,
  },
  {
    id: 'btq-portamenu-coleccion',
    sku: 'BTQ-ACC-04',
    name: 'Set de Mesa & Posavasos de Taller',
    category: 'Accesorios',
    material: 'Cuero Doble Capa Cosida',
    price: 34,
    dimensions: '4 posavasos de 10 cm · Grosor 4 mm sellado',
    shortDescription:
      'Doble lámina de cuero genuino con costura perimetral contrastante y acabado protector contra humedad.',
    craftNote: 'Ideal para mesa de directorio, bar en casa o regalo de cortesía.',
    availableTones: ['cuero-crudo', 'verde-bosque', 'suela-curtida'],
    defaultTone: 'cuero-crudo',
    image: BRAND_IMAGES.hospitalityStudio,
    imageAlt: 'Posavasos circulares y porta menú en cuero verde bosque y cognac cosidos a mano',
    inStock: true,
  },
  {
    id: 'btq-tarjetero-slim',
    sku: 'BTQ-ACC-05',
    name: 'Tarjetero Minimalista de Bolsillo',
    category: 'Accesorios',
    material: 'Cuero Genuino Full-Grain',
    price: 26,
    dimensions: '7.5 × 10.2 cm · Capacidad para 6 tarjetas y billetes',
    shortDescription:
      'Perfil arquitectónico extrafino que se adapta a tu uso diario sin deformar el bolsillo del saco.',
    craftNote: 'Rebajado manual en los cantos y terminación con cera natural.',
    availableTones: ['cuero-crudo', 'ebano', 'vino-burdeos'],
    defaultTone: 'cuero-crudo',
    image: BRAND_IMAGES.corporateStudio,
    imageAlt: 'Tarjetero minimalista en cuero cognac junto a libreta ejecutiva y bolígrafo de bronce',
    inStock: true,
  },
  {
    id: 'btq-carpeta-taller',
    sku: 'BTQ-VIA-06',
    name: 'Libreta de Viaje con Broche',
    category: 'Viaje',
    material: 'Cuero Suela Curtida',
    price: 58,
    dimensions: '17 × 23 cm · Recargable con cierre en latón',
    shortDescription:
      'Nuestra pieza emblemática de mesa de taller: piel gruesa de flor entera, costura vista y herraje sólido.',
    craftNote: 'Recargable de por vida en nuestro taller de Nayón.',
    availableTones: ['suela-curtida', 'cuero-crudo', 'ebano'],
    defaultTone: 'suela-curtida',
    image: BRAND_IMAGES.heroWorkbench,
    imageAlt: 'Libreta de cuero marrón con broche metálico sobre mesa de carpintero en el taller de Nayón',
    inStock: true,
  },
];

export const ECUADOR_CITIES = [
  'Quito',
  'Nayón / Valles',
  'Guayaquil',
  'Cuenca',
  'Ambato',
  'Manta',
  'Santo Domingo',
  'Loja',
  'Ibarra',
  'Otra ciudad (Ecuador)',
] as const;
