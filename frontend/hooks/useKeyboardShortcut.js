'use client';

import { useEffect } from 'react';

export function useKeyboardShortcut(keys, callback, options = {}) {
  const { enabled = true } = options;

  useEffect(() => {
    if (!enabled) return undefined;

    const handler = (event) => {
      const isMac = navigator.platform.toUpperCase().includes('MAC');
      const modKey = isMac ? event.metaKey : event.ctrlKey;
      const [modifier, key] = keys;

      if (modifier === 'mod' && modKey && event.key.toLowerCase() === key.toLowerCase()) {
        event.preventDefault();
        callback(event);
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [keys, callback, enabled]);
}
