import { useEffect, useRef, useState } from "react";

// simple cache (optional bonus)
const cache = {};

export default function useFetch(url, dependencies = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const abortRef = useRef(null);

  useEffect(() => {
    // return cached data if exists
    if (cache[url]) {
      setData(cache[url]);
      setLoading(false);
      return;
    }

    abortRef.current = new AbortController();
    const signal = abortRef.current.signal;

    setLoading(true);
    setError(null);

    fetch(url, { signal })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch data");
        return res.json();
      })
      .then((result) => {
        cache[url] = result; // cache result
        setData(result);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      })
      .finally(() => setLoading(false));

    // cancel fetch on unmount
    return () => abortRef.current.abort();
  }, [url, ...dependencies]);

  return { data, loading, error };
}
