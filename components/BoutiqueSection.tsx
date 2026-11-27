'use client';

import { useState } from 'react';
import { Eye, Plus, ShoppingBag, X } from 'lucide-react';
import {
  BOUTIQUE_PRODUCTS,
  LEATHER_TONES,
  type BoutiqueCategory,
  type BoutiqueProduct,
  type LeatherToneId,
} from '@/lib/gabriani-data';
import EditorialImage from './EditorialImage';

export interface AddToBagPayload {
  product: BoutiqueProduct;
  toneId: LeatherToneId;
  monogram: string;
}

interface BoutiqueSectionProps {
  bagItemCount: number;
  onOpenBag: () => void;
  onAddToBag: (payload: AddToBagPayload, openDrawerAfter?: boolean) => void;
}

const CATEGORIES: BoutiqueCategory[] = ['Todas', 'Escritorio', 'Viaje', 'Accesorios'];

function formatUsd(amount: number): string {
  return new Intl.NumberFormat('es-EC', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
}

export default function BoutiqueSection({
  bagItemCount,
  onOpenBag,
  onAddToBag,
}: BoutiqueSectionProps) {
  const [activeCategory, setActiveCategory] = useState<BoutiqueCategory>('Todas');
  const [quickViewProduct, setQuickViewProduct] = useState<BoutiqueProduct | null>(null);
  const [selectedTone, setSelectedTone] = useState<LeatherToneId>('cuero-crudo');
  const [monogram, setMonogram] = useState('');

  const filteredProducts =
    activeCategory === 'Todas'
      ? BOUTIQUE_PRODUCTS
      : BOUTIQUE_PRODUCTS.filter((p) => p.category === activeCategory);

  const openQuickView = (product: BoutiqueProduct) => {
    setQuickViewProduct(product);
    setSelectedTone(product.defaultTone);
    setMonogram('');
  };

  const handleQuickViewAdd = (instantCheckout: boolean) => {
    if (!quickViewProduct) return;
    onAddToBag(
      {
        product: quickViewProduct,
        toneId: selectedTone,
        monogram: monogram.trim().toUpperCase().slice(0, 3),
      },
      instantCheckout
    );
    setQuickViewProduct(null);
  };

  const activeQuickTone =
    LEATHER_TONES.find((t) => t.id === selectedTone) ?? LEATHER_TONES[0];

  return (
    <section id="boutique" className="bg-[#F6F3EE] py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Editorial Boutique Header & Clean Underline Filter Line */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#DCD5CA] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#8C5A3C]">
              Boutique de Taller · Nayón, Ecuador
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,3.8vw,3.5rem)] font-normal leading-[1.06] text-[#1A1714]">
              Piezas singulares listas para envío inmediato.
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-[#5C544B] sm:text-sm">
              Compra directa sin mínimo de unidades, con grabado artesanal de iniciales incluido y
              envío asegurado gratuito desde $65 USD a todo el Ecuador.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-6 lg:justify-end">
            <div
              role="tablist"
              aria-label="Filtrar boutique por categoría"
              className="flex items-center gap-6"
            >
              {CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={`relative pb-1.5 text-[11px] font-medium uppercase tracking-[0.18em] whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'text-[#1A1714] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1.5px] after:bg-[#1A1714]'
                        : 'text-[#5C544B] hover:text-[#1A1714]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex items-center gap-2 border border-[#141210] bg-transparent px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#141210] whitespace-nowrap shrink-0 transition-colors hover:bg-[#141210] hover:text-[#F6F3EE]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Bolsa</span>
              <span className="font-mono tabular-nums">({bagItemCount})</span>
            </button>
          </div>
        </div>

        {/* 3-Column High-Fashion Borderless Portrait Gallery */}
        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const defaultToneObj =
              LEATHER_TONES.find((t) => t.id === product.defaultTone) ?? LEATHER_TONES[0];

            return (
              <article key={product.id} className="group flex flex-col">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#ECE7DF]">
                  <EditorialImage
                    src={product.image}
                    alt={product.imageAlt}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    fallbackLabel={product.name}
                  />

                  {/* Subtle Obsidian Action Overlay on Hover (also keyboard/touch accessible below) */}
                  <div className="absolute inset-x-0 bottom-0 flex translate-y-full border-t border-[#F6F3EE]/15 bg-[#141210]/92 transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0">
                    <button
                      type="button"
                      onClick={() => openQuickView(product)}
                      className="flex flex-1 items-center justify-center gap-1.5 border-r border-[#F6F3EE]/15 py-3.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F6F3EE] transition-colors hover:bg-[#1D1A17]"
                    >
                      <Eye className="h-3.5 w-3.5 text-[#CFA972]" />
                      Personalizar
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onAddToBag(
                          {
                            product,
                            toneId: defaultToneObj.id,
                            monogram: '',
                          },
                          false
                        )
                      }
                      className="flex flex-1 items-center justify-center gap-1.5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#CFA972] transition-colors hover:bg-[#183328] hover:text-[#F6F3EE]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Añadir
                    </button>
                  </div>
                </div>

                {/* Unboxed Luxury Editorial Caption */}
                <div className="mt-4 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-serif text-xl font-medium text-[#1A1714]">
                        {product.name}
                      </h3>
                      <span className="font-mono text-sm font-medium text-[#1A1714] tabular-nums shrink-0">
                        {formatUsd(product.price)}
                      </span>
                    </div>

                    <p className="mt-1 text-[11px] text-[#5C544B]">
                      {product.category} · {product.material}
                    </p>
                  </div>

                  {/* Subtle Always-Reachable Mobile/Desktop Controls */}
                  <div className="mt-3.5 flex items-center justify-between border-t border-[#DCD5CA] pt-3">
                    <button
                      type="button"
                      onClick={() => openQuickView(product)}
                      className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#5C544B] transition-colors hover:text-[#1A1714]"
                    >
                      Iniciales y detalles
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onAddToBag(
                          {
                            product,
                            toneId: defaultToneObj.id,
                            monogram: '',
                          },
                          false
                        )
                      }
                      className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#183328] transition-colors hover:text-[#8C5A3C]"
                    >
                      + Bolsa
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Sharp Architectural Quick-View Modal */}
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141210]/75 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdp-modal-title"
          onClick={() => setQuickViewProduct(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto border border-[#DCD5CA] bg-[#F6F3EE] p-6 lg:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Cerrar detalles del producto"
              className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center border border-[#DCD5CA] text-[#1A1714] hover:bg-[#ECE7DF]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="md:col-span-6">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#ECE7DF]">
                  <EditorialImage
                    src={quickViewProduct.image}
                    alt={quickViewProduct.imageAlt}
                    sizes="(max-width: 768px) 100vw, 400px"
                    fallbackLabel={quickViewProduct.name}
                  />
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[#5C544B]">
                  <strong className="text-[#1A1714]">Oficio de taller:</strong>{' '}
                  {quickViewProduct.craftNote}
                </p>
              </div>

              <div className="flex flex-col justify-between md:col-span-6">
                <div>
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#5C544B]">
                    <span>{quickViewProduct.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{quickViewProduct.sku}</span>
                  </div>

                  <h3
                    id="pdp-modal-title"
                    className="mt-2 font-serif text-3xl font-normal text-[#1A1714]"
                  >
                    {quickViewProduct.name}
                  </h3>

                  <p className="mt-2 font-mono text-xl font-medium text-[#1A1714] tabular-nums">
                    {formatUsd(quickViewProduct.price)}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#5C544B]">
                    {quickViewProduct.shortDescription}
                  </p>
                  <p className="mt-2 text-xs text-[#5C544B]">
                    Dimensiones: {quickViewProduct.dimensions}
                  </p>

                  {/* Leather Color Picker */}
                  <div className="mt-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A1714]">
                      Tono de piel:{' '}
                      <span className="font-normal text-[#5C544B]">{activeQuickTone.name}</span>
                    </p>
                    <div className="mt-2.5 flex items-center gap-3">
                      {quickViewProduct.availableTones.map((toneKey) => {
                        const t = LEATHER_TONES.find((item) => item.id === toneKey);
                        if (!t) return null;
                        const active = selectedTone === t.id;
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => setSelectedTone(t.id)}
                            aria-label={`Seleccionar color ${t.name}`}
                            className={`leather-grain h-9 w-9 border-2 transition-transform ${
                              active
                                ? 'scale-105 border-[#B28A52] ring-2 ring-[#B28A52]/30'
                                : 'border-[#DCD5CA]'
                            }`}
                            style={{ backgroundColor: t.hex }}
                          />
                        );
                      })}
                    </div>
                  </div>

                  {/* Optional 3-Letter Monogram */}
                  <div className="mt-6">
                    <label
                      htmlFor="pdp-monogram"
                      className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A1714]"
                    >
                      Grabado personal en bajo relieve (incluido)
                    </label>
                    <div className="mt-2.5 flex items-center gap-3">
                      <input
                        id="pdp-monogram"
                        type="text"
                        maxLength={3}
                        value={monogram}
                        onChange={(e) =>
                          setMonogram(e.target.value.replace(/[^a-zA-Z]/g, '').toUpperCase())
                        }
                        placeholder="MFO"
                        className="w-24 border-b border-[#1A1714]/40 bg-transparent px-1 py-2 font-mono text-sm uppercase tracking-[0.25em] text-[#1A1714] focus:border-[#1A1714] focus:outline-none"
                      />
                      <div
                        className="leather-grain flex h-11 flex-1 items-center justify-center px-3 font-serif text-sm tracking-[0.28em] text-[#CFA972]"
                        style={{ backgroundColor: activeQuickTone.hex }}
                      >
                        {monogram.trim() || 'SIN INICIALES'}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-2.5 border-t border-[#DCD5CA] pt-5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => handleQuickViewAdd(true)}
                    className="flex-1 bg-[#141210] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F6F3EE] whitespace-nowrap transition-colors hover:bg-[#183328]"
                  >
                    Comprar Ahora
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickViewAdd(false)}
                    className="flex-1 border border-[#141210] bg-transparent px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#141210] whitespace-nowrap transition-colors hover:bg-[#ECE7DF]"
                  >
                    Añadir a Bolsa
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
