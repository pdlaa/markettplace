import { useState, useEffect } from "react";

export function useFetchAdvanced(url) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    setLoading(true);

    fetch(url)
      .then(res => res.json())
      .then(json => {
        if (!ignore) setData(json);
      })
      .catch(() => setData([]))
      .finally(() => setLoading(false));

    return () => { ignore = true };
  }, [url]);

  return { data, loading };
}
