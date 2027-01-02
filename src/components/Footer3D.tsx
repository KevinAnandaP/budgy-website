import { useState } from 'react';
import { PerspectiveCamera, View } from '@react-three/drei';
import { ChevronDown, Download, ExternalLink } from 'lucide-react';
import {
  APK_RELEASE_URL,
  APK_SIZE,
  APP_VERSION,
  CHANGELOG_ENTRIES,
  FAQ_ITEMS,
  LOCAL_STORAGE_SPECS,
  REPO_URL
} from '../data/budgyContent';
import { FooterEmblem3D } from '../three/ShowcaseObjects3D';
import { StudioRig } from '../three/StudioRig';

type InfoTab = 'specs' | 'changelog' | 'faq';

export function Footer3D() {
  const [infoTab, setInfoTab] = useState<InfoTab>('specs');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <footer id="specs" className="relative bg-[#050608] text-white">
      {/* Compact Dark Editorial Index for Specs / Changelog / FAQ */}
      <div className="mx-auto max-w-[1440px] border-b border-white/10 px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#60a5fa]">
              Technical Index · {APP_VERSION}
            </p>
            <h2 className="mt-2 text-2xl font-black uppercase tracking-[-0.04em] text-white sm:text-4xl">
              Offline specs, releases &amp; answers.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Budgy technical information"
            className="inline-flex flex-wrap gap-1.5 rounded-full border border-white/15 bg-[#101218] p-1"
          >
            {([
              ['specs', 'Local Spec'],
              ['changelog', `Changelog (${CHANGELOG_ENTRIES.length})`],
              ['faq', 'FAQ']
            ] as const).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={infoTab === key}
                onClick={() => setInfoTab(key)}
                className={`min-h-[38px] rounded-full px-4 text-xs font-bold uppercase tracking-wide transition-colors ${
                  infoTab === key ? 'bg-[#60a5fa] text-[#050608]' : 'text-white/75 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10">
          {infoTab === 'specs' && (
            <dl className="grid grid-cols-1 gap-x-10 divide-y divide-white/10 sm:grid-cols-2">
              {LOCAL_STORAGE_SPECS.map((row) => (
                <div key={row.label} className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center sm:gap-4">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[#98a0b2]">
                    {row.label}
                  </dt>
                  <dd className="text-sm font-bold text-white sm:text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {infoTab === 'changelog' && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {CHANGELOG_ENTRIES.map((entry, idx) => (
                <article
                  key={entry.version}
                  className="rounded-2xl border border-white/12 bg-[#0d0f14] p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-0.5 text-xs font-extrabold ${
                        idx === 0 ? 'bg-[#2457db] text-white' : 'bg-white/10 text-white'
                      }`}
                    >
                      {entry.version}
                    </span>
                    <span className="text-xs text-[#98a0b2]">{entry.date}</span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-white">{entry.title}</h3>
                  <ul className="mt-2 space-y-1 text-xs leading-relaxed text-[#98a0b2]">
                    {entry.items.map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          )}

          {infoTab === 'faq' && (
            <div className="flex flex-col divide-y divide-white/10 border-y border-white/10">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                const pid = `footer-faq-${idx}`;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={pid}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left"
                    >
                      <span className="text-sm font-bold text-white sm:text-base">{item.q}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-5 w-5 shrink-0 text-[#60a5fa] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p id={pid} className="pb-5 text-sm leading-relaxed text-[#98a0b2]">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Massive Buttermax-style Black Finale: "GET [3D OBJECT] BUDGY" */}
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            <span className="text-[12vw] font-black uppercase leading-[0.86] tracking-[-0.06em] text-[#60a5fa] sm:text-[9.5vw]">
              GET
            </span>

            <div className="h-16 w-16 sm:h-36 sm:w-36" aria-hidden="true">
              <View className="h-full w-full">
                <PerspectiveCamera makeDefault position={[0, 0, 4.2]} fov={40} />
                <StudioRig accentColor="#60a5fa" />
                <FooterEmblem3D />
              </View>
            </div>

            <span className="text-[12vw] font-black uppercase leading-[0.86] tracking-[-0.06em] text-white sm:text-[9.5vw]">
              BUDGY
            </span>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={APK_RELEASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#60a5fa] px-6 text-xs font-extrabold uppercase tracking-wide text-[#050608] transition-colors hover:bg-white"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download APK {APP_VERSION} ({APK_SIZE})</span>
              </a>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-white/25 px-5 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-[#050608]"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <p className="text-xs text-[#98a0b2]">
              Android 8.0+ (arm64-v8a) · Signed release · 0 servers
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
