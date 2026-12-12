// hooks/useSearch.js
import { useState, useCallback, useEffect, useRef } from 'react';
import SearchApi from './searchApi.js';

const STORAGE_KEY = 'lily_chats';
const MAX_HISTORY = 100;
const RECENT_COUNT = 5;

export const useSearch = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSettingsOpen, setSettingsOpen] = useState(false);
  const [isFiltersWindowOpen, setIsFiltersWindowOpen] = useState(false);
  const [error, setError] = useState(null);

  const [chats, setChats] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const parsed = stored ? JSON.parse(stored) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      alert('Failed to load chats:');
      return [];
    }
  });

  const abortRef = useRef(null);

  // Cancel in-flight request on unmount
  useEffect(() => () => abortRef.current?.abort(), []);

  // Single source of truth: any chats change is persisted
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));
    } catch {
      console.error('Failed to update chats in localstorage');
    }
  }, [chats]);

  // ---- window toggles ----
  const HandleSettingsWindow = useCallback(() => setSettingsOpen((v) => !v), []);

  const ToggleFiltersWindow = useCallback(() => setIsFiltersWindowOpen((v) => !v), []);

  // ---- chat management ----
  const HandleDeleteAllChats = useCallback(() => setChats([]), []);

  // ---- main api call action ----
  const executeSearch = useCallback(async (payload) => {
    console.log('checking if user query exists or not');

    const query = payload?.query?.trim();

    if (!query) {
      alert('search query cannot be empty.');
      return null;
    }

    // cancel previous search + arm a fresh one
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setIsLoading(true);
    setError(null);

    try {
      console.log('calling searchApi with payload and signal of abort req.');

      const data = await SearchApi({ ...payload, query }, { signal: controller.signal });

      // canonical chat record: query first, then results, then metadata
      const newChat = {
        query,
        results: data,
        reasoning: payload.search_depth,
        results_from: payload.include_domains,
        createdAt: new Date().toISOString(),
      };
      console.log(`updating chats state with new chat_data: ${newChat}`);

      setChats((prev) => [newChat, ...prev].slice(0, MAX_HISTORY));

      return newChat;
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'An error occurred during search');
      }
      return null;
    } finally {
      // only the *current* request may clear loading
      if (abortRef.current === controller) {
        setIsLoading(false);
        abortRef.current = null;
      }
    }
  }, []);

  // ---- derived ----
  const recentChats = chats.slice(0, RECENT_COUNT);
  const oldChats = chats.slice(RECENT_COUNT);

  return {
    // state
    isLoading,
    isSettingsOpen,
    setSettingsOpen,
    isFiltersWindowOpen,
    ToggleFiltersWindow,
    error,
    chats,
    recentChats,
    oldChats,

    // actions
    executeSearch,
    HandleDeleteAllChats,
    HandleSettingsWindow,
  };
};
