import { BudgyLogo } from './components/BudgyLogo';
import { APP_VERSION, APK_SIZE } from './data/budgyContent';

export default function App() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 p-8">
      <BudgyLogo size={64} />
      <h1 className="text-4xl font-bold tracking-tight">Budgy {APP_VERSION}</h1>
      <p className="text-sm opacity-75">Scaffold ready ({APK_SIZE} Android APK).</p>
    </main>
  );
}
