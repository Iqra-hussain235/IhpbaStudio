'use client';

import { useEffect, useState } from 'react';
import { API_URL } from '@/lib/content';

// Client-side CMS fetch. Starts with the bundled fallback, then swaps in the
// CMS version if the backend has one. Any failure keeps the fallback.
export function useSiteContent(section, fallback) {
  const [data, setData] = useState(fallback);

  useEffect(() => {
    let alive = true;
    fetch(`${API_URL}/content/${section}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (alive && json?.success && json.data !== undefined) setData(json.data);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [section]);

  return data;
}
