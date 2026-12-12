import { Home6 } from 'reicon-react';
import { SearchForm } from '../features/indexfeatures.js';
import { Link } from 'react-router-dom';
import useThemeContext from '../context/useThemeContext.js';

export default function Dashboard() {
  const { theme } = useThemeContext();

  return (
    <section className="relative flex h-dvh flex-col overflow-hidden bg-white font-sans text-neutral-900 transition-colors duration-300 dark:bg-neutral-950 dark:text-neutral-100">
      {/* Background Pattern (Optional subtle grid) */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-40 dark:opacity-20"
        style={{
          backgroundImage:
            theme === 'dark'
              ? 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)'
              : 'radial-gradient(circle at 2px 2px, rgba(0,0,0,0.1) 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Top Navigation Bar */}
      <header className="relative z-10 flex h-20 shrink-0 items-center justify-between px-4 sm:px-8 dark:border-neutral-900 bg-white/80 backdrop-blur-md dark:bg-neutral-950/80">
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <Home6 className="text-blue-500 hover:text-blue-700" />
          <span className="font-light text-sm tracking-tight">read your next Artice or Blog</span>
        </Link>
      </header>

      {/* Main Content Area */}
      <div className="relative z-10 flex flex-1 flex-col min-h-0">
        <div className="relative z-20 shrink-0 border-t border-neutral-100 bg-white dark:border-neutral-900 dark:bg-neutral-950">
          <SearchForm />
        </div>
      </div>
    </section>
  );
}
