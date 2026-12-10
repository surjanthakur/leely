// components/SearchForm.jsx
import { useState, useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useSearch } from '../useSearch.js';

import OptionFieldsSection from './OptionFieldsSection.jsx';
import OptionFieldsButton from './OptionFieldsButton.jsx';

import {
  MAX_RESULTS_OPTIONS,
  SEARCH_DEPTH_OPTIONS,
  INCLUDE_DOMAINS_OPTIONS,
  MAX_RESULTS_KEY,
  SEARCH_DEPTH_KEY,
  getStoredMaxResults,
  getStoredSearchDepth,
} from '../constants';

export default function SearchForm() {
  const {
    executeSearch,
    isLoading,
    HandleDeleteAllChats,
    HandleFiltersWindow,
    HandleSettingsWindow,
    setIsFilterOpen,
    isFilterOpen,
  } = useSearch();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { query: '' },
  });

  const [maxResults, setMaxResults] = useState(getStoredMaxResults);
  const [searchDepth, setSearchDepth] = useState(getStoredSearchDepth);
  const [includeDomains, setIncludeDomains] = useState([]);

  const popupRef = useRef(null);

  // Persist preferences
  useEffect(() => {
    localStorage.setItem(MAX_RESULTS_KEY, maxResults);
    localStorage.setItem(SEARCH_DEPTH_KEY, searchDepth);
  }, [maxResults, searchDepth]);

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
      alert('Query exceeds maximum length of 100 characters.');
      return;
    }

    await executeSearch(payload);
    setIsFilterOpen(false);
  };

  return (
    <div className="w-full bg-transparent px-4 pb-4 pt-3 text-neutral-900 transition-colors duration-300 sm:px-8 sm:pb-6 dark:text-neutral-100">
      <div className="mx-auto w-full max-w-4xl">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="relative rounded-2xl border-2 border-black bg-white p-3 shadow-[6px_6px_0px_0px_#000] transition-colors duration-300 sm:p-4 dark:border-neutral-700 dark:bg-neutral-900 dark:shadow-[6px_6px_0px_0px_#c4f75d]"
        >
          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-end">
            {/* Textarea */}
            <div className="flex-1">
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
                placeholder="what you want to read today?"
                className="w-full resize-none rounded-xl border-2 border-black bg-[#fcf6c5] px-4 py-3 text-base font-medium text-black placeholder-neutral-600 outline-none transition-all focus:shadow-[3px_3px_0px_0px_#000] dark:border-neutral-600 dark:bg-neutral-800 dark:text-white dark:placeholder-neutral-400 dark:focus:shadow-[3px_3px_0px_0px_#c4f75d]"
              />
              {errors.query && (
                <span className="mt-1 block px-2 text-xs font-bold text-red-600 dark:text-red-400">
                  {errors.query.message}
                </span>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="shrink-0 rounded-xl border-2 border-black bg-[#fcabe7] px-6 py-3 text-sm font-black uppercase tracking-wide text-black shadow-[3px_3px_0px_0px_#000] transition-transform hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none disabled:cursor-not-allowed disabled:opacity-50 sm:py-4 dark:border-neutral-600 dark:bg-[#c4f75d] dark:text-black dark:shadow-[3px_3px_0px_0px_#c4f75d] dark:active:shadow-none"
            >
              {isLoading ? '...' : 'enter'}
            </button>
          </div>

          {/* Action links */}
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 px-1 text-xs font-bold uppercase tracking-wide text-neutral-700 sm:text-sm dark:text-neutral-300">
            <button
              type="button"
              onClick={HandleSettingsWindow}
              className="underline decoration-2 underline-offset-2 hover:text-black dark:hover:text-white"
            >
              settings
            </button>
            <button
              type="button"
              onClick={HandleDeleteAllChats}
              className="underline decoration-2 underline-offset-2 hover:text-red-600 dark:hover:text-red-400"
            >
              delete all chats
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={HandleFiltersWindow}
                className="underline decoration-2 underline-offset-2 hover:text-black dark:hover:text-white"
              >
                apply filters
              </button>

              {/* Filter popup — opens UPWARD now that the form lives at the bottom */}
              {isFilterOpen && (
                <div
                  ref={popupRef}
                  className="absolute bottom-full left-0 z-50 mb-3 max-h-[60vh] w-[20rem] max-w-[calc(100vw-2rem)] overflow-y-auto rounded-2xl border-2 border-black bg-white p-5 shadow-[6px_6px_0px_0px_#000] dark:border-neutral-700 dark:bg-neutral-900 dark:shadow-[6px_6px_0px_0px_#c4f75d]"
                >
                  <div className="flex flex-col gap-6">
                    <OptionFieldsSection title="max results:">
                      {MAX_RESULTS_OPTIONS.map((val) => (
                        <OptionFieldsButton
                          key={val}
                          label={val.toString()}
                          isActive={maxResults === val}
                          onClick={() => setMaxResults(val)}
                        />
                      ))}
                    </OptionFieldsSection>

                    <OptionFieldsSection title="reasoning effort:">
                      {SEARCH_DEPTH_OPTIONS.map((opt) => (
                        <OptionFieldsButton
                          key={opt.value}
                          label={opt.label}
                          isActive={searchDepth === opt.value}
                          onClick={() => setSearchDepth(opt.value)}
                        />
                      ))}
                    </OptionFieldsSection>

                    <OptionFieldsSection title="search from:">
                      {INCLUDE_DOMAINS_OPTIONS.map((opt) => (
                        <OptionFieldsButton
                          key={opt.domain}
                          label={opt.name}
                          isActive={includeDomains.includes(opt.domain)}
                          onClick={() => toggleDomain(opt.domain)}
                        />
                      ))}
                    </OptionFieldsSection>
                  </div>
                </div>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
