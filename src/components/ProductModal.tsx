import { Check, Minus, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Product } from '../data/catalog';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, quantity: number) => void;
  onViewBag: () => void;
}

export function ProductModal({
  product,
  onClose,
  onAddToBag,
  onViewBag,
}: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setAddedFeedback(false);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToBag(product, quantity);
    setAddedFeedback(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="fixed inset-0 bg-ink/55 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto border border-stone-line bg-parchment shadow-2xl md:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3 right-3 z-20 inline-flex h-10 w-10 items-center justify-center border border-stone-line bg-parchment text-ink transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center bg-stone-card md:col-span-6">
          <img
            src={product.image}
            alt={`${product.name} packaging`}
            referrerPolicy="no-referrer"
            className="aspect-[600/424] h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-bronze uppercase">
              {product.category}
            </p>
            <h2
              id="pdp-modal-title"
              className="mt-2 font-serif text-4xl font-normal text-ink"
            >
              {product.name}
            </h2>
            <p className="mt-2 text-lg font-medium text-bronze tabular-nums">
              £{product.price}{' '}
              <span className="text-xs font-normal text-ink-muted">
                · Sample price
              </span>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              {product.description}
            </p>

            <div className="mt-6 space-y-4 border-t border-stone-line pt-5 text-sm">
              <div>
                <h3 className="text-xs font-semibold tracking-wider text-bronze uppercase">
                  How to use
                </h3>
                <p className="mt-1 text-ink">{product.howToUse}</p>
              </div>
              <div>
                <h3 className="text-xs font-semibold tracking-wider text-bronze uppercase">
                  Formula notes
                </h3>
                <p className="mt-1 text-ink-muted">{product.formulaConcept}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-stone-line pt-6">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex h-11 items-center border border-stone-line bg-cream">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-full w-10 items-center justify-center text-ink hover:bg-stone-card"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-full w-10 items-center justify-center text-ink hover:bg-stone-card"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 bg-espresso px-6 text-sm font-medium tracking-wide text-parchment uppercase transition-colors hover:bg-espresso-hover whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Added to bag</span>
                  </>
                ) : (
                  <span>
                    Add to bag · £
                    <span className="tabular-nums">
                      {product.price * quantity}
                    </span>
                  </span>
                )}
              </button>
            </div>

            {addedFeedback && (
              <div className="mt-3 flex items-center justify-between gap-3 bg-cream px-4 py-2.5 text-xs text-ink">
                <span role="status">
                  {product.name} ({quantity}) added to your preview bag.
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onViewBag();
                  }}
                  className="font-semibold text-espresso underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  View bag
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
