import { useState } from 'react';
import { HERO_IMAGE } from '../data/catalog';

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="border-b border-stone-line bg-cream"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch lg:grid-cols-12">
        <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:col-span-6 lg:px-14 lg:py-24">
          <p className="text-xs font-semibold tracking-[0.14em] text-bronze uppercase">
            Daily Skincare Collection
          </p>
          <h1
            id="hero-title"
            className="mt-4 max-w-xl font-serif text-5xl leading-[0.95] font-normal tracking-tight text-ink sm:text-6xl lg:text-7xl"
          >
            Care for every glow.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink-muted sm:text-lg">
            Some days, three steps are enough. Make a little time for skin that
            feels like yours.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#cleanse-and-treat"
              className="inline-flex min-h-11 items-center justify-center bg-espresso px-7 py-3 text-sm font-medium text-parchment transition-colors duration-150 hover:bg-espresso-hover whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
            >
              Shop skincare
            </a>
            <a
              href="#routine"
              className="inline-flex min-h-11 items-center justify-center border border-espresso bg-parchment px-7 py-3 text-sm font-medium text-ink transition-colors duration-150 hover:bg-stone-card whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
            >
              Find your routine
            </a>
          </div>
        </div>

        <div className="relative min-h-[22rem] bg-stone-card lg:col-span-6 lg:min-h-[36rem]">
          {!imgError ? (
            <img
              src={HERO_IMAGE}
              alt="Glow Skin editorial portrait with frosted glass brand emblem"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
            />
          ) : (
            <div className="flex h-full min-h-[22rem] flex-col items-center justify-center bg-gradient-to-br from-stone-card to-cream p-8 text-center">
              <span className="font-serif text-4xl italic text-ink">Glow Skin</span>
              <span className="mt-2 text-sm text-bronze">Care for every glow.</span>
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-cream to-transparent lg:block"
          />
        </div>
      </div>
    </section>
  );
}
