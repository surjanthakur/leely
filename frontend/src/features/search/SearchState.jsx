import { useState, useCallback, useEffect } from 'react';
import { SearchContext } from './SearchContext.js';
import { toast } from 'react-toastify';

import SearchApi from './searchApi.js';

export function SearchProvider({ children }) {
  const [isLoading, setIsLoading] = useState(false);
  const [isSettingsOpen, setSettingsOpen] = useState(false);
  const [isFiltersWindowOpen, setIsFiltersWindowOpen] = useState(false);
  const [deletingChatsWindow, setDeletingChatsWindow] = useState(false);

  const [allChats, setAllChats] = useState(() => {
    try {
      const storedChats = localStorage.getItem('leely_chats');
      const parsedChats = storedChats ? JSON.parse(storedChats) : [];

      return Array.isArray(parsedChats) ? parsedChats : [];
    } catch {
      toast.warning("failed to load recent chat's");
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

  const ToggleDeleteChatsWindow = useCallback(() => {
    setDeletingChatsWindow((previous) => !previous);
  }, []);

  // ---- Chat management ----
  const HandleDeleteAllChats = useCallback(() => {
    setDeletingChatsWindow(true);
    try {
      setAllChats([]);
      setDeletingChatsWindow(false);
    } finally {
      setDeletingChatsWindow(false);
    }
  }, []);

  // ---- Persist chats ----
  useEffect(() => {
    try {
      localStorage.setItem('leely_chats', JSON.stringify(allChats));
      toast.success("recent chat's stored");
    } catch {
      toast.warning("failed to update recent chat's");
    }
  }, [allChats]);

  // ---- Main API call action ----
  const executeSearch = useCallback(async (payload) => {
    const query = payload?.query?.trim();

    if (!query) {
      toast.info('Search query cannot be empty');
      return null;
    }

    setIsLoading(true);

    try {
      const data = await SearchApi({ ...payload });

      const newChat = {
        query,
        results: data,
        reasoning: payload.search_depth,
        results_from: payload.include_domains,
        createdAt: new Date().toISOString(),
      };

      setAllChats((previousChats) => [newChat, ...previousChats]);
      return newChat;
    } catch (error) {
      toast.error(`${error?.response?.status} ${error?.response?.data}`);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const value = {
    allChats,
    isLoading,
    isSettingsOpen,
    setSettingsOpen,
    HandleSettingsWindow,
    isFiltersWindowOpen,
    ToggleFiltersWindow,
    deletingChatsWindow,
    ToggleDeleteChatsWindow,
    setDeletingChatsWindow,
    HandleDeleteAllChats,
    executeSearch,
  };

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
}
