import { Home6 } from 'reicon-react';
import { SearchForm } from '../features/indexfeatures.js';
import { Link } from 'react-router-dom';
import useThemeContext from '../context/useThemeContext.js';
import { UserChats } from '../components/indexComponents.js';

export default function Dashboard() {
  const { theme } = useThemeContext();

  return (
    <section className="relative flex h-dvh flex-col overflow-hidden bg-white font-sans text-neutral-900 transition-colors duration-300 dark:bg-neutral-950 dark:text-neutral-100">
      {/* Background Pattern */}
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
      <header className="relative z-10 flex h-20 shrink-0 items-center justify-between border-b border-neutral-100 bg-white/80 px-4 backdrop-blur-md transition-colors dark:border-neutral-900 dark:bg-neutral-950/80 sm:px-8">
        <Link to="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
          <Home6 className="text-blue-500 hover:text-blue-700" />

          <span className="text-sm font-light tracking-tight">read your next Article or Blog</span>
        </Link>
      </header>

      {/* Main Content */}
      <div className="relative z-10 flex min-h-0 flex-1 flex-col">
        {/* Search Section */}
        <div className="relative z-20 shrink-0 border-b border-neutral-100 bg-white/90 dark:border-neutral-900 dark:bg-neutral-950/90">
          <SearchForm />
        </div>

        {/* User Articles / Reading Shelf */}
        <main className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8">
          <div className="mx-auto w-full max-w-7xl">
            <UserChats />
          </div>
        </main>
      </div>
    </section>
  );
}
