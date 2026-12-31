import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CHANGELOG_ENTRIES, FAQ_ITEMS } from '../data/budgyContent';

export function ChangelogFaq() {
  const [showAllReleases, setShowAllReleases] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const visibleReleases = showAllReleases ? CHANGELOG_ENTRIES : CHANGELOG_ENTRIES.slice(0, 3);

  return (
    <>
      {/* Changelog */}
      <section
        id="changelog"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-20 text-[var(--text-primary)] sm:py-28"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              Changelog
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.04em] sm:text-5xl">
              Release history
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              Every milestone from v1.0.0 to v1.4.0 is also accessible offline inside the app Settings screen.
            </p>
            <button
              type="button"
              onClick={() => setShowAllReleases((v) => !v)}
              className="mt-6 inline-flex min-h-[44px] items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)]"
            >
              {showAllReleases
                ? 'Show latest 3 releases'
                : `Show all ${CHANGELOG_ENTRIES.length} releases`}
            </button>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-8">
            {visibleReleases.map((entry, i) => (
              <article
                key={entry.version}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`rounded-md px-2.5 py-1 text-xs font-bold ${
                      i === 0
                        ? 'bg-[#2457db] text-white'
                        : 'bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                    }`}
                  >
                    {entry.version}
                  </span>
                  <span className="text-xs font-medium text-[var(--text-secondary)]">{entry.date}</span>
                </div>
                <h3 className="mt-3 text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                  {entry.title}
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {entry.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span aria-hidden="true" className="text-[var(--text-primary)]">
                        ·
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-20 text-[var(--text-primary)] sm:py-28"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              FAQ
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.04em] sm:text-5xl">
              Common questions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              Practical answers about installation, compatibility, and offline backups.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              const panelId = `faq-panel-${idx}`;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border bg-[var(--bg-canvas)] transition-colors ${
                    isOpen ? 'border-[#2457db]' : 'border-[var(--border-subtle)]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-base font-semibold text-[var(--text-primary)]">
                      {item.q}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-[var(--text-secondary)] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div id={panelId} className="px-5 pb-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
