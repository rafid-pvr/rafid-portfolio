import { useLayoutEffect, useState, useCallback } from 'react';
import { flushSync } from 'react-dom';

const KEY = 'rafid-theme';

function initial() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch { /* storage unavailable */ }
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export default function useTheme() {
  const [theme, setTheme] = useState(initial);
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#ece8e2' : '#141513');
    try { localStorage.setItem(KEY, theme); } catch { /* ignore */ }
  }, [theme]);

  // Switch with a smooth cross-fade where the browser supports it.
  const toggle = useCallback(() => {
    const flip = () => flushSync(() => setTheme((t) => (t === 'light' ? 'dark' : 'light')));
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (document.startViewTransition && !reduce) document.startViewTransition(flip);
    else flip();
  }, []);
  return [theme, toggle];
}
