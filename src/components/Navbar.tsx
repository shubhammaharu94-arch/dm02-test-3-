import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
  onFocusSearch: () => void;
}

const NAV_LINKS = [
  { label: 'Shop', href: '#cleanse-and-treat' },
  { label: 'Routine', href: '#routine' },
  { label: 'Our Story', href: '#story' },
  { label: 'Journal', href: '#journal' },
];

export function Navbar({ bagCount, onOpenBag, onFocusSearch }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-stone-line bg-parchment/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-8 lg:px-12">
        <a
          href="#home"
          className="font-serif text-2xl font-medium tracking-tight text-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espresso sm:text-3xl"
        >
          Glow Skin
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-muted transition-colors duration-150 hover:text-ink hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espresso"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onFocusSearch}
            aria-label="Search products or ingredients"
            className="inline-flex h-10 items-center gap-2 border border-stone-line bg-cream/70 px-3 text-sm text-ink-muted transition-colors duration-150 hover:border-bronze hover:text-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden lg:inline">Search</span>
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex h-10 items-center gap-2 bg-espresso px-4 text-sm font-medium text-parchment transition-colors duration-150 hover:bg-espresso-hover whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Bag</span>
            <span className="tabular-nums">({bagCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center border border-stone-line text-ink md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-stone-line bg-parchment px-4 py-3 md:hidden"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium text-ink hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
