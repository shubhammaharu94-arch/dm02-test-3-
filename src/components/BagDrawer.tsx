import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect } from 'react';
import { Product } from '../data/catalog';

export interface BagItem {
  product: Product;
  quantity: number;
}

interface BagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: BagItem[];
  onUpdateQuantity: (slug: string, delta: number) => void;
  onRemoveItem: (slug: string) => void;
  onClearBag: () => void;
}

export function BagDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}: BagDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="bag-drawer-title"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        className="fixed inset-0 bg-ink/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-stone-line bg-parchment shadow-2xl">
        <div className="flex items-center justify-between border-b border-stone-line px-6 py-5">
          <div className="flex items-baseline gap-2.5">
            <h2
              id="bag-drawer-title"
              className="font-serif text-3xl font-normal text-ink"
            >
              Your bag
            </h2>
            <span className="text-sm text-bronze tabular-nums">
              ({totalCount})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="inline-flex h-10 w-10 items-center justify-center border border-stone-line bg-cream text-ink hover:bg-stone-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <ShoppingBag
                className="h-8 w-8 text-bronze/70"
                aria-hidden="true"
              />
              <p className="mt-4 font-serif text-2xl text-ink">
                Your bag is empty.
              </p>
              <p className="mt-2 max-w-xs text-sm text-ink-muted">
                Explore the collection or choose a morning or evening routine to
                preview your Glow Skin bag.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 inline-flex min-h-10 items-center bg-espresso px-6 py-2.5 text-xs font-semibold tracking-wide text-parchment uppercase hover:bg-espresso-hover"
              >
                Continue browsing
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-stone-line">
              {items.map(({ product, quantity }) => (
                <li key={product.slug} className="flex gap-4 py-5 first:pt-0">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="h-20 w-28 shrink-0 border border-stone-line bg-stone-card object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs text-bronze uppercase">
                          {product.category}
                        </p>
                        <h3 className="font-serif text-xl font-medium text-ink">
                          {product.name}
                        </h3>
                      </div>
                      <p className="text-sm font-medium text-ink tabular-nums">
                        £{product.price * quantity}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex h-8 items-center border border-stone-line bg-cream">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.slug, -1)}
                          aria-label={`Remove one ${product.name}`}
                          className="flex h-full w-8 items-center justify-center text-ink hover:bg-stone-card"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-medium tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.slug, 1)}
                          aria-label={`Add one more ${product.name}`}
                          className="flex h-full w-8 items-center justify-center text-ink hover:bg-stone-card"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.slug)}
                        aria-label={`Remove ${product.name} from bag`}
                        className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-ink"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-stone-line bg-cream px-6 py-5">
          {items.length > 0 && (
            <div className="mb-4 flex items-baseline justify-between">
              <span className="text-sm font-medium text-ink-muted">
                Sample total
              </span>
              <span className="font-serif text-3xl text-ink tabular-nums">
                £{subtotal}
              </span>
            </div>
          )}

          <p className="border border-stone-line bg-parchment px-3.5 py-2.5 text-xs leading-relaxed text-ink-muted">
            This preview does not accept orders or payments. Product prices,
            formulas, and policies are draft content.
          </p>

          {items.length > 0 && (
            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={onClearBag}
                className="inline-flex min-h-10 items-center justify-center border border-stone-line bg-parchment px-4 py-2 text-xs font-semibold tracking-wide text-ink uppercase hover:border-espresso"
              >
                Clear bag
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-10 flex-1 items-center justify-center bg-espresso px-5 py-2 text-xs font-semibold tracking-wide text-parchment uppercase hover:bg-espresso-hover"
              >
                Keep exploring
              </button>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
