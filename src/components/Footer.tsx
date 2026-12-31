import { Download, ExternalLink } from 'lucide-react';
import { BudgyLogo } from './BudgyLogo';
import { APK_RELEASE_URL, APK_SIZE, APP_VERSION, REPO_URL } from '../data/budgyContent';

export function Footer() {
  return (
    <footer className="bg-[#0a0b0e] text-white border-t border-[#252933]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        {/* Bold Buttermax-inspired display footer band */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-[#252933] pb-14 lg:flex-row lg:items-end">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="text-5xl font-extrabold uppercase leading-none tracking-[-0.05em] text-white sm:text-7xl lg:text-[6.25rem]">
              GET
            </span>
            <BudgyLogo size={72} className="h-14 w-14 sm:h-20 sm:w-20" />
            <span className="text-5xl font-extrabold uppercase leading-none tracking-[-0.05em] text-[#f4d03f] sm:text-7xl lg:text-[6.25rem]">
              BUDGY
            </span>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={APK_RELEASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#2457db] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#1d4ed8]"
              >
                <Download className="h-5 w-5" aria-hidden="true" />
                <span>Download APK {APP_VERSION} ({APK_SIZE})</span>
              </a>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#252933] bg-[#14161b] px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-white/40"
              >
                <span>GitHub</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <p className="text-xs text-[#98a0b2]">
              Android 8.0+ (arm64-v8a) · Signed release APK · 100% offline storage
            </p>
          </div>
        </div>

        {/* Minimal honest bottom strip (only real links) */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#98a0b2] sm:flex-row sm:items-center">
          <p>Budgy {APP_VERSION} · Personal Offline Android Money Tracker</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#top" className="hover:text-white">
              Back to top
            </a>
            <a href="#features" className="hover:text-white">
              Features
            </a>
            <a href="#privacy" className="hover:text-white">
              Privacy Spec
            </a>
            <a href="#changelog" className="hover:text-white">
              Changelog
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
