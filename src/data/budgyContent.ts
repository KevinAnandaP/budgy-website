export const APP_VERSION = 'v1.4.1';
export const APK_SIZE = '26.5 MB';
export const APK_RELEASE_URL = 'https://github.com/KevinAnandaP/budgy-website/releases/latest';
export const REPO_URL = 'https://github.com/KevinAnandaP/budgy-website';

export interface FeatureModule {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  summary: string;
  accentBg: string;
  accentFg: string;
  accentTag: string;
  highlights: string[];
  screenPreview: {
    header: string;
    metricLabel: string;
    metricValue: string;
    rows: { left: string; sub: string; right: string; tone?: 'green' | 'red' | 'amber' | 'neutral' }[];
  };
}

export const FEATURE_MODULES: FeatureModule[] = [
  {
    id: 'multi-wallet',
    code: '01',
    title: 'Multi-Wallet Ledger',
    shortTitle: 'Wallets',
    summary: 'Track bank accounts, e-wallets, and cash side by side. Transfers and fees update both balances immediately.',
    accentBg: '#2457DB',
    accentFg: '#FFFFFF',
    accentTag: 'LEDGER',
    highlights: [
      'Create, rename, reorder, archive, and restore any wallet without losing past records.',
      'Reconcile all wallets in one Audit Mode screen with live difference calculation.',
      'Transfer between accounts with optional admin fees that deduct from the source balance.',
      'Upload and crop custom 1:1 logos for every wallet and category.'
    ],
    screenPreview: {
      header: 'Wallets Overview',
      metricLabel: 'Combined Balance',
      metricValue: 'Rp 5.271.000',
      rows: [
        { left: 'Primary Bank', sub: 'Checking account', right: 'Rp 4.800.000', tone: 'neutral' },
        { left: 'E-Wallet A', sub: 'Subscriptions', right: 'Rp 221.000', tone: 'green' },
        { left: 'E-Wallet B', sub: 'Daily food', right: 'Rp 55.000', tone: 'amber' },
        { left: 'Cash', sub: 'Pocket wallet', right: 'Rp 195.000', tone: 'neutral' }
      ]
    }
  },
  {
    id: 'quick-entry',
    code: '02',
    title: 'Thumb-First Quick Entry',
    shortTitle: 'Quick Entry',
    summary: 'Fixed numeric keypad with instant mode switching, split bills, templates, and auto-hide when typing notes.',
    accentBg: '#15803d',
    accentFg: '#FFFFFF',
    accentTag: 'INPUT',
    highlights: [
      'Dedicated Expense, Income, and Transfer tabs with smart default wallet per category.',
      'Custom keypad hides automatically while typing a Title or Note so the keyboard never stacks.',
      'Split one expense across two categories or fire saved Quick Templates in one tap.',
      'Backdate any transaction with Today, Yesterday, or a calendar Date Picker.'
    ],
    screenPreview: {
      header: 'Add Expense',
      metricLabel: 'Amount (IDR)',
      metricValue: 'Rp 45.000',
      rows: [
        { left: 'Mode', sub: 'Expense / Income / Transfer', right: 'Expense', tone: 'red' },
        { left: 'Category', sub: 'Smart default wallet', right: 'Food', tone: 'neutral' },
        { left: 'Date', sub: 'Quick backdate chip', right: 'Today', tone: 'neutral' },
        { left: 'Split Bill', sub: 'Optional 2nd category', right: 'Off', tone: 'neutral' }
      ]
    }
  },
  {
    id: 'budgets-rollover',
    code: '03',
    title: 'Budgets & Rollover',
    shortTitle: 'Budgets',
    summary: 'Monthly category limits with optional rollover of unused funds and one-screen Bulk Budget editing.',
    accentBg: '#b45309',
    accentFg: '#FFFFFF',
    accentTag: 'BUDGETING',
    highlights: [
      'Set or remove monthly limits per category with safe, warning (80%), and over-limit (100%) indicators.',
      'Enable per-category rollover so unspent budget carries into the following month.',
      'Edit every monthly budget and rollover toggle together in Bulk Budget Editor.',
      'Jump straight from any category card to its filtered transaction history.'
    ],
    screenPreview: {
      header: 'Category Budgets',
      metricLabel: 'Monthly Budget Used',
      metricValue: '62%',
      rows: [
        { left: 'Food', sub: 'Left Rp 880.000 · Rollover on', right: '41%', tone: 'green' },
        { left: 'Games', sub: 'Left Rp 45.000', right: '85%', tone: 'amber' },
        { left: 'Subscriptions', sub: 'Left Rp 171.000', right: '43%', tone: 'green' },
        { left: 'Vehicle', sub: 'Over by Rp 40.000', right: '110%', tone: 'red' }
      ]
    }
  },
  {
    id: 'recurring-subs',
    code: '04',
    title: 'Recurring & Subscriptions',
    shortTitle: 'Recurring',
    summary: 'Auto-post monthly salary or routine bills safely once per month, plus track upcoming subscription renewals.',
    accentBg: '#7C3AED',
    accentFg: '#FFFFFF',
    accentTag: 'AUTOMATION',
    highlights: [
      'Monthly recurring Income and Expense rules post automatically on your chosen day of the month.',
      'Guarded inside a Room transaction so a rule never double-posts in the same month.',
      'Subscription tracker calculates monthly and annual totals with one-tap Mark as Paid.',
      'H-3, H-1, and due-day local alerts warn if the linked wallet balance is too low.'
    ],
    screenPreview: {
      header: 'Recurring & Subs',
      metricLabel: 'Active Schedules',
      metricValue: '5 rules',
      rows: [
        { left: 'Monthly Salary', sub: 'Day 25 · Auto-post', right: '+Rp 6.500.000', tone: 'green' },
        { left: 'Cloud Storage', sub: 'Monthly · In 4 days', right: '-Rp 35.520', tone: 'red' },
        { left: 'Music Plan', sub: 'Monthly · Tomorrow', right: '-Rp 29.900', tone: 'amber' },
        { left: 'Rent', sub: 'Day 1 · Auto-post', right: '-Rp 1.500.000', tone: 'red' }
      ]
    }
  },
  {
    id: 'analytics-history',
    code: '05',
    title: 'Analytics & Deep History',
    shortTitle: 'Analytics',
    summary: 'Custom date burn rate (A to B), month-over-month comparison, spending heatmap, end-of-month forecast, and multi-chip History filters.',
    accentBg: '#DC2626',
    accentFg: '#FFFFFF',
    accentTag: 'INSIGHTS',
    highlights: [
      'Filter History by Type, Wallet, Category, #tags, and date range (By Month, All Time, or Custom Range).',
      'Compute daily burn rate for This Month, Last 7d, Last 30d, or any Custom Range (A to B) with prorated budget and Safe / Day limit.',
      'Inspect equal-window comparison deltas, category MoM percentage changes, and projected month-end balance.',
      'Export filtered History rows to CSV or tap any category in Analytics to jump to its transactions.'
    ],
    screenPreview: {
      header: 'Analytics & Forecast',
      metricLabel: 'Projected Month-End',
      metricValue: 'Rp 3.410.000',
      rows: [
        { left: 'Daily Burn Rate', sub: 'On track vs monthly budget', right: 'Rp 67.500/d', tone: 'green' },
        { left: 'Food vs Last Month', sub: 'Category MoM delta', right: '-12%', tone: 'green' },
        { left: 'Vehicle vs Last Month', sub: 'Category MoM delta', right: '+18%', tone: 'red' },
        { left: 'History Export', sub: 'Filtered rows to CSV', right: 'Ready', tone: 'neutral' }
      ]
    }
  },
  {
    id: 'offline-tools',
    code: '06',
    title: 'On-Device OCR, Goals & Widgets',
    shortTitle: 'Offline Tools',
    summary: 'Scan receipts locally with ML Kit OCR, track savings goals and debts with H-1 reminders, and log from 3 widgets.',
    accentBg: '#14161B',
    accentFg: '#FFFFFF',
    accentTag: 'DEVICE TOOLS',
    highlights: [
      'On-device ML Kit text recognition reads receipt totals without sending photos anywhere.',
      'Savings Goals top-ups and Debts / Split Bills with due dates, overdue badges, and H-1 alerts.',
      'Three Jetpack Glance home-screen widgets: Multi-Wallet, 2x2 Compact Balance, and Quick Templates.',
      '16 local notification channels, scheduled SAF folder auto-backup, and Restore Preview dialog.'
    ],
    screenPreview: {
      header: 'On-Device Tools',
      metricLabel: 'Network Requests',
      metricValue: '0',
      rows: [
        { left: 'Receipt OCR', sub: 'Local ML Kit pipeline', right: 'Offline', tone: 'green' },
        { left: 'Debts & Split Bills', sub: 'Due date + H-1 alert', right: '1-tap settle', tone: 'amber' },
        { left: 'Backup Preview', sub: 'Inspect counts before restore', right: 'JSON / CSV / PDF', tone: 'neutral' },
        { left: 'Signed APK (arm64)', sub: 'Compact release build', right: APK_SIZE, tone: 'neutral' }
      ]
    }
  }
];

export const LOCAL_STORAGE_SPECS = [
  { label: 'Database Engine', value: 'Room SQLite (v4, on-device)' },
  { label: 'Account / Login', value: 'None required' },
  { label: 'Cloud Servers / Sync', value: '0 network requests' },
  { label: 'Receipt Scanning', value: 'Offline ML Kit OCR' },
  { label: 'Manual Exports', value: 'JSON, Full/Filtered CSV, Monthly PDF' },
  { label: 'Scheduled Auto-Backup', value: 'Weekly / Monthly to local SAF folder' },
  { label: 'Restore Safety', value: 'Record-count preview before overwrite' },
  { label: 'Signed Release Build', value: `Android arm64-v8a (${APK_SIZE})` }
];

export const CHANGELOG_ENTRIES = [
  {
    version: 'v1.4.1',
    date: '2 Jan 2027',
    title: 'Custom date burn rate & equal-window comparisons',
    items: [
      'Added This Month, Last 7d, Last 30d, and Custom Range (A to B) date picker to Daily Burn Rate in Analytics.',
      'Added Total Spend, Safe / Day limit (or Projected total), and comparison against an equal-length previous window.',
      'Added day-by-day budget proration across 28/29/30/31-day months for custom salary cycles.'
    ]
  },
  {
    version: 'v1.4.0',
    date: '31 Dec 2026',
    title: 'Recurring rules, Archive, Restore preview & History ranges',
    items: [
      'Monthly recurring Income and Expense rules with safe once-per-month auto-posting (Room DB v3 to v4).',
      'Archived Wallets and Categories screen with one-tap Restore.',
      'Restore Backup Preview dialog displaying wallet, category, and transaction counts before overwrite.',
      'Debt due dates with overdue indicators and H-1 / due-today notifications.',
      'History date range switcher (By Month, All Time, Custom Range), filtered CSV export, and category jump from Categories and Analytics.',
      'Reduced signed APK size from 57.8 MB to 26.5 MB via arm64-v8a packaging.'
    ]
  },
  {
    version: 'v1.3.2',
    date: '31 Dec 2026',
    title: 'Category filter chips & filtered totals in History',
    items: [
      'Added Category and Income Source filter chips with automatic reset when switching types.',
      'Added filtered summary bar showing item count and total outflow/inflow.'
    ]
  },
  {
    version: 'v1.3.1',
    date: '24 Dec 2026',
    title: 'Quick Entry keyboard overlap fix',
    items: [
      'Custom numeric keypad hides automatically while the system keyboard is open on Title or Note fields.'
    ]
  },
  {
    version: 'v1.3.0',
    date: '23 Dec 2026',
    title: 'Bulk Budget Editor, Audit Reconciliation & Compact Mode',
    items: [
      'Bulk Budget Editor for all categories and rollover toggles in one screen.',
      'Reconcile All Wallets (Audit Mode) and up/down Reorder screen for wallets and categories.',
      'Compact Mode density toggle in Settings.'
    ]
  },
  {
    version: 'v1.2.0',
    date: '23 Dec 2026',
    title: '#Tags, MoM comparison, Forecast, PDF reports & Accent themes',
    items: [
      'Flexible #tag filtering, month-over-month category deltas, and end-of-month balance forecast.',
      'Offline 1-page Monthly PDF report, 5 accent color presets, and 4x1 Quick Templates widget.'
    ]
  },
  {
    version: 'v1.1.0',
    date: '22 Dec 2026',
    title: 'Goals, Debts, On-device OCR & Budget Rollover',
    items: [
      'Savings Goals, Debts / Split Bills with 1-tap settle, split transactions, and ML Kit offline receipt scanning.',
      'Per-category budget rollover, monthly spending heatmap, 2x2 Compact Widget, and SAF auto-backup.'
    ]
  },
  {
    version: 'v1.0.0',
    date: '22 Dec 2026',
    title: 'Initial offline Android release',
    items: [
      'Multi-wallet ledger, thumb keypad quick entry, category budgets, subscriptions, dark/light themes, and 16 offline notifications.'
    ]
  }
];

export const FAQ_ITEMS = [
  {
    q: 'Does Budgy require an account or internet connection?',
    a: 'No. Every balance, transaction, budget, goal, debt, and receipt scan stays inside a local Room SQLite database on your Android phone. Budgy works in airplane mode.'
  },
  {
    q: 'How do I install the signed Android APK?',
    a: 'Download the signed v1.4.1 APK (26.5 MB) from the GitHub Releases page, open the file on your Android device, and allow installs from your browser or file manager if prompted.'
  },
  {
    q: 'Which Android devices are supported?',
    a: 'Android 8.0 (API 26) or newer on 64-bit arm64-v8a devices, which covers virtually all modern Android phones.'
  },
  {
    q: 'How do backups and exports work without a cloud server?',
    a: 'You can manually export full JSON backups, full or filtered CSV spreadsheets, or a 1-page Monthly PDF report at any time. You can also schedule automatic weekly or monthly JSON backups to a local folder you select.'
  },
  {
    q: 'Can I customize wallets, categories, icons, and themes?',
    a: 'Yes. Add, rename, reorder, archive, or restore wallets and categories anytime. You can crop custom 1:1 images for icons, toggle Dark/Light mode, enable Compact Mode, and switch between 5 accent colors.'
  }
];
