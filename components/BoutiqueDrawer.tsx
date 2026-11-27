'use client';

import { useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import {
  ECUADOR_CITIES,
  LEATHER_TONES,
  type BoutiqueProduct,
  type LeatherToneId,
} from '@/lib/gabriani-data';
import EditorialImage from './EditorialImage';

export interface BagItem {
  key: string;
  product: BoutiqueProduct;
  toneId: LeatherToneId;
  monogram: string;
  quantity: number;
}

interface BoutiqueDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
}

interface CheckoutForm {
  fullName: string;
  phone: string;
  city: string;
  address: string;
  paymentMethod: 'tarjeta' | 'transferencia' | 'contra-entrega';
}

interface ConfirmedOrder {
  orderNumber: string;
  total: number;
  shipping: number;
  city: string;
  paymentLabel: string;
  customerName: string;
  itemCount: number;
}

const FREE_SHIPPING_THRESHOLD = 65;
const STANDARD_SHIPPING_USD = 5.5;

function formatUsd(amount: number): string {
  return new Intl.NumberFormat('es-EC', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
}

const PAYMENT_OPTIONS = [
  { id: 'tarjeta', label: 'Tarjeta de Crédito / Débito' },
  { id: 'transferencia', label: 'Transferencia Bancaria (Pichincha / Produbanco)' },
  { id: 'contra-entrega', label: 'Pago Contra Entrega (Nayón, Quito y Valles)' },
] as const;

export default function BoutiqueDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}: BoutiqueDrawerProps) {
  const [form, setForm] = useState<CheckoutForm>({
    fullName: '',
    phone: '',
    city: 'Quito',
    address: '',
    paymentMethod: 'tarjeta',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutForm, string>>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingCost = items.length === 0 ? 0 : qualifiesFreeShipping ? 0 : STANDARD_SHIPPING_USD;
  const grandTotal = subtotal + shippingCost;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPercent = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof CheckoutForm, string>> = {};

    if (form.fullName.trim().length < 3) {
      nextErrors.fullName = 'Ingresa tu nombre completo.';
    }
    if (form.phone.replace(/\D/g, '').length < 9) {
      nextErrors.phone = 'Ingresa un teléfono celular válido.';
    }
    if (form.address.trim().length < 6) {
      nextErrors.address = 'Indica la dirección o referencia de entrega.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const num = Math.floor(1000 + Math.random() * 9000);
    const paymentObj =
      PAYMENT_OPTIONS.find((p) => p.id === form.paymentMethod) ?? PAYMENT_OPTIONS[0];
    const totalCount = items.reduce((acc, i) => acc + i.quantity, 0);

    setConfirmedOrder({
      orderNumber: `#GAB-2026-${num}`,
      total: grandTotal,
      shipping: shippingCost,
      city: form.city,
      paymentLabel: paymentObj.label,
      customerName: form.fullName.trim(),
      itemCount: totalCount,
    });
    onClearBag();
  };

  const handleClose = () => {
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#141210]/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Bolsa Boutique y Checkout Rápido"
      onClick={handleClose}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col border-l border-[#DCD5CA] bg-[#F6F3EE] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#DCD5CA] px-7 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-[#141210]" />
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1A1714]">
              {confirmedOrder ? 'Pedido Confirmado' : 'Bolsa Boutique'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Cerrar bolsa"
            className="inline-flex h-9 w-9 items-center justify-center border border-[#DCD5CA] text-[#1A1714] hover:bg-[#ECE7DF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-7 py-6">
          {confirmedOrder ? (
            <div className="py-6">
              <div className="flex items-center gap-3 text-[#183328]">
                <CheckCircle2 className="h-7 w-7 shrink-0" />
                <div>
                  <p className="font-mono text-xs font-medium text-[#8C5A3C] tabular-nums">
                    Orden {confirmedOrder.orderNumber}
                  </p>
                  <h3 className="font-serif text-3xl font-normal text-[#1A1714]">
                    Gracias, {confirmedOrder.customerName}
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#5C544B]">
                Hemos recibido tu pedido en nuestro taller de Nayón. Prepararemos tus piezas a mano
                y te enviaremos el número de guía en menos de 24 horas laborables.
              </p>

              <dl className="mt-6 divide-y divide-[#DCD5CA] border-y border-[#DCD5CA] text-sm">
                <div className="flex justify-between py-3">
                  <dt className="text-[#5C544B]">Piezas</dt>
                  <dd className="font-mono text-[#1A1714] tabular-nums">
                    {confirmedOrder.itemCount}{' '}
                    {confirmedOrder.itemCount === 1 ? 'unidad' : 'unidades'}
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-[#5C544B]">Destino</dt>
                  <dd className="font-medium text-[#1A1714]">{confirmedOrder.city}, Ecuador</dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-[#5C544B]">Método de pago</dt>
                  <dd className="text-right font-medium text-[#1A1714]">
                    {confirmedOrder.paymentLabel}
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-[#5C544B]">Envío</dt>
                  <dd className="font-mono text-[#1A1714] tabular-nums">
                    {confirmedOrder.shipping === 0 ? 'Gratis' : formatUsd(confirmedOrder.shipping)}
                  </dd>
                </div>
                <div className="flex justify-between py-3 font-semibold">
                  <dt className="text-[#1A1714]">Total del pedido</dt>
                  <dd className="font-mono text-[#183328] tabular-nums">
                    {formatUsd(confirmedOrder.total)}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleClose}
                className="mt-8 w-full bg-[#141210] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F6F3EE] transition-colors hover:bg-[#183328]"
              >
                Volver a Gabriani
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <ShoppingBag className="h-9 w-9 text-[#DCD5CA]" strokeWidth={1.2} />
              <p className="mt-5 font-serif text-2xl text-[#1A1714]">
                Tu bolsa boutique está vacía
              </p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#5C544B]">
                Explora nuestra selección artesanal en cuero genuino con envío inmediato a todo el
                Ecuador.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-7 bg-[#141210] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F6F3EE] hover:bg-[#183328]"
              >
                Explorar Boutique
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Free Shipping Threshold */}
              <div className="border border-[#DCD5CA] bg-[#ECE7DF]/70 p-4">
                <div className="flex items-center gap-2 text-xs text-[#1A1714]">
                  <Truck className="h-4 w-4 shrink-0 text-[#8C5A3C]" />
                  {qualifiesFreeShipping ? (
                    <span>Envío asegurado gratuito incluido en Ecuador.</span>
                  ) : (
                    <span>
                      Te faltan{' '}
                      <strong className="font-mono tabular-nums">
                        {formatUsd(remainingForFree)}
                      </strong>{' '}
                      para envío gratuito en Ecuador.
                    </span>
                  )}
                </div>
                <div className="mt-3 h-1 w-full bg-[#DCD5CA]">
                  <div
                    className="h-full bg-[#141210] transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Itemized List */}
              <ul className="divide-y divide-[#DCD5CA] border-b border-[#DCD5CA]">
                {items.map((item) => {
                  const tone = LEATHER_TONES.find((t) => t.id === item.toneId) ?? LEATHER_TONES[0];
                  return (
                    <li key={item.key} className="flex gap-4 py-4">
                      <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-[#ECE7DF]">
                        <EditorialImage
                          src={item.product.image}
                          alt={item.product.imageAlt}
                          sizes="80px"
                          fallbackLabel={item.product.name}
                        />
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-serif text-lg font-medium text-[#1A1714]">
                              {item.product.name}
                            </p>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.key)}
                              aria-label={`Quitar ${item.product.name}`}
                              className="text-[#5C544B] hover:text-[#8C3B2B]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="mt-0.5 text-xs text-[#5C544B]">
                            {tone.name}
                            {item.monogram ? ` · Grabado: ${item.monogram}` : ''}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#DCD5CA]">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, -1)}
                              aria-label="Disminuir cantidad"
                              className="px-2.5 py-1 text-[#1A1714] hover:bg-[#ECE7DF]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-3 font-mono text-xs tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, 1)}
                              aria-label="Aumentar cantidad"
                              className="px-2.5 py-1 text-[#1A1714] hover:bg-[#ECE7DF]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="font-mono text-sm font-medium text-[#1A1714] tabular-nums">
                            {formatUsd(item.product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Single-Step Checkout Form */}
              <form id="b2c-express-form" onSubmit={handleCheckoutSubmit} noValidate className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1A1714]">
                    Checkout Directo
                  </h3>
                  <span className="text-[11px] text-[#5C544B]">Sin registro</span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="b2c-name" className="block text-[11px] text-[#5C544B]">
                      Nombre completo *
                    </label>
                    <input
                      id="b2c-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, fullName: e.target.value }));
                        setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="Nombre y apellido"
                      className="mt-1 w-full border-b border-[#1A1714]/30 bg-transparent px-1 py-2 text-xs text-[#1A1714] focus:border-[#1A1714] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-[11px] text-[#8C3B2B]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="b2c-phone" className="block text-[11px] text-[#5C544B]">
                      Celular / WhatsApp *
                    </label>
                    <input
                      id="b2c-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, phone: e.target.value }));
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="099 000 0000"
                      className="mt-1 w-full border-b border-[#1A1714]/30 bg-transparent px-1 py-2 text-xs text-[#1A1714] focus:border-[#1A1714] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-[11px] text-[#8C3B2B]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="sm:col-span-1">
                    <label htmlFor="b2c-city" className="block text-[11px] text-[#5C544B]">
                      Ciudad
                    </label>
                    <select
                      id="b2c-city"
                      value={form.city}
                      onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))}
                      className="mt-1 w-full border-b border-[#1A1714]/30 bg-[#F6F3EE] px-1 py-2 text-xs text-[#1A1714] focus:border-[#1A1714] focus:outline-none"
                    >
                      {ECUADOR_CITIES.map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="b2c-address" className="block text-[11px] text-[#5C544B]">
                      Dirección de entrega *
                    </label>
                    <input
                      id="b2c-address"
                      type="text"
                      value={form.address}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, address: e.target.value }));
                        setErrors((prev) => ({ ...prev, address: undefined }));
                      }}
                      placeholder="Calle principal, número y referencia"
                      className="mt-1 w-full border-b border-[#1A1714]/30 bg-transparent px-1 py-2 text-xs text-[#1A1714] focus:border-[#1A1714] focus:outline-none"
                    />
                    {errors.address && (
                      <p className="mt-1 text-[11px] text-[#8C3B2B]">{errors.address}</p>
                    )}
                  </div>
                </div>

                <div className="pt-1">
                  <p className="text-[11px] text-[#5C544B]">Método de pago</p>
                  <div className="mt-2 space-y-2">
                    {PAYMENT_OPTIONS.map((option) => (
                      <label
                        key={option.id}
                        className={`flex cursor-pointer items-center gap-2.5 border px-3.5 py-2.5 text-xs transition-colors ${
                          form.paymentMethod === option.id
                            ? 'border-[#141210] bg-[#ECE7DF]'
                            : 'border-[#DCD5CA] hover:border-[#141210]/50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={form.paymentMethod === option.id}
                          onChange={() =>
                            setForm((prev) => ({ ...prev, paymentMethod: option.id }))
                          }
                          className="accent-[#141210]"
                        />
                        <span className="text-[#1A1714]">{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Sticky Checkout Summary */}
        {!confirmedOrder && items.length > 0 && (
          <div className="border-t border-[#DCD5CA] bg-[#ECE7DF] px-7 py-5">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#5C544B]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">{formatUsd(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#5C544B]">
                <span>Envío asegurado ({form.city})</span>
                <span className="font-mono tabular-nums">
                  {shippingCost === 0 ? 'Gratis' : formatUsd(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between pt-2 text-sm font-semibold text-[#1A1714]">
                <span>Total a pagar</span>
                <span className="font-mono tabular-nums">{formatUsd(grandTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              form="b2c-express-form"
              className="mt-4 w-full bg-[#141210] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F6F3EE] transition-colors hover:bg-[#183328]"
            >
              Confirmar Pedido · {formatUsd(grandTotal)}
            </button>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#5C544B]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#183328]" />
              Garantía directa del taller Gabriani en Nayón
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
