import { useState, useCallback, useEffect, useRef } from 'react';
import { SearchContext } from './SearchContext.js';
import { useToast } from '../../context/toastContext.js';

import SearchApi from './searchApi.js';

function toErrorMessage(error) {
  const data = error?.response?.data;

  if (typeof data === 'string' && data.trim()) return data;
  if (typeof data?.detail === 'string' && data.detail.trim()) return data.detail;
  if (typeof error?.message === 'string' && error.message.trim()) return error.message;

  return 'Could not fetch your chats. Please try again.';
}

export function SearchProvider({ children }) {
  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState(null);
  const [isFiltersWindowOpen, setIsFiltersWindowOpen] = useState(false);
  const [deletingChatsWindow, setDeletingChatsWindow] = useState(false);

  const lastPayloadRef = useRef(null);
  const showToast = useToast();

  const [allChats, setAllChats] = useState(() => {
    try {
      const storedChats = localStorage.getItem('leely_chats');
      const parsedChats = storedChats ? JSON.parse(storedChats) : [];

      return Array.isArray(parsedChats) ? parsedChats : [];
    } catch {
      showToast("failed to load recent chat's", true);
      return [];
    }
  });

  // ---- Window toggles ----
  const ToggleFiltersWindow = useCallback(() => {
    setIsFiltersWindowOpen((previous) => !previous);
  }, []);

  const ToggleDeleteChatsWindow = useCallback(() => {
    setDeletingChatsWindow((previous) => !previous);
  }, []);

  // ---- Chat management ----
  const HandleDeleteAllChats = useCallback(() => {
    setAllChats([]);
    setDeletingChatsWindow(false);
  }, [setAllChats, setDeletingChatsWindow]);

  // ---- Persist chats ----
  useEffect(() => {
    try {
      localStorage.setItem('leely_chats', JSON.stringify(allChats));
    } catch {
      showToast("failed to update recent chat's", true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allChats]);

  // ---- Main API call action ----
  const executeSearch = useCallback(async (payload) => {
    const query = payload?.query?.trim();

    if (!query) {
      showToast('Search query cannot be empty', true);
      return null;
    }

    lastPayloadRef.current = payload;
    setFetchError(null);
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
      if (error?.response?.status == 500) {
        showToast('Internal Server Error Try Again Later!');
        setFetchError(new Error(toErrorMessage(error)));
      }
      setFetchError(new Error(toErrorMessage(error)));
      return null;
    } finally {
      setIsLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // clear the error message from search api
  const clearFetchError = useCallback(() => {
    setFetchError(null);
  }, []);

  // retry mechanism of search api
  const retryLastSearch = useCallback(() => {
    if (!lastPayloadRef.current) return null;
    return executeSearch(lastPayloadRef.current);
  }, [executeSearch]);

  const value = {
    allChats,
    isLoading,
    fetchError,
    clearFetchError,
    retryLastSearch,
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
