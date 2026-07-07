'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { Drawer } from '@/components/ui/Drawer';

const DrawerContext = createContext(null);

export function DrawerProvider({ children }) {
  const [stack, setStack] = useState([]);

  const openDrawer = useCallback((config) => {
    const id = Date.now();
    setStack((prev) => [...prev, { id, side: 'right', ...config }]);
    return id;
  }, []);

  const closeDrawer = useCallback((id) => {
    setStack((prev) => (id ? prev.filter((d) => d.id !== id) : prev.slice(0, -1)));
  }, []);

  const top = stack[stack.length - 1];

  const value = useMemo(() => ({ openDrawer, closeDrawer, stack }), [openDrawer, closeDrawer, stack]);

  return (
    <DrawerContext.Provider value={value}>
      {children}
      {top && (
        <Drawer open onClose={() => closeDrawer(top.id)} title={top.title} side={top.side}>
          {top.content}
        </Drawer>
      )}
    </DrawerContext.Provider>
  );
}

export function useDrawer() {
  const ctx = useContext(DrawerContext);
  if (!ctx) throw new Error('useDrawer must be used within DrawerProvider');
  return ctx;
}
