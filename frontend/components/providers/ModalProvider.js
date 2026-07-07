'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { Modal } from '@/components/ui/Modal';

const ModalContext = createContext(null);

export function ModalProvider({ children }) {
  const [stack, setStack] = useState([]);

  const openModal = useCallback((config) => {
    const id = config.id || `modal-${Date.now()}`;
    setStack((prev) => [...prev, { ...config, id }]);
    return id;
  }, []);

  const closeModal = useCallback((id) => {
    setStack((prev) => (id ? prev.filter((m) => m.id !== id) : prev.slice(0, -1)));
  }, []);

  const closeAll = useCallback(() => setStack([]), []);

  const value = useMemo(
    () => ({ openModal, closeModal, closeAll, activeModals: stack }),
    [openModal, closeModal, closeAll, stack],
  );

  return (
    <ModalContext.Provider value={value}>
      {children}
      {stack.map((modal) => (
        <Modal
          key={modal.id}
          open
          onClose={() => closeModal(modal.id)}
          title={modal.title}
          description={modal.description}
          size={modal.size}
        >
          {modal.content}
        </Modal>
      ))}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within ModalProvider');
  }
  return context;
}
