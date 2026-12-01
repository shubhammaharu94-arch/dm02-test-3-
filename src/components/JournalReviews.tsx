import {
  JOURNAL_ARTICLES,
  JournalArticle,
} from '../data/catalog';

interface JournalReviewsProps {
  onSelectArticle: (article: JournalArticle) => void;
}

export function JournalReviews({ onSelectArticle }: JournalReviewsProps) {
  return (
    <section
      id="journal"
      aria-labelledby="journal-heading"
      className="border-b border-stone-line bg-cream py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-8">
          <p className="text-xs font-semibold tracking-[0.14em] text-bronze uppercase">
            Journal
          </p>
          <h2
            id="journal-heading"
            className="mt-2 font-serif text-4xl leading-[0.98] font-normal tracking-tight text-ink sm:text-5xl"
          >
            Journal and customer reviews
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {JOURNAL_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="flex flex-col border border-stone-line bg-parchment transition-transform duration-150 hover:-translate-y-0.5 hover:border-bronze"
              >
                <div className="aspect-[600/424] w-full overflow-hidden bg-stone-card">
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-xs text-bronze">{article.readTime}</span>
                  <h3 className="mt-1.5 font-serif text-2xl leading-snug font-medium text-ink">
                    <button
                      type="button"
                      onClick={() => onSelectArticle(article)}
                      className="text-left underline decoration-stone-line underline-offset-4 transition-colors hover:decoration-espresso focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
                    >
                      {article.title}
                    </button>
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {article.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside
          aria-labelledby="reviews-heading"
          className="relative flex flex-col justify-between overflow-hidden border border-stone-line bg-stone-card p-8 lg:col-span-4 lg:p-10"
        >
          <div className="relative z-10">
            <p className="text-xs font-semibold tracking-[0.14em] text-bronze uppercase">
              Community
            </p>
            <h3
              id="reviews-heading"
              className="mt-3 font-serif text-4xl leading-[0.98] font-normal text-ink sm:text-5xl"
            >
              Real routines, real voices.
            </h3>
            <p className="mt-5 text-base leading-relaxed text-ink-muted">
              Customer reviews coming soon. Verified customer stories will
              appear here as products launch.
            </p>
          </div>

          <div className="mt-8 aspect-[600/424] w-full overflow-hidden border border-stone-line bg-cream">
            <img
              src="/assets/aistudio/12-cleansing-gel_7f217e28.png"
              alt="Glow Skin Cleansing Gel frosted bottle and box"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </aside>
      </div>
    </section>
  );
}
