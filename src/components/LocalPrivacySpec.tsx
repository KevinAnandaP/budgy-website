import { LOCAL_STORAGE_SPECS, APP_VERSION } from '../data/budgyContent';

export function LocalPrivacySpec() {
  return (
    <section
      id="privacy"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-20 text-[var(--text-primary)] sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8">
        <div className="lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
            Local Storage Spec · {APP_VERSION}
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.04em] sm:text-5xl">
            Stored on your phone, not a cloud server.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            Budgy does not require an account, login, or background sync. Your ledger lives inside Room SQLite on your Android device, and exports stay under your direct control.
          </p>
        </div>

        <div className="lg:col-span-7">
          <dl className="divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-6 py-2">
            {LOCAL_STORAGE_SPECS.map((row) => (
              <div
                key={row.label}
                className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center sm:gap-4"
              >
                <dt className="text-sm font-medium text-[var(--text-secondary)]">{row.label}</dt>
                <dd className="text-sm font-semibold text-[var(--text-primary)] sm:text-right">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
