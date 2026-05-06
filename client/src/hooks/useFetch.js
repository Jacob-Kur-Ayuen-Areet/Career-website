// useFetch — generic data-fetching hook
// Returns { data, loading, error } for any API endpoint

import { useEffect, useState } from 'react';
import api from '../api';

const useFetch = (url) => {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    let cancelled = false; // prevent state updates on unmounted component

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await api.get(url);
        if (!cancelled) setData(response.data.data);
      } catch (err) {
        if (!cancelled)
          setError(err.response?.data?.message || 'Failed to load data.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchData();

    return () => { cancelled = true; }; // cleanup on unmount
  }, [url]);

  return { data, loading, error };
};

export default useFetch;
