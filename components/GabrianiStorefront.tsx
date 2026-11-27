'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import { MotionConfig } from 'motion/react';
import { Check, ShoppingBag } from 'lucide-react';
import { BOUTIQUE_PRODUCTS, type LeatherToneId } from '@/lib/gabriani-data';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import B2BSolutionsSection from './B2BSolutionsSection';
import AtelierCotizadorTeaser from './AtelierCotizadorTeaser';
import BoutiqueSection, { type AddToBagPayload } from './BoutiqueSection';
import HeritageSection from './HeritageSection';
import Footer from './Footer';
import BoutiqueDrawer, { type BagItem } from './BoutiqueDrawer';

const BAG_STORAGE_KEY = 'gabriani_b2c_bag_v1';
const BAG_SYNC_EVENT = 'gabriani-bag-updated';

interface StoredBagItem {
  productId: string;
  toneId: LeatherToneId;
  monogram: string;
  quantity: number;
}

function subscribeBagStore(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(BAG_SYNC_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(BAG_SYNC_EVENT, callback);
  };
}

function getBagSnapshot(): string {
  try {
    return window.localStorage.getItem(BAG_STORAGE_KEY) ?? '[]';
  } catch {
    return '[]';
  }
}

function getBagServerSnapshot(): string {
  return '[]';
}

function writeBagStore(items: BagItem[]) {
  try {
    const serializable: StoredBagItem[] = items.map((item) => ({
      productId: item.product.id,
      toneId: item.toneId,
      monogram: item.monogram,
      quantity: item.quantity,
    }));
    window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(serializable));
    window.dispatchEvent(new Event(BAG_SYNC_EVENT));
  } catch {
    // Ignore storage write errors
  }
}

export default function GabrianiStorefront() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const rawBagSnapshot = useSyncExternalStore(
    subscribeBagStore,
    getBagSnapshot,
    getBagServerSnapshot
  );

  const bagItems = useMemo<BagItem[]>(() => {
    try {
      const parsed = JSON.parse(rawBagSnapshot) as StoredBagItem[];
      if (!Array.isArray(parsed)) return [];
      const restored: BagItem[] = [];
      for (const entry of parsed) {
        const product = BOUTIQUE_PRODUCTS.find((p) => p.id === entry.productId);
        if (product && entry.quantity > 0) {
          restored.push({
            key: `${product.id}__${entry.toneId}__${entry.monogram || ''}`,
            product,
            toneId: entry.toneId,
            monogram: entry.monogram || '',
            quantity: entry.quantity,
          });
        }
      }
      return restored;
    } catch {
      return [];
    }
  }, [rawBagSnapshot]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3000);
  };

  const handleAddToBag = (payload: AddToBagPayload, openDrawerAfter = false) => {
    const key = `${payload.product.id}__${payload.toneId}__${payload.monogram}`;
    const existing = bagItems.find((i) => i.key === key);
    const next = existing
      ? bagItems.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i))
      : [
          ...bagItems,
          {
            key,
            product: payload.product,
            toneId: payload.toneId,
            monogram: payload.monogram,
            quantity: 1,
          },
        ];
    writeBagStore(next);

    if (openDrawerAfter) {
      setDrawerOpen(true);
    } else {
      showToast(`${payload.product.name} añadido a tu bolsa`);
    }
  };

  const handleUpdateQty = (key: string, delta: number) => {
    const next = bagItems
      .map((item) =>
        item.key === key ? { ...item, quantity: item.quantity + delta } : item
      )
      .filter((item) => item.quantity > 0);
    writeBagStore(next);
  };

  const handleRemoveItem = (key: string) => {
    const next = bagItems.filter((item) => item.key !== key);
    writeBagStore(next);
  };

  const handleClearBag = () => {
    writeBagStore([]);
  };

  const bagItemCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F3EE] text-[#1A1714]">
        <Navbar />

        <main>
          <HeroSection />
          <B2BSolutionsSection />
          <AtelierCotizadorTeaser />
          <BoutiqueSection
            bagItemCount={bagItemCount}
            onOpenBag={() => setDrawerOpen(true)}
            onAddToBag={handleAddToBag}
          />
          <HeritageSection />
        </main>

        <Footer />

        {/* Subtle Non-Intrusive Toast Notification */}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="no-print fixed right-6 bottom-6 z-40 flex items-center gap-3 border border-[#CFA972]/35 bg-[#141210] px-5 py-3.5 text-xs font-medium text-[#F6F3EE] shadow-2xl"
          >
            <Check className="h-4 w-4 shrink-0 text-[#CFA972]" />
            <span>{toastMessage}</span>
            <button
              type="button"
              onClick={() => {
                setToastMessage(null);
                setDrawerOpen(true);
              }}
              className="ml-1 inline-flex items-center gap-1.5 border-l border-[#F6F3EE]/20 pl-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#CFA972] hover:underline"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Ver bolsa
            </button>
          </div>
        )}

        {/* Zero-Friction B2C Bag & Express Checkout Drawer */}
        <BoutiqueDrawer
          open={drawerOpen}
          items={bagItems}
          onClose={() => setDrawerOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearBag={handleClearBag}
        />
      </div>
    </MotionConfig>
  );
}
