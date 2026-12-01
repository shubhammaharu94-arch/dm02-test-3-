import { useState } from 'react';
import { Product, PRODUCTS } from '../data/catalog';

interface SerumSpotlightProps {
  onAddSerum: (product: Product) => void;
  onInspectSerum: (product: Product) => void;
}

export function SerumSpotlight({
  onAddSerum,
  onInspectSerum,
}: SerumSpotlightProps) {
  const [imgError, setImgError] = useState(false);
  const serum = PRODUCTS.find((p) => p.slug === 'serum') ?? PRODUCTS[3];

  return (
    <section
      id="serum"
      aria-labelledby="serum-heading"
      className="border-b border-stone-line bg-cream py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.14em] text-bronze uppercase">
            Serum Spotlight
          </p>
          <h2
            id="serum-heading"
            className="mt-3 font-serif text-4xl leading-[0.98] font-normal tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            Lightweight daily layer.
          </h2>
          <p className="mt-4 max-w-lg text-base text-ink-muted sm:text-lg">
            A lightweight step between cleansing and moisturising.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-stone-line pt-8 sm:grid-cols-12">
            <div className="space-y-5 sm:col-span-7 sm:border-r sm:border-stone-line sm:pr-6">
              <div>
                <h3 className="text-xs font-semibold tracking-wider text-bronze uppercase">
                  How to Use
                </h3>
                <p className="mt-1.5 text-sm text-ink">
                  Apply before moisturiser.
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-wider text-bronze uppercase">
                  Formula Concept
                </h3>
                <p className="mt-1.5 text-sm text-ink">
                  Glycerin and hyaluronic acid.
                </p>
                <p className="mt-1 text-xs text-bronze">
                  Full INCI pending approval.
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-wider text-bronze uppercase">
                  Ingredient Guide
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink">
                  Glycerin and hyaluronic acid are humectant examples. Squalane
                  is an emollient example.
                </p>
                <p className="mt-1 text-xs text-bronze">Formulas pending.</p>
              </div>
            </div>

            <div className="flex flex-col justify-between sm:col-span-5">
              <div>
                <p className="text-xs font-medium tracking-wider text-bronze uppercase">
                  Sample Price
                </p>
                <p className="mt-1 font-serif text-5xl font-normal text-ink tabular-nums">
                  £{serum.price}
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  Draft preview pricing
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => onAddSerum(serum)}
                  className="inline-flex min-h-11 w-full items-center justify-center bg-espresso px-6 py-3 text-sm font-medium tracking-wide text-parchment uppercase transition-colors duration-150 hover:bg-espresso-hover whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
                >
                  Add to Bag
                </button>
                <button
                  type="button"
                  onClick={() => onInspectSerum(serum)}
                  className="inline-flex min-h-10 w-full items-center justify-center border border-stone-line bg-parchment px-4 py-2 text-xs font-semibold tracking-wide text-ink uppercase transition-colors duration-150 hover:border-espresso whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
                >
                  View Full Details
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center lg:col-span-6">
          <div className="relative aspect-[600/424] w-full overflow-hidden border border-stone-line bg-stone-card">
            {!imgError ? (
              <img
                src={serum.image}
                alt="Glow Skin Serum in a frosted dropper bottle on travertine stone"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                <span className="font-serif text-3xl text-ink">
                  Glow Skin Serum
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
