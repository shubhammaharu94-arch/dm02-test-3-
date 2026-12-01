import { ArrowUpRight } from 'lucide-react';
import {
  POLICIES,
  PolicyItem,
  SOCIAL_CHANNELS,
  SocialItem,
} from '../data/catalog';

interface HelpFooterProps {
  onSelectPolicy: (policy: PolicyItem) => void;
  onSelectSocial: (social: SocialItem) => void;
}

export function HelpFooter({
  onSelectPolicy,
  onSelectSocial,
}: HelpFooterProps) {
  return (
    <footer id="help" aria-labelledby="help-heading" className="bg-parchment">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-bronze uppercase">
              Help
            </p>
            <h2
              id="help-heading"
              className="mt-2 font-serif text-4xl leading-[0.98] font-normal tracking-tight text-ink sm:text-5xl"
            >
              Help, policies and social
            </h2>
            <p className="mt-4 max-w-sm text-base text-ink-muted">
              We’re here to help. Clear updates coming soon.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:col-span-8">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.14em] text-bronze uppercase">
                Contact &amp; Social
              </h3>
              <ul className="mt-4 divide-y divide-stone-line border-y border-stone-line">
                {SOCIAL_CHANNELS.map((item) => (
                  <li key={item.name}>
                    <button
                      type="button"
                      onClick={() => onSelectSocial(item)}
                      className="flex w-full items-center justify-between py-4 text-left transition-colors hover:text-bronze focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
                    >
                      <span className="font-serif text-2xl text-ink">
                        {item.name}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                        <span>{item.status}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.14em] text-bronze uppercase">
                Draft Policies
              </h3>
              <dl className="mt-4 divide-y divide-stone-line border-y border-stone-line">
                {POLICIES.map((policy) => (
                  <div key={policy.id} className="py-3.5">
                    <dt>
                      <button
                        type="button"
                        onClick={() => onSelectPolicy(policy)}
                        className="font-serif text-xl font-medium text-ink underline decoration-stone-line underline-offset-4 transition-colors hover:decoration-espresso focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
                      >
                        {policy.title}
                      </button>
                    </dt>
                    <dd className="mt-1 text-sm text-ink-muted">
                      {policy.summary}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-stone-line pt-8 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p className="font-serif text-lg text-ink">Glow Skin</p>
          <p>
            Product prices, formulas, and policies are draft preview content.
            This preview bag does not accept orders or payments.
          </p>
        </div>
      </div>
    </footer>
  );
}
