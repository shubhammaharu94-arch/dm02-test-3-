import { Plus, Search, X } from 'lucide-react';
import { RefObject, useMemo, useState } from 'react';
import {
  CATEGORIES,
  COLLECTION_SECTIONS,
  Product,
  ProductCategory,
  PRODUCTS,
} from '../data/catalog';

interface ProductCollectionProps {
  selectedCategory: 'All Skincare' | ProductCategory;
  onSelectCategory: (cat: 'All Skincare' | ProductCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  searchInputRef: RefObject<HTMLInputElement | null>;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  recentlyAddedSlug: string | null;
}

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  isRecentlyAdded: boolean;
}

function ProductCard({
  product,
  onSelectProduct,
  onQuickAdd,
  isRecentlyAdded,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group flex flex-col border border-stone-line bg-cream transition-transform duration-150 hover:-translate-y-0.5 hover:border-bronze">
      <button
        type="button"
        onClick={() => onSelectProduct(product)}
        aria-label={`View ${product.name}`}
        className="flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
      >
        <div className="relative aspect-[600/424] w-full overflow-hidden bg-stone-card">
          {!imgError ? (
            <img
              src={product.image}
              alt={`${product.name} bottle and packaging`}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-stone-card to-cream p-6 text-center">
              <span className="font-serif text-2xl text-ink">{product.name}</span>
              <span className="mt-1 text-xs text-bronze">{product.category}</span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <span className="text-xs font-medium tracking-wider text-bronze uppercase">
            {product.category}
          </span>
          <h3 className="mt-1.5 font-serif text-2xl leading-tight font-medium text-ink group-hover:underline group-hover:underline-offset-4">
            {product.name}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-muted">
            {product.description}
          </p>
        </div>
      </button>

      <div className="flex items-center justify-between gap-3 border-t border-stone-line/80 px-5 py-3.5">
        <span className="text-base font-medium text-ink tabular-nums">
          £{product.price}
        </span>
        <button
          type="button"
          onClick={() => onQuickAdd(product)}
          className="inline-flex min-h-9 items-center gap-1.5 border border-espresso bg-parchment px-3.5 py-1.5 text-xs font-semibold tracking-wide text-espresso uppercase transition-colors duration-150 hover:bg-espresso hover:text-parchment whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isRecentlyAdded ? 'Added' : 'Add to bag'}</span>
        </button>
      </div>
    </article>
  );
}

export function ProductCollection({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  searchInputRef,
  onSelectProduct,
  onQuickAdd,
  recentlyAddedSlug,
}: ProductCollectionProps) {
  const isFiltered =
    selectedCategory !== 'All Skincare' || searchQuery.trim().length > 0;

  const filteredProducts = useMemo(() => {
    const term = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All Skincare' ||
        product.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!term) return true;
      const haystack = [
        product.name,
        product.description,
        product.category,
        product.formulaConcept,
        product.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(term);
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section
      id="cleanse-and-treat"
      aria-label="Skincare collection"
      className="border-b border-stone-line bg-parchment py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Interactive Filter & Search Bar */}
        <div className="flex flex-col gap-6 border-b border-stone-line pb-8 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Product categories"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(category)}
                  className={`min-h-10 px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso ${
                    active
                      ? 'bg-espresso text-parchment'
                      : 'border border-stone-line bg-cream text-ink-muted hover:border-bronze hover:text-ink'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-bronze"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search products or ingredients"
              aria-label="Search products or ingredients"
              className="h-10 w-full border border-stone-line bg-cream pr-9 pl-10 text-sm text-ink placeholder:text-bronze/80 focus:border-espresso focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 p-1 text-bronze hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Either grouped curated sections (default view) or unified filtered grid */}
        {isFiltered ? (
          <div className="pt-12">
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-bronze uppercase">
                  Filtered Collection
                </p>
                <h2 className="mt-1 font-serif text-4xl font-normal text-ink sm:text-5xl">
                  {selectedCategory === 'All Skincare'
                    ? 'Search Results'
                    : selectedCategory}
                </h2>
              </div>
              <p className="text-sm text-ink-muted tabular-nums">
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'product' : 'products'}
              </p>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="border border-stone-line bg-cream px-6 py-14 text-center">
                <p className="font-serif text-2xl text-ink">
                  No matching skincare products found.
                </p>
                <p className="mt-2 text-sm text-ink-muted">
                  Try searching for another product name or ingredient such as
                  glycerin, hyaluronic acid, or squalane.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory('All Skincare');
                    onSearchChange('');
                  }}
                  className="mt-6 inline-flex min-h-10 items-center bg-espresso px-5 py-2 text-sm font-medium text-parchment hover:bg-espresso-hover"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelectProduct={onSelectProduct}
                    onQuickAdd={onQuickAdd}
                    isRecentlyAdded={recentlyAddedSlug === product.slug}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-20 pt-12">
            {COLLECTION_SECTIONS.map((section) => {
              const items = PRODUCTS.filter(
                (p) => p.collectionGroup === section.id
              );
              return (
                <div key={section.id} id={section.id} className="scroll-mt-24">
                  <div className="mb-8 flex flex-col justify-between gap-3 border-b border-stone-line/70 pb-5 sm:flex-row sm:items-end">
                    <div>
                      <p className="text-xs font-semibold tracking-[0.14em] text-bronze uppercase">
                        {section.kicker}
                      </p>
                      <h2 className="mt-1 font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl">
                        {section.title}
                      </h2>
                    </div>
                    <p className="max-w-md text-sm text-ink-muted sm:text-right sm:text-base">
                      {section.intro}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onSelectProduct={onSelectProduct}
                        onQuickAdd={onQuickAdd}
                        isRecentlyAdded={recentlyAddedSlug === product.slug}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
