import { useEffect, useState } from 'react';

/** Returns the current URL hash (including `#`) and updates on change. */
export function useHashRoute(): string {
  const [hash, setHash] = useState(() =>
    typeof window !== 'undefined' ? window.location.hash || '#home' : '#home'
  );
  useEffect(() => {
    const onChange = () => {
      const h = window.location.hash || '#home';
      setHash(h);
      // Don't scroll to top for sub-routes (e.g. #register-patient) — the page handles its own scroll
      if (!h.startsWith('#register-')) window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return hash;
}
