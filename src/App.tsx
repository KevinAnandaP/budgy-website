import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero3DPhone } from './components/Hero3DPhone';
import { VideoBanner } from './components/VideoBanner';
import { StatementStrip } from './components/StatementStrip';

export default function App() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((v) => !v)} />
      <main>
        <Hero3DPhone />
        <VideoBanner />
        <StatementStrip />
      </main>
    </div>
  );
}
