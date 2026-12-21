import { ArrowCircleLeft, Sun, Moon3 } from 'reicon-react';
import { SearchForm } from '../features/indexfeatures.js';
import { Link } from 'react-router-dom';
import { UserChats } from '../components/indexComponents.js';
import useThemeContext from '../context/useThemeContext.js';
import { useSearch } from '../features/search/SearchContext.js';
import { RenderErrorBoundary } from '../error/indexerrors.js';

export default function Dashboard() {
  const { theme, setTheme } = useThemeContext(); // manages the website theme
  const { fetchError, clearFetchError, retryLastSearch } = useSearch(); // here [useSeach] is a custom hook which manages the {search_api} and  its filters and errors state.

  // re-render the chats component if there is ComponentErrorBoundary
  const handleChatsReset = () => {
    const shouldRetry = Boolean(fetchError); // true if error and false if no error
    clearFetchError(); //clear the recent fetcherror state to null {false}
    if (shouldRetry) retryLastSearch(); // retry last search query if ComponentErrorBoundary or error get while api call
  };

  return (
    <section className="relative flex h-dvh flex-col overflow-hidden bg-white font-sans text-neutral-900 transition-colors duration-300 dark:bg-neutral-950 dark:text-neutral-100">
      {/* header */}
      <header className="relative z-10 flex h-20 shrink-0 items-center justify-between bg-white/80 px-4 backdrop-blur-md transition-colors dark:border-neutral-900 dark:bg-neutral-950/80 sm:px-8">
        <Link to="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
          <ArrowCircleLeft
            weight="Filled"
            className="text-black hover:text-blue-300 dark:text-white"
          />

          <span className="text-sm font-light tracking-tight">Go To Home</span>
        </Link>

        {/* theme toggle button */}
        <button
          type="button"
          aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
          aria-pressed={theme === 'dark'}
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          className="flex h-10 items-center gap-1 rounded-lg px-4 py-4 border border-neutral-200 bg-neutral-100 p-1 transition-colors dark:border-neutral-800 dark:bg-neutral-900 cursor-pointer"
        >
          {theme === 'light' ? <Sun size={16} /> : <Moon3 size={16} />}
          <span>toggle to&nbsp;{theme == 'light' ? 'dark' : 'light'}</span>
        </button>
      </header>

      {/* Main Content */}
      <section className="relative z-10 flex min-h-0 flex-1 flex-col">
        {/* User Articles / Reading Shelf */}
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8">
          <div className="mx-auto w-full max-w-7xl">
            <RenderErrorBoundary onReset={handleChatsReset} resetKeys={[fetchError]}>
              {/* re-render the useChats compoent if contain component-render error  */}
              <UserChats />
            </RenderErrorBoundary>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <div className="relative z-20 shrink-0 border-b border-neutral-100 bg-white/90 dark:border-neutral-900 dark:bg-neutral-950/90">
        <SearchForm />
      </div>
    </section>
  );
}
