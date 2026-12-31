import { useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { Check, Delete, Download, Eye, EyeOff, Play } from 'lucide-react';
import { BudgyLogo } from './BudgyLogo';
import { APK_RELEASE_URL, APK_SIZE, APP_VERSION } from '../data/budgyContent';

interface DemoTx {
  id: string;
  title: string;
  category: string;
  wallet: string;
  amount: number;
}

const INITIAL_TXS: DemoTx[] = [
  { id: '1', title: 'Lunch Bowl', category: 'Food', wallet: 'E-Wallet B', amount: 45000 },
  { id: '2', title: 'Music Plan', category: 'Subs', wallet: 'E-Wallet A', amount: 29900 },
  { id: '3', title: 'Station Parking', category: 'Parking', wallet: 'Cash', amount: 5000 },
  { id: '4', title: 'Indie Game DLC', category: 'Games', wallet: 'E-Wallet A', amount: 75000 }
];

const CATEGORIES = ['All', 'Food', 'Subs', 'Parking', 'Games'] as const;

function formatRp(val: number): string {
  return 'Rp ' + val.toLocaleString('id-ID');
}

export function Hero3DPhone() {
  const sectionRef = useRef<HTMLElement>(null);
  const [phoneTab, setPhoneTab] = useState<'home' | 'keypad' | 'filter'>('home');
  const [hideBal, setHideBal] = useState(false);
  const [txs, setTxs] = useState<DemoTx[]>(INITIAL_TXS);
  const [selectedCat, setSelectedCat] = useState<string>('All');
  const [keypadDigits, setKeypadDigits] = useState<string>('35000');
  const [keypadCat, setKeypadCat] = useState<string>('Food');
  const [loggedFlash, setLoggedFlash] = useState<string | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-16, 16]), { stiffness: 180, damping: 22 });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [14, -14]), { stiffness: 180, damping: 22 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start']
  });
  const scrollYShift = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const wordmarkX = useTransform(scrollYProgress, [0, 1], ['0%', '-6%']);

  const totalSpent = txs.reduce((sum, item) => sum + item.amount, 0);
  const baseBalance = 5425900 - totalSpent;
  const filteredTxs = selectedCat === 'All' ? txs : txs.filter((t) => t.category === selectedCat);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const pressDigit = (key: string) => {
    setKeypadDigits((prev) => {
      if (key === 'DEL') return prev.slice(0, -1);
      const next = (prev + key).replace(/^0+/, '');
      return next.length <= 9 ? next : prev;
    });
  };

  const logDemoExpense = () => {
    const amt = Number(keypadDigits);
    if (!amt || amt <= 0) return;
    const newTx: DemoTx = {
      id: String(Date.now()),
      title: `${keypadCat} entry`,
      category: keypadCat,
      wallet: 'Primary Bank',
      amount: amt
    };
    setTxs((prev) => [newTx, ...prev]);
    setKeypadDigits('');
    setLoggedFlash(`Saved -${formatRp(amt)}`);
    setPhoneTab('home');
    window.setTimeout(() => setLoggedFlash(null), 2200);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden bg-[#2457db] text-white"
    >
      {/* Oversized Buttermax-inspired background wordmark */}
      <motion.div
        aria-hidden="true"
        style={{ x: wordmarkX }}
        className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center overflow-hidden"
      >
        <span className="whitespace-nowrap text-[24vw] font-extrabold leading-none tracking-[-0.06em] text-white/[0.14]">
          BUDGY
        </span>
      </motion.div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left: Sharp editorial pitch */}
        <div className="flex flex-col items-start gap-6 lg:col-span-7">
          <h1 className="max-w-2xl text-4xl font-bold leading-[1.03] tracking-[-0.04em] text-white sm:text-6xl lg:text-[4.25rem]">
            Track all your wallets in one offline app.
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
            Budgy {APP_VERSION} runs 100% locally on Android. Log expenses on a fixed thumb keypad, filter history by category and date range, automate monthly recurring rules, and export JSON, CSV, or PDF without an account.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={APK_RELEASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-white px-6 py-3 text-base font-semibold text-[#111318] shadow-lg shadow-black/20 transition-transform hover:bg-[#f4d03f] active:scale-[0.98]"
            >
              <Download className="h-5 w-5" aria-hidden="true" />
              <span>Download APK ({APK_SIZE})</span>
            </a>

            <a
              href="#reel"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-white/20 active:scale-[0.98]"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>Watch Motion Reel</span>
            </a>
          </div>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm font-medium text-white/90">
            <li className="flex items-center gap-1.5">
              <Check className="h-4 w-4 text-[#f4d03f]" aria-hidden="true" />
              Signed Android APK ({APP_VERSION})
            </li>
            <li className="flex items-center gap-1.5">
              <Check className="h-4 w-4 text-[#f4d03f]" aria-hidden="true" />
              0 servers, works in airplane mode
            </li>
            <li className="flex items-center gap-1.5">
              <Check className="h-4 w-4 text-[#f4d03f]" aria-hidden="true" />
              Try the live phone on the right
            </li>
          </ul>
        </div>

        {/* Right: 3D-tilting Interactive Android Device */}
        <div className="perspective-stage flex justify-center lg:col-span-5">
          <motion.div
            style={{ rotateX, rotateY, y: scrollYShift }}
            className="preserve-3d relative w-full max-w-[336px] rounded-[40px] border-[8px] border-[#0a0b0e] bg-[#0a0b0e] p-3 text-white shadow-[0_36px_80px_rgba(0,0,0,0.45)]"
          >
            {/* Camera punch-hole */}
            <div aria-hidden="true" className="mx-auto mb-2.5 h-3 w-3 rounded-full bg-[#1c1f26]" />

            {/* Phone Screen */}
            <div className="flex h-[510px] flex-col overflow-hidden rounded-[28px] bg-[#0a0b0e] border border-[#252933]">
              {/* Top app bar */}
              <div className="flex items-center justify-between border-b border-[#252933] px-3.5 py-2.5">
                <div className="flex items-center gap-2">
                  <BudgyLogo size={24} />
                  <span className="text-sm font-semibold tracking-tight text-white">Budgy</span>
                </div>
                <div className="flex items-center gap-1 rounded-lg bg-[#14161b] p-0.5" role="tablist" aria-label="Interactive phone preview">
                  {([
                    ['home', 'Home'],
                    ['keypad', 'Keypad'],
                    ['filter', 'Chips']
                  ] as const).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={phoneTab === key}
                      onClick={() => setPhoneTab(key)}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                        phoneTab === key ? 'bg-[#2457db] text-white' : 'text-[#98a0b2] hover:text-white'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {loggedFlash && (
                <div
                  role="status"
                  className="bg-[#16a34a] px-3 py-1.5 text-center text-xs font-semibold text-white"
                >
                  {loggedFlash}
                </div>
              )}

              {/* Tab 1: Home Overview */}
              {phoneTab === 'home' && (
                <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-3.5">
                  <div className="rounded-2xl border border-[#252933] bg-[#14161b] p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#98a0b2]">Total Balance</span>
                      <button
                        type="button"
                        onClick={() => setHideBal((v) => !v)}
                        aria-label={hideBal ? 'Show balance' : 'Hide balance'}
                        className="rounded-md p-1 text-[#98a0b2] hover:bg-[#1c1f26] hover:text-white"
                      >
                        {hideBal ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                      </button>
                    </div>
                    <p className="mt-1 text-2xl font-bold tracking-[-0.03em] text-white">
                      {hideBal ? 'Rp •••••••' : formatRp(baseBalance)}
                    </p>
                    <p className="mt-1 text-xs text-[#98a0b2]">
                      Spent this demo: <span className="text-[#f87171]">{hideBal ? '•••' : formatRp(totalSpent)}</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-xl border border-[#252933] bg-[#14161b] p-2.5">
                      <p className="text-[11px] text-[#98a0b2]">Primary Bank</p>
                      <p className="mt-0.5 text-sm font-semibold text-white">{hideBal ? '•••' : 'Rp 4.800.000'}</p>
                    </div>
                    <div className="rounded-xl border border-[#252933] bg-[#14161b] p-2.5">
                      <p className="text-[11px] text-[#98a0b2]">Cash + E-Wallets</p>
                      <p className="mt-0.5 text-sm font-semibold text-white">
                        {hideBal ? '•••' : formatRp(Math.max(0, baseBalance - 4800000))}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs font-semibold text-[#98a0b2]">Recent Activity ({txs.length})</span>
                    <button
                      type="button"
                      onClick={() => setPhoneTab('keypad')}
                      className="text-xs font-semibold text-[#93b4ff] hover:underline"
                    >
                      + Log entry
                    </button>
                  </div>

                  <div className="flex flex-col gap-2">
                    {txs.slice(0, 4).map((t) => (
                      <div
                        key={t.id}
                        className="flex items-center justify-between rounded-xl border border-[#252933] bg-[#14161b] px-3 py-2"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-white">{t.title}</p>
                          <p className="text-[11px] text-[#98a0b2]">
                            {t.wallet} · {t.category}
                          </p>
                        </div>
                        <span className="shrink-0 text-xs font-semibold text-[#f87171]">
                          {hideBal ? '•••' : `-${formatRp(t.amount)}`}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 2: Live Thumb Keypad */}
              {phoneTab === 'keypad' && (
                <div className="flex flex-1 flex-col justify-between p-3.5">
                  <div className="flex flex-col gap-2.5">
                    <div className="rounded-2xl border border-[#2457db] bg-[#14161b] px-3 py-3 text-center">
                      <p className="text-[11px] text-[#98a0b2]">Amount (IDR)</p>
                      <p className="text-2xl font-bold tracking-[-0.03em] text-[#f87171]">
                        {formatRp(Number(keypadDigits || '0'))}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(['Food', 'Parking', 'Games', 'Subs'] as const).map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setKeypadCat(cat)}
                          className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                            keypadCat === cat
                              ? 'bg-[#2457db] text-white'
                              : 'border border-[#252933] bg-[#14161b] text-[#98a0b2]'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={logDemoExpense}
                      disabled={!keypadDigits || Number(keypadDigits) <= 0}
                      className="h-10 w-full rounded-xl bg-[#2457db] text-sm font-semibold text-white transition-colors hover:bg-[#1d4ed8] disabled:opacity-40"
                    >
                      Save Expense to Demo Ledger
                    </button>
                    <div className="grid grid-cols-3 gap-1.5">
                      {['1', '2', '3', '4', '5', '6', '7', '8', '9', '000', '0', 'DEL'].map((k) => (
                        <button
                          key={k}
                          type="button"
                          onClick={() => pressDigit(k)}
                          aria-label={k === 'DEL' ? 'Backspace' : `Digit ${k}`}
                          className="flex h-10 items-center justify-center rounded-lg bg-[#1c1f26] text-sm font-semibold text-white transition-colors hover:bg-[#252933] active:scale-95"
                        >
                          {k === 'DEL' ? <Delete className="h-4 w-4" aria-hidden="true" /> : k}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 3: Live Category Chip Filter */}
              {phoneTab === 'filter' && (
                <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-3.5">
                  <div className="flex flex-wrap gap-1.5">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCat(cat)}
                        className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                          selectedCat === cat
                            ? 'bg-[#2457db] text-white'
                            : 'border border-[#252933] bg-[#14161b] text-[#98a0b2] hover:text-white'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <p className="text-xs font-semibold text-[#93b4ff]">
                    {filteredTxs.length} item{filteredTxs.length === 1 ? '' : 's'} · -
                    {formatRp(filteredTxs.reduce((s, x) => s + x.amount, 0))}
                  </p>

                  <div className="flex flex-col gap-2">
                    {filteredTxs.length === 0 ? (
                      <p className="rounded-xl border border-[#252933] bg-[#14161b] p-3 text-center text-xs text-[#98a0b2]">
                        No transactions in {selectedCat}. Switch to Keypad to add one.
                      </p>
                    ) : (
                      filteredTxs.map((t) => (
                        <div
                          key={t.id}
                          className="flex items-center justify-between rounded-xl border border-[#252933] bg-[#14161b] px-3 py-2.5"
                        >
                          <div>
                            <p className="text-xs font-semibold text-white">{t.title}</p>
                            <p className="text-[11px] text-[#98a0b2]">
                              {t.wallet} · {t.category}
                            </p>
                          </div>
                          <span className="text-xs font-semibold text-[#f87171]">-{formatRp(t.amount)}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
