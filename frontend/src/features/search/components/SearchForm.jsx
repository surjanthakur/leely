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

export default function SearchForm({ deleteAllChats, handleSettings }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      query: '',
    },
  });

  const { executeSearch, isLoading, error } = useSearch();

  // UI State
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Filter State (persisted via localStorage)
  const [maxResults, setMaxResults] = useState(getStoredMaxResults);
  const [searchDepth, setSearchDepth] = useState(getStoredSearchDepth);
  const [includeDomains, setIncludeDomains] = useState([]);

  const popupRef = useRef(null);

  // Save preferences to localStorage when they change
  useEffect(() => {
    localStorage.setItem(MAX_RESULTS_KEY, maxResults);
    localStorage.setItem(SEARCH_DEPTH_KEY, searchDepth);
  }, [maxResults, searchDepth]);

  // Close popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setIsFilterOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleDomain = (domain) => {
    setIncludeDomains((prev) =>
      prev.includes(domain) ? prev.filter((d) => d !== domain) : [...prev, domain]
    );
  };

  const onSubmit = (data) => {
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

    // Backend validation mapping
    if (payload.query.length > 100) {
      alert('Query exceeds maximum length of 100 characters.');
      return;
    }

    executeSearch(payload);
    setIsFilterOpen(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#121212] p-4 text-neutral-200 font-sans">
      <div className="w-full max-w-3xl">
        {/* Main Form Container */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="relative rounded-2xl bg-[#1e1e1e] p-4 shadow-2xl border border-neutral-800"
        >
          <div className="flex items-stretch gap-4">
            {/* Textarea Input */}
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
                rows={3}
                placeholder="what you want to read today?"
                className="w-full resize-none bg-[#2a2a2a] rounded-xl px-4 py-4 text-base text-white placeholder-neutral-500 outline-none focus:ring-2 focus:ring-purple-600/50 transition-all"
              />
              {errors.user_query && (
                <span className="text-red-400 text-xs mt-1 block px-2">
                  {errors.user_query.message}
                </span>
              )}
            </div>

            {/* Enter Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="flex w-24 items-center justify-center rounded-xl bg-[#4c1d95] px-4 text-sm font-semibold text-white transition-all hover:bg-[#5b21b6] disabled:opacity-50"
            >
              {isLoading ? '...' : 'enter'}
            </button>
          </div>

          {/* Action Links */}
          <div className="mt-3 flex items-center gap-6 px-2 text-sm font-medium text-blue-400">
            <button type="button" onClick={handleSettings} className="hover:text-blue-300">
              settings.
            </button>
            <button type="button" onClick={deleteAllChats} className="hover:text-blue-300">
              delete all chats.
            </button>
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="hover:text-blue-300"
              >
                apply filters.
              </button>

              {/* Filter Popup Window */}
              {isFilterOpen && (
                <div
                  ref={popupRef}
                  className="absolute left-0 top-8 z-50 w-85 rounded-2xl border border-neutral-700 bg-[#1a1a1a] p-5 shadow-2xl"
                >
                  <div className="flex flex-col gap-6">
                    {/* Max Results */}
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

                    {/* Reasoning Effort / Search Depth */}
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

                    {/* Search From / Domains */}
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

          {/* Global Error display */}
          {error && <div className="mt-3 px-2 text-sm text-red-400">{error}</div>}
        </form>
      </div>
    </div>
  );
}
