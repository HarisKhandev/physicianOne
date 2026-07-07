'use client';

import { useCallback, useEffect, useState } from 'react';
import { initAllEntityStores, getEntityConfig } from '@/lib/crud/entityRegistry';
import { getEntityStore } from '@/lib/crud/entityStore';

let initialized = false;

function ensureStores() {
  if (typeof window !== 'undefined' && !initialized) {
    initAllEntityStores();
    initialized = true;
  }
}

export function useEntityCrud(entityKey, options = {}) {
  const { id, archivedOnly, archivedView } = options;
  const [items, setItems] = useState([]);
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [auditLog, setAuditLog] = useState([]);

  const getStore = useCallback(() => {
    ensureStores();
    const store = getEntityStore(entityKey);
    if (!store) throw new Error(`Store not registered: ${entityKey}`);
    return store;
  }, [entityKey]);

  const refresh = useCallback(() => {
    try {
      const store = getStore();
      if (id) {
        setItem(store.getById(id));
        setAuditLog(store.getAuditLog(id));
      } else {
        const filters = {};
        if (archivedOnly || archivedView) filters.archivedView = true;
        setItems(store.list(filters));
      }
      setError(null);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }, [getStore, id, archivedOnly, archivedView]);

  useEffect(() => { refresh(); }, [refresh]);

  const wrap = (fn) => async (...args) => {
    const result = await fn(...args);
    refresh();
    return result;
  };

  return {
    items,
    item,
    loading,
    error,
    auditLog,
    refresh,
    config: getEntityConfig(entityKey),
    create: wrap((data) => getStore().create(data)),
    update: wrap((entityId, data) => getStore().update(entityId, data)),
    softDelete: wrap((entityId) => getStore().softDelete(entityId)),
    restore: wrap((entityId) => getStore().restore(entityId)),
    archive: wrap((entityId) => getStore().archive(entityId)),
    unarchive: wrap((entityId) => getStore().unarchive(entityId)),
    duplicate: wrap((entityId) => getStore().duplicate(entityId)),
    list: (filters) => getStore().list(filters),
    getById: (entityId) => getStore().getById(entityId),
  };
}
