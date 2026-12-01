import { X } from 'lucide-react';
import { useEffect } from 'react';
import { JournalArticle, PolicyItem, SocialItem } from '../data/catalog';

export type InfoModalState =
  | { type: 'article'; data: JournalArticle }
  | { type: 'policy'; data: PolicyItem }
  | { type: 'social'; data: SocialItem }
  | null;

interface InfoModalProps {
  content: InfoModalState;
  onClose: () => void;
}

export function InfoModal({ content, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!content) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [content, onClose]);

  if (!content) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="fixed inset-0 bg-ink/55 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 max-h-[85vh] w-full max-w-xl overflow-y-auto border border-stone-line bg-parchment p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center border border-stone-line bg-cream text-ink hover:bg-stone-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
        >
          <X className="h-4 w-4" />
        </button>

        {content.type === 'article' && (
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-bronze uppercase">
              Journal · {content.data.readTime}
            </p>
            <h2
              id="info-modal-title"
              className="mt-2 pr-10 font-serif text-3xl font-normal text-ink sm:text-4xl"
            >
              {content.data.title}
            </h2>
            <div className="mt-5 aspect-[600/424] w-full overflow-hidden border border-stone-line bg-stone-card">
              <img
                src={content.data.image}
                alt={content.data.imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted">
              {content.data.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        )}

        {content.type === 'policy' && (
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-bronze uppercase">
              Draft Policy
            </p>
            <h2
              id="info-modal-title"
              className="mt-2 pr-10 font-serif text-3xl font-normal text-ink sm:text-4xl"
            >
              {content.data.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              {content.data.details}
            </p>
          </div>
        )}

        {content.type === 'social' && (
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-bronze uppercase">
              Social Channel
            </p>
            <h2
              id="info-modal-title"
              className="mt-2 pr-10 font-serif text-3xl font-normal text-ink sm:text-4xl"
            >
              {content.data.name}
            </h2>
            <p className="mt-3 text-sm font-medium text-bronze">
              {content.data.handle}
            </p>
            <p className="mt-3 text-base text-ink-muted">
              {content.data.status}. Official Glow Skin channels will open when
              the collection launches.
            </p>
          </div>
        )}

        <div className="mt-8 flex justify-end border-t border-stone-line pt-5">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-10 items-center bg-espresso px-6 py-2 text-xs font-semibold tracking-wide text-parchment uppercase hover:bg-espresso-hover"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
