// hooks/useSearch.js
import { useState, useCallback, useEffect } from 'react';
import SearchApi from './searchApi.js';

export const useSearch = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSettingsOpen, setSettingsOpen] = useState(false);
  const [isFiltersWindowOpen, setIsFiltersWindowOpen] = useState(false);
  const [error, setError] = useState(null);

  const [allChats, setAllChats] = useState(() => {
    try {
      const storedChats = localStorage.getItem('leely_chats');
      const parsedchats = storedChats ? JSON.parse(storedChats) : [];
      return Array.isArray(parsedchats) ? parsedchats : [];
    } catch {
      alert('Failed to load chats:');
      return [];
    }
  });

  // ---- window toggles ----
  const HandleSettingsWindow = useCallback(() => setSettingsOpen((v) => !v), []);

  const ToggleFiltersWindow = useCallback(() => setIsFiltersWindowOpen((v) => !v), []);

  // ---- chat management ----
  const HandleDeleteAllChats = useCallback(() => setAllChats([]), []);

  // update chats
  useEffect(() => {
    try {
      localStorage.setItem('leely_chats', JSON.stringify(allChats));
    } catch (error) {
      console.error('Failed to save chats:', error);
    }
  }, [allChats]);

  // ---- main api call action ----
  const executeSearch = useCallback(async (payload) => {
    const query = payload?.query?.trim();

    if (!query) {
      alert('search query cannot be empty.');
      return null;
    }

    setIsLoading(true);
    setError(null);

    try {
      const data = await SearchApi({ ...payload });

      // canonical chat record: query first, then results, then metadata
      const newChat = {
        query,
        results: data,
        reasoning: payload.search_depth,
        results_from: payload.include_domains,
        createdAt: new Date().toISOString(),
      };

      setAllChats((prev) => [newChat, ...prev]);

      console.log(`new chat resources: ${newChat}`);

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

  return {
    // state
    isLoading,
    isSettingsOpen,
    setSettingsOpen,
    isFiltersWindowOpen,
    ToggleFiltersWindow,
    error,
    allChats,
    // actions
    executeSearch,
    HandleDeleteAllChats,
    HandleSettingsWindow,
  };
};
