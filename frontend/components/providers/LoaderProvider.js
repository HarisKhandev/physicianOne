'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { AnimatePresence, motion } from '@/lib/animations/motion';
import { Z_INDEX } from '@/constants';

const LoaderContext = createContext(null);

function GlobalLoader({ message }) {
  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-busy="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 flex items-center justify-center bg-background/60 backdrop-blur-sm"
      style={{ zIndex: Z_INDEX.loader }}
    >
      <div className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card px-8 py-6 shadow-lg">
        <div
          className="h-8 w-8 animate-spin rounded-full border-2 border-muted border-t-primary"
          aria-hidden="true"
        />
        {message && <p className="text-sm text-muted-foreground">{message}</p>}
        <span className="sr-only">Loading{message ? `: ${message}` : ''}</span>
      </div>
    </motion.div>
  );
}

export function LoaderProvider({ children }) {
  const [state, setState] = useState({ active: false, message: '' });

  const showLoader = useCallback((message = '') => {
    setState({ active: true, message });
  }, []);

  const hideLoader = useCallback(() => {
    setState({ active: false, message: '' });
  }, []);

  const withLoader = useCallback(
    async (promise, message = '') => {
      showLoader(message);
      try {
        return await promise;
      } finally {
        hideLoader();
      }
    },
    [showLoader, hideLoader],
  );

  const value = useMemo(
    () => ({
      isLoading: state.active,
      message: state.message,
      showLoader,
      hideLoader,
      withLoader,
    }),
    [state, showLoader, hideLoader, withLoader],
  );

  return (
    <LoaderContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {state.active && <GlobalLoader key="global-loader" message={state.message} />}
      </AnimatePresence>
    </LoaderContext.Provider>
  );
}

export function useLoader() {
  const context = useContext(LoaderContext);
  if (!context) {
    throw new Error('useLoader must be used within LoaderProvider');
  }
  return context;
}
