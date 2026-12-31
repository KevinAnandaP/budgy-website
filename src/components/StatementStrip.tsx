import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Bell, ShieldCheck, Wallet } from 'lucide-react';

export function StatementStrip() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const yLeft = useTransform(scrollYProgress, [0, 0.65], [70, -10]);
  const yCenter = useTransform(scrollYProgress, [0, 0.65], [110, -24]);
  const yRight = useTransform(scrollYProgress, [0, 0.65], [85, -14]);

  return (
    <section
      ref={ref}
      aria-label="Budgy design philosophy"
      className="relative overflow-hidden bg-[#f4d03f] text-[#111318]"
    >
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 md:pb-24 md:pt-28 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#111318]">
              Why Budgy
            </p>
            <p className="mt-2 max-w-[200px] text-sm leading-relaxed text-[#111318]/80">
              Built for people who want their real numbers without syncing to a third-party server.
            </p>
          </div>

          <div className="lg:col-span-9">
            <h2 className="text-3xl font-extrabold uppercase leading-[1.04] tracking-[-0.04em] text-[#111318] sm:text-5xl lg:text-[3.75rem]">
              Budgy is a personal Android ledger built for speed, honest balances, and zero cloud dependency.
            </h2>
          </div>
        </div>

        {/* Scroll-linked rising cards (Buttermax-inspired tactile cutouts) */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          <motion.div
            style={{ y: yLeft }}
            className="rounded-2xl border-2 border-[#111318] bg-[#14161b] p-5 text-white shadow-[8px_8px_0px_#111318]"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#2457db] text-white">
                <Wallet className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="rounded-md bg-white/10 px-2 py-1 text-xs font-semibold text-[#f4d03f]">
                RECONCILED
              </span>
            </div>
            <p className="mt-4 text-xs font-medium text-[#98a0b2]">All Accounts Combined</p>
            <p className="mt-1 text-2xl font-bold tracking-[-0.03em] text-white">Rp 5.271.000</p>
            <p className="mt-2 text-xs leading-relaxed text-[#98a0b2]">
              Transfers and admin fees update source and destination wallets atomically.
            </p>
          </motion.div>

          <motion.div
            style={{ y: yCenter }}
            className="rounded-2xl border-2 border-[#111318] bg-white p-5 text-[#111318] shadow-[8px_8px_0px_#111318]"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#16a34a] text-white">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="rounded-md bg-[#111318] px-2 py-1 text-xs font-semibold text-white">
                0 SERVERS
              </span>
            </div>
            <p className="mt-4 text-xs font-semibold text-[#525968]">Room SQLite + ML Kit OCR</p>
            <p className="mt-1 text-2xl font-bold tracking-[-0.03em] text-[#111318]">100% On-Device</p>
            <p className="mt-2 text-xs leading-relaxed text-[#525968]">
              Receipt scans, monthly PDF reports, and scheduled backups never leave your phone.
            </p>
          </motion.div>

          <motion.div
            style={{ y: yRight }}
            className="rounded-2xl border-2 border-[#111318] bg-[#2457db] p-5 text-white shadow-[8px_8px_0px_#111318]"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#111318]">
                <Bell className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="rounded-md bg-[#111318] px-2 py-1 text-xs font-semibold text-[#f4d03f]">
                16 TRIGGERS
              </span>
            </div>
            <p className="mt-4 text-xs font-medium text-white/85">Local Android Alerts</p>
            <p className="mt-1 text-2xl font-bold tracking-[-0.03em] text-white">Daily &amp; H-1 Nudges</p>
            <p className="mt-2 text-xs leading-relaxed text-white/90">
              Morning balance digest, 80%/100% budget alerts, renewal checks, and debt due reminders.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
