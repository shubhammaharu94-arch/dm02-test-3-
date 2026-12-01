/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useRef, useState } from 'react';
import { BagDrawer, BagItem } from './components/BagDrawer';
import { HelpFooter } from './components/HelpFooter';
import { Hero } from './components/Hero';
import { InfoModal, InfoModalState } from './components/InfoModal';
import { JournalReviews } from './components/JournalReviews';
import { Navbar } from './components/Navbar';
import { ProductCollection } from './components/ProductCollection';
import { ProductModal } from './components/ProductModal';
import { RoutineStory } from './components/RoutineStory';
import { SerumSpotlight } from './components/SerumSpotlight';
import { Product, ProductCategory } from './data/catalog';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<
    'All Skincare' | ProductCategory
  >('All Skincare');
  const [searchQuery, setSearchQuery] = useState('');
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [infoModal, setInfoModal] = useState<InfoModalState>(null);
  const [recentlyAddedSlug, setRecentlyAddedSlug] = useState<string | null>(
    null
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 2600);
  }, []);

  const addToBag = useCallback(
    (product: Product, quantity = 1, openDrawer = false) => {
      setBagItems((prev) => {
        const existing = prev.find((i) => i.product.slug === product.slug);
        if (existing) {
          return prev.map((i) =>
            i.product.slug === product.slug
              ? { ...i, quantity: i.quantity + quantity }
              : i
          );
        }
        return [...prev, { product, quantity }];
      });
      setRecentlyAddedSlug(product.slug);
      window.setTimeout(() => {
        setRecentlyAddedSlug((current) =>
          current === product.slug ? null : current
        );
      }, 1500);
      if (openDrawer) {
        setIsBagOpen(true);
      } else {
        showToast(`${product.name} added to bag`);
      }
    },
    [showToast]
  );

  const addRoutineSet = useCallback(
    (products: Product[], label: string) => {
      setBagItems((prev) => {
        const next = [...prev];
        for (const product of products) {
          const idx = next.findIndex((i) => i.product.slug === product.slug);
          if (idx >= 0) {
            next[idx] = {
              ...next[idx],
              quantity: next[idx].quantity + 1,
            };
          } else {
            next.push({ product, quantity: 1 });
          }
        }
        return next;
      });
      setIsBagOpen(true);
      showToast(`${label} added to bag`);
    },
    [showToast]
  );

  const updateBagQuantity = useCallback((slug: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.product.slug === slug
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeBagItem = useCallback((slug: string) => {
    setBagItems((prev) => prev.filter((item) => item.product.slug !== slug));
  }, []);

  const handleFocusSearch = useCallback(() => {
    const shopEl = document.getElementById('cleanse-and-treat');
    if (shopEl) {
      shopEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 250);
  }, []);

  return (
    <div className="min-h-screen bg-parchment text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:border focus:border-espresso focus:bg-parchment focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
      >
        Skip to content
      </a>

      <Navbar
        bagCount={bagCount}
        onOpenBag={() => setIsBagOpen(true)}
        onFocusSearch={handleFocusSearch}
      />

      <main id="main">
        <Hero />

        <ProductCollection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchInputRef={searchInputRef}
          onSelectProduct={setActiveProduct}
          onQuickAdd={(product) => addToBag(product, 1, false)}
          recentlyAddedSlug={recentlyAddedSlug}
        />

        <SerumSpotlight
          onAddSerum={(product) => addToBag(product, 1, true)}
          onInspectSerum={setActiveProduct}
        />

        <RoutineStory
          onSelectProduct={setActiveProduct}
          onAddRoutineSet={addRoutineSet}
        />

        <JournalReviews
          onSelectArticle={(article) =>
            setInfoModal({ type: 'article', data: article })
          }
        />
      </main>

      <HelpFooter
        onSelectPolicy={(policy) =>
          setInfoModal({ type: 'policy', data: policy })
        }
        onSelectSocial={(social) =>
          setInfoModal({ type: 'social', data: social })
        }
      />

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToBag={(product, qty) => addToBag(product, qty, false)}
        onViewBag={() => setIsBagOpen(true)}
      />

      <BagDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={bagItems}
        onUpdateQuantity={updateBagQuantity}
        onRemoveItem={removeBagItem}
        onClearBag={() => setBagItems([])}
      />

      <InfoModal content={infoModal} onClose={() => setInfoModal(null)} />

      {toastMessage && !isBagOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 z-40 flex items-center gap-4 border border-stone-line bg-espresso px-5 py-3 text-sm text-parchment shadow-lg sm:right-6 sm:bottom-6"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setIsBagOpen(true)}
            className="text-xs font-semibold tracking-wide underline underline-offset-4 uppercase"
          >
            View bag
          </button>
        </div>
      )}
    </div>
  );
}
