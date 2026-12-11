import { ArrowToDownLeft, Home6 } from 'reicon-react';
import { useRef, useEffect } from 'react';
import { SettingsPopupWindow, AgentLoader } from '../components/indexComponents.js';
import { SearchForm, useSearch } from '../features/indexfeatures.js';
import { Link } from 'react-router-dom';
import useThemeContext from '../context/useThemeContext.js';
import { PipCoffeeSticker } from 'stick-it-up';

export default function Dashboard({ chats = [], isLoading }) {
  const { theme } = useThemeContext();
  const { isSettingsOpen, setSettingsOpen } = useSearch();
  const chatWindowRef = useRef(null);

  // Auto scroll
  useEffect(() => {
    const chatWindow = chatWindowRef.current;
    if (chatWindow) {
      chatWindow.scrollTo({ top: chatWindow.scrollHeight, behavior: 'smooth' });
    }
  }, [chats, isLoading]);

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
        {/* Scrollable Chat & Empty State */}
        <main ref={chatWindowRef} className="flex-1 overflow-y-auto px-4 py-8 sm:px-8">
          <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
            {/* Empty State Hero */}
            {chats.length === 0 && !isLoading && (
              <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
                <div className="mb-6 flex justify-center">
                  <PipCoffeeSticker size={80} peel />
                </div>

                <h1 className="font-serif text-4xl font-bold tracking-tight text-black sm:text-5xl md:text-6xl dark:text-white leading-tight">
                  Tell us what <br className="hidden sm:block" />
                  you want to learn.
                </h1>

                <p className="mt-6 max-w-lg text-base font-medium text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  Leely finds the best blogs or articles for you. Don't dig through the internet —
                  we'll find them for you.
                </p>
              </div>
            )}

            {/* Chat History */}
            {chats.map((chat, chatIndex) => (
              <div key={chatIndex} className="space-y-6">
                {/* User Query */}
                <div className="flex justify-end">
                  <div className="w-fit max-w-[90%] sm:max-w-[75%]">
                    <div className="rounded-3xl rounded-br-sm bg-neutral-100 px-6 py-4 text-base font-medium leading-relaxed text-black dark:bg-neutral-800 dark:text-white">
                      {chat.user_query}
                    </div>
                  </div>
                </div>

                {/* Found Resources */}
                {chat.found_resources?.length > 0 && (
                  <div className="flex justify-start">
                    <div className="w-full max-w-[95%] sm:max-w-[85%] space-y-4">
                      {chat.found_resources.map((resource, resourceIndex) => (
                        <article
                          key={`${resource.url}-${resourceIndex}`}
                          className="group relative rounded-3xl border border-neutral-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:border-neutral-800 dark:bg-neutral-900 dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.3)]"
                        >
                          <h3 className="text-lg font-bold leading-snug text-black sm:text-xl dark:text-white pr-12">
                            {resource.title}
                          </h3>

                          <div className="mt-4 flex flex-wrap items-center gap-3">
                            <a
                              href={resource.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full bg-[#c4f75d] px-3 py-1.5 text-xs font-bold text-black transition-transform hover:scale-105"
                            >
                              read <ArrowToDownLeft size={14} />
                            </a>
                            <span className="inline-flex items-center rounded-full bg-[#fcabe7] px-3 py-1.5 text-xs font-bold text-black">
                              score: {((resource.score || 0) * 100).toFixed(0)}%
                            </span>
                          </div>

                          <a
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 block break-all text-sm font-medium text-[#1a1aff] hover:underline dark:text-blue-400"
                          >
                            {resource.url}
                          </a>
                        </article>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Loading State */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="w-full max-w-[95%] sm:max-w-[85%]">
                  <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                    <AgentLoader />
                  </div>
                </div>
              </div>
            )}

            {/* Spacer to prevent content from hiding behind the sticky search form */}
            <div className="h-4" />
          </div>
        </main>

        {/* Pinned Search Form at Bottom Center */}
        <div className="relative z-20 shrink-0 border-t border-neutral-100 bg-white dark:border-neutral-900 dark:bg-neutral-950">
          <SearchForm />
        </div>
      </div>

      {/* Settings window Popup */}
      <SettingsPopupWindow openSetting={isSettingsOpen} setSetting={setSettingsOpen} />
    </section>
  );
}
