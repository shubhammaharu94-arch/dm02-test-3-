import { ArrowRight, Moon, Plus, Sun } from 'lucide-react';
import { useState } from 'react';
import { Product, PRODUCTS } from '../data/catalog';

interface RoutineStoryProps {
  onSelectProduct: (product: Product) => void;
  onAddRoutineSet: (products: Product[], label: string) => void;
}

export function RoutineStory({
  onSelectProduct,
  onAddRoutineSet,
}: RoutineStoryProps) {
  const [activeTab, setActiveTab] = useState<'morning' | 'evening'>('morning');
  const [imgError, setImgError] = useState(false);

  const bySlug = (slug: string) =>
    PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];

  const morningSteps = [
    { step: '01. Cleanse', product: bySlug('cleansing-oil') },
    { step: '02. Moisturise', product: bySlug('moisturiser') },
    { step: '03. Protect', product: bySlug('sunscreen') },
  ];

  const eveningSteps = [
    { step: '01. Cleanse', product: bySlug('cleansing-gel') },
    { step: '02. Moisturise', product: bySlug('moisturiser') },
  ];

  const serum = bySlug('serum');
  const activeSteps = activeTab === 'morning' ? morningSteps : eveningSteps;
  const setTotal = activeSteps.reduce((sum, s) => sum + s.product.price, 0);

  return (
    <section
      id="routine"
      aria-labelledby="routine-heading"
      className="border-b border-stone-line bg-parchment py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-bronze uppercase">
              Glow Skin
            </p>
            <h2
              id="routine-heading"
              className="mt-2 font-serif text-4xl leading-[0.98] font-normal tracking-tight text-ink sm:text-5xl"
            >
              Routine and Our Story
            </h2>

            <div id="story" className="mt-6 scroll-mt-24">
              <h3 className="font-serif text-2xl font-normal text-ink-muted sm:text-3xl">
                Skin changes. Care can stay simple.
              </h3>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
                Glow Skin is built around a simple belief: everyone deserves care
                that fits the skin they’re in. We want to make skincare easier
                to understand at every age, with clear routines and space for
                real life.
              </p>
            </div>
          </div>

          {/* Interactive Routine Card */}
          <div className="mt-10 border border-stone-line bg-cream p-6 sm:p-8">
            <div className="flex flex-col gap-4 border-b border-stone-line pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-xs font-semibold tracking-[0.12em] text-bronze uppercase">
                  A Routine That Fits Your Day
                </h3>
                <p className="mt-1 text-sm text-ink-muted">
                  Select a step to inspect formula notes or add the full set.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Daily routine time"
                className="inline-flex border border-stone-line bg-parchment p-1 self-start"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'morning'}
                  onClick={() => setActiveTab('morning')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold tracking-wide uppercase transition-colors whitespace-nowrap shrink-0 ${
                    activeTab === 'morning'
                      ? 'bg-espresso text-parchment'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Morning</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'evening'}
                  onClick={() => setActiveTab('evening')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold tracking-wide uppercase transition-colors whitespace-nowrap shrink-0 ${
                    activeTab === 'evening'
                      ? 'bg-espresso text-parchment'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Evening</span>
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {activeSteps.map(({ step, product }, idx) => (
                <div key={product.slug} className="flex items-stretch gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="flex flex-1 flex-col justify-between border border-stone-line bg-parchment p-4 text-left transition-colors hover:border-espresso focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
                  >
                    <div>
                      <span className="text-xs font-semibold tracking-wider text-bronze uppercase">
                        {step}
                      </span>
                      <p className="mt-1.5 font-serif text-xl font-medium text-ink">
                        {product.name}
                      </p>
                    </div>
                    <p className="mt-4 text-sm font-medium text-bronze tabular-nums">
                      £{product.price}
                    </p>
                  </button>
                  {idx < activeSteps.length - 1 && (
                    <ArrowRight
                      className="hidden h-4 w-4 self-center text-bronze sm:block shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}

              {activeTab === 'evening' && (
                <button
                  type="button"
                  onClick={() => onSelectProduct(serum)}
                  className="flex flex-col justify-between border border-dashed border-bronze/60 bg-parchment/70 p-4 text-left transition-colors hover:border-espresso focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
                >
                  <div>
                    <span className="text-xs font-semibold tracking-wider text-bronze uppercase">
                      Optional Add-On
                    </span>
                    <p className="mt-1.5 font-serif text-xl font-medium text-ink">
                      {serum.name}
                    </p>
                    <p className="mt-1 text-xs text-ink-muted">
                      Apply before moisturiser
                    </p>
                  </div>
                  <p className="mt-4 text-sm font-medium text-bronze tabular-nums">
                    £{serum.price}
                  </p>
                </button>
              )}
            </div>

            <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-stone-line pt-5 sm:flex-row sm:items-center">
              <p className="text-sm text-ink-muted">
                Tip: Add one new product at a time.
              </p>
              <button
                type="button"
                onClick={() =>
                  onAddRoutineSet(
                    activeSteps.map((s) => s.product),
                    activeTab === 'morning'
                      ? 'Morning Routine'
                      : 'Evening Routine'
                  )
                }
                className="inline-flex min-h-10 items-center gap-2 bg-espresso px-5 py-2.5 text-xs font-semibold tracking-wide text-parchment uppercase transition-colors hover:bg-espresso-hover whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  Add {activeTab === 'morning' ? 'Morning' : 'Evening'} Set (£
                  <span className="tabular-nums">{setTotal}</span>)
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 lg:col-span-5">
          <div className="relative aspect-[600/424] w-full overflow-hidden border border-stone-line bg-stone-card">
            {!imgError ? (
              <img
                src="/assets/aistudio/03-moisturiser_677f835a.png"
                alt="Glow Skin Moisturiser frosted jar and packaging on warm stone"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center p-8">
                <span className="font-serif text-3xl text-ink">Moisturiser</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="relative aspect-[600/424] overflow-hidden border border-stone-line bg-stone-card">
              <img
                src="/assets/aistudio/11-cleansing-oil_d15696c7.png"
                alt="Glow Skin Cleansing Oil bottle"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="relative aspect-[600/424] overflow-hidden border border-stone-line bg-stone-card">
              <img
                src="/assets/aistudio/04-sunscreen_bf8e29cb.png"
                alt="Glow Skin Sunscreen tube and box"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
