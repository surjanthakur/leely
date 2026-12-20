// components/SearchForm.jsx
import { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { useSearch } from '../SearchContext.js';
import { Setting2, Trash2, Filter3, Search2 } from 'reicon-react';
import {
  FiltersWindow,
  SettingsPopupWindow,
  DeletechatsWindow,
} from '../../../components/indexComponents.js';
import { toast } from 'react-toastify';

export default function SearchForm() {
  const [maxResults, setMaxResults] = useState(null);
  const [searchDepth, setSearchDepth] = useState(null);
  const [includeDomains, setIncludeDomains] = useState([]);

  const filtersWrapperRef = useRef(null);

  const {
    executeSearch,
    isLoading,

    deletingChatsWindow,
    ToggleDeleteChatsWindow,
    setDeletingChatsWindow,
    HandleDeleteAllChats,

    isSettingsOpen,
    setSettingsOpen,
    HandleSettingsWindow,

    isFiltersWindowOpen,
    ToggleFiltersWindow,
  } = useSearch();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { query: '' },
  });

  const toggleDomain = (domain) => {
    setIncludeDomains((prev) =>
      prev.includes(domain) ? prev.filter((d) => d !== domain) : [...prev, domain]
    );
  };

  const onSubmit = async (data) => {
    const payload = {
      query: data.query,
      max_results: maxResults,
      search_depth:
        searchDepth === 'ultra-fast'
          ? 'ultra-fast'
          : searchDepth === 'advance'
            ? 'advanced'
            : searchDepth,
      include_domains: includeDomains,
    };

    if (payload.query.length > 100) {
      toast.info('Query exceeds maximum length of 100 characters.');
      return;
    }
    toast.info('searching resuslts...');
    await executeSearch(payload);
  };

  return (
    <>
      <div className="w-full bg-white/80 backdrop-blur-md px-4 pb-6 pt-4 text-neutral-900 transition-colors duration-300 sm:px-8 dark:bg-neutral-950/80 dark:text-neutral-100">
        <div className="mx-auto w-full max-w-3xl">
          {/* search form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="relative rounded-4xl border-10 border-neutral-200 bg-white/50 p-3 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-colors duration-300 sm:p-4 dark:border-neutral-800 dark:bg-neutral-900 dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]"
          >
            <div className="flex flex-col justify-center align-middle items-stretch gap-4 sm:flex-row sm:items-center">
              {/* Textarea */}
              <div className="min-w-0 flex-1">
                <textarea
                  {...register('query', {
                    required: 'Please enter a search query.',
                    validate: (value) => value.trim().length > 0 || 'Query cannot be empty.',
                    maxLength: {
                      value: 100,
                      message: 'Query cannot exceed 100 characters.',
                    },
                  })}
                  rows={2}
                  disabled={isLoading}
                  placeholder="Tell us what you want to learn..."
                  className="w-full resize-none rounded-2xl border border-neutral-200 bg-transparent px-5 py-4 text-base font-medium leading-relaxed text-black outline-none ring-0 transition-colors placeholder:text-neutral-400  dark:text-white dark:placeholder:text-neutral-500"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSubmit(onSubmit)();
                    }
                  }}
                />
                {errors.query && (
                  <span className="block px-4 pb-1 text-xs font-bold text-red-500">
                    {errors.query.message}
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="button shrink-0 self-stretch sm:self-center"
              >
                <Search2 size={24} />
                {isLoading ? 'Searching...' : 'Search'}
              </button>
            </div>

            {/* Action links */}
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-neutral-100 px-3 pt-3 text-xs font-semibold tracking-wide text-neutral-500 sm:text-sm dark:border-neutral-800 dark:text-neutral-400">
              <button
                type="button"
                onClick={HandleSettingsWindow}
                disabled={isLoading}
                className="flex items-center justify-center gap-1 transition-colors hover:text-blue-500 dark:hover:text-white"
              >
                <Setting2 size={24} />
                settings
              </button>

              {/* settings window */}
              <SettingsPopupWindow
                isSettingsOpen={isSettingsOpen}
                setSettingsWindow={setSettingsOpen}
              />

              <button
                type="button"
                onClick={ToggleDeleteChatsWindow}
                disabled={deletingChatsWindow}
                className="flex items-center justify-center gap-1 transition-colors hover:text-red-500 dark:hover:text-red-400"
              >
                <Trash2 size={24} />
                delete all chats
              </button>

              {/* delete_chats popup window */}
              <DeletechatsWindow
                deleteChatsWindow={deletingChatsWindow}
                setDeleteChatsWindow={setDeletingChatsWindow}
                deleteAllchats={HandleDeleteAllChats}
              />

              {/* Filters button + popup (popup must live inside this relative wrapper) */}
              <div className="relative" ref={filtersWrapperRef}>
                <button
                  type="button"
                  onClick={ToggleFiltersWindow}
                  disabled={isLoading}
                  aria-expanded={isFiltersWindowOpen}
                  aria-haspopup="dialog"
                  className={`flex items-center justify-center gap-1 align-middle transition-colors hover:text-black dark:hover:text-white ${
                    isFiltersWindowOpen ? 'text-blue-500 dark:text-white' : ''
                  }`}
                >
                  <Filter3 size={24} />
                  apply filters
                </button>

                {/* filters window */}
                <FiltersWindow
                  isOpen={isFiltersWindowOpen}
                  onClose={ToggleFiltersWindow}
                  maxResults={maxResults}
                  setMaxResults={setMaxResults}
                  searchDepth={searchDepth}
                  setSearchDepth={setSearchDepth}
                  includeDomains={includeDomains}
                  toggleDomain={toggleDomain}
                />
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
