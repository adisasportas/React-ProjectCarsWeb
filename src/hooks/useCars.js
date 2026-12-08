import { useEffect, useState } from 'react';
import { fetchCars } from '../services/carsApi';

/** Loads cars once and exposes loading / error state. */
export function useCars(limit) {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchCars(limit, { signal: controller.signal })
      .then(setCars)
      .catch((err) => {
        if (err.name === 'AbortError') return;
        console.error('Error fetching cars:', err);
        setError('Error fetching data');
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [limit]);

  return { cars, setCars, loading, error };
}
