import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero3DPhone } from './components/Hero3DPhone';
import { VideoBanner } from './components/VideoBanner';
import { StatementStrip } from './components/StatementStrip';
import { FeatureShowcase } from './components/FeatureShowcase';
import { FeatureDetailView } from './components/FeatureDetailView';
import { WipeTransition } from './components/WipeTransition';
import { LocalPrivacySpec } from './components/LocalPrivacySpec';
import { ChangelogFaq } from './components/ChangelogFaq';
import { Footer } from './components/Footer';
import type { FeatureModule } from './data/budgyContent';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [activeFeature, setActiveFeature] = useState<FeatureModule | null>(null);
  const [wipeColor, setWipeColor] = useState('#2457db');
  const [wiping, setWiping] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const openFeatureWithWipe = (mod: FeatureModule) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setActiveFeature(mod);
      return;
    }
    setWipeColor(mod.accentBg);
    setWiping(true);
    window.setTimeout(() => setActiveFeature(mod), 220);
    window.setTimeout(() => setWiping(false), 540);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((v) => !v)} />
      <main>
        <Hero3DPhone />
        <VideoBanner />
        <StatementStrip />
        <FeatureShowcase onSelectFeature={openFeatureWithWipe} />
        <LocalPrivacySpec />
        <ChangelogFaq />
      </main>
      <Footer />

      <AnimatePresence>
        {activeFeature && (
          <FeatureDetailView
            module={activeFeature}
            onClose={() => setActiveFeature(null)}
            onNavigate={(next) => setActiveFeature(next)}
          />
        )}
      </AnimatePresence>

      <WipeTransition active={wiping} accentColor={wipeColor} />
    </div>
  );
}
