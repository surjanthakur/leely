import { useState, useCallback, useEffect } from 'react';
import { SearchContext } from './SearchContext.js';

import SearchApi from './searchApi.js';

export function SearchProvider({ children }) {
  const [isLoading, setIsLoading] = useState(false);
  const [isSettingsOpen, setSettingsOpen] = useState(false);
  const [isFiltersWindowOpen, setIsFiltersWindowOpen] = useState(false);
  const [error, setError] = useState(null);

  const [allChats, setAllChats] = useState(() => {
    try {
      const storedChats = localStorage.getItem('leely_chats');
      const parsedChats = storedChats ? JSON.parse(storedChats) : [];

      return Array.isArray(parsedChats) ? parsedChats : [];
    } catch (error) {
      console.error('Failed to load chats:', error);
      return [];
    }
  });

  // ---- Window toggles ----

  const HandleSettingsWindow = useCallback(() => {
    setSettingsOpen((previous) => !previous);
  }, []);

  const ToggleFiltersWindow = useCallback(() => {
    setIsFiltersWindowOpen((previous) => !previous);
  }, []);

  // ---- Chat management ----

  const HandleDeleteAllChats = useCallback(() => {
    setAllChats([]);
  }, []);

  // ---- Persist chats ----

  useEffect(() => {
    try {
      localStorage.setItem('leely_chats', JSON.stringify(allChats));
    } catch (error) {
      console.error('Failed to save chats:', error);
    }
  }, [allChats]);

  // ---- Main API call action ----

  const executeSearch = useCallback(async (payload) => {
    const query = payload?.query?.trim();

    if (!query) {
      alert('Search query cannot be empty.');
      return null;
    }

    setIsLoading(true);
    setError(null);

    try {
      const data = await SearchApi({ ...payload });

      const newChat = {
        query,
        results: data,
        reasoning: payload.search_depth,
        results_from: payload.include_domains,
        createdAt: new Date().toISOString(),
      };

      // Update the shared React state.
      setAllChats((previousChats) => [newChat, ...previousChats]);

      return newChat;
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'An error occurred during search');
      }

      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const value = {
    isLoading,
    isSettingsOpen,
    setSettingsOpen,
    isFiltersWindowOpen,
    ToggleFiltersWindow,
    error,
    allChats,
    executeSearch,
    HandleDeleteAllChats,
    HandleSettingsWindow,
  };

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
}
