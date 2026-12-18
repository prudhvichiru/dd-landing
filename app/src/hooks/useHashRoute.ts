import { useEffect, useState } from 'react';

/** Returns the current URL hash (including `#`) and updates on change. */
export function useHashRoute(): string {
  const [hash, setHash] = useState(() =>
    typeof window !== 'undefined' ? window.location.hash || '#home' : '#home'
  );
  useEffect(() => {
    const onChange = () => {
      setHash(window.location.hash || '#home');
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return hash;
}
