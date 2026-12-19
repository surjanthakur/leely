import { ArrowCircleLeft } from 'reicon-react';
import { SearchForm } from '../features/indexfeatures.js';
import { Link } from 'react-router-dom';
import { UserChats } from '../components/indexComponents.js';

export default function Dashboard() {
  return (
    <section className="relative flex h-dvh flex-col overflow-hidden bg-white font-sans text-neutral-900 transition-colors duration-300 dark:bg-neutral-950 dark:text-neutral-100">
      {/* Top Navigation Bar */}
      <header className="relative z-10 flex h-20 shrink-0 items-center justify-between border-b border-neutral-100 bg-white/80 px-4 backdrop-blur-md transition-colors dark:border-neutral-900 dark:bg-neutral-950/80 sm:px-8">
        <Link to="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
          <ArrowCircleLeft className="text-blue-500 hover:text-blue-700" />

          <span className="text-sm font-light tracking-tight">Go To Home</span>
        </Link>
      </header>
      {/* Main Content */}
      <div className="relative z-10 flex min-h-0 flex-1 flex-col">
        {/* User Articles / Reading Shelf */}
        <main className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8">
          <div className="mx-auto w-full max-w-7xl">
            <UserChats />
          </div>
        </main>
      </div>
      {/* Search Section */}
      <div className="relative z-20 shrink-0 border-b border-neutral-100 bg-white/90 dark:border-neutral-900 dark:bg-neutral-950/90">
        <SearchForm />
      </div>
    </section>
  );
}
