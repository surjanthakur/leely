import { useCallback, useEffect, useRef, useState } from 'react';
import SearchApi from './searchApi.js';

export function useSearchHook() {
  const [ResourcesData, setResourcesData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const controllerRef = useRef(null);
}
