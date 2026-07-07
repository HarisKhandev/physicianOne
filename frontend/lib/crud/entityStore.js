/**
 * In-memory + localStorage entity store for demo CRUD persistence.
 */
import {
  AUDIT_ACTIONS,
  createAuditEntry,
  createTimelineEntry,
  trackStatusChange,
} from './audit';

const CURRENT_USER = 'Dr. Mohsin Masud';
const STORAGE_PREFIX = 'hcde-entity-';

const stores = new Map();

function now() {
  return new Date().toISOString();
}

function loadFromStorage(key) {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${key}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveToStorage(key, data) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(data));
  } catch {
    /* quota exceeded — demo only */
  }
}

function withAuditFields(data, isNew = false) {
  const ts = now();
  if (isNew) {
    return {
      ...data,
      createdBy: CURRENT_USER,
      createdAt: ts,
      updatedBy: CURRENT_USER,
      updatedAt: ts,
      status: data.status || 'active',
      deletedAt: null,
      archivedAt: null,
      activity: data.activity || [],
      notes: data.notes || [],
      documents: data.documents || [],
    };
  }
  return {
    ...data,
    updatedBy: CURRENT_USER,
    updatedAt: ts,
  };
}

function mergeSeed(stored, seedItems) {
  const byId = new Map((stored || []).map((item) => [item.id, item]));
  for (const seed of seedItems) {
    if (!byId.has(seed.id)) {
      byId.set(seed.id, withAuditFields({ ...seed }, true));
    }
  }
  return Array.from(byId.values());
}

export function createEntityStore(entityKey, seedItems = [], options = {}) {
  const { nameField = 'name', titleField = 'title' } = options;

  function getLabel(item) {
    return item[nameField] || item[titleField] || item.label || item.id;
  }

  function persist(items, auditLog) {
    const payload = { items, auditLog: auditLog || getStoreData().auditLog };
    saveToStorage(entityKey, payload);
    return payload;
  }

  function getStoreData() {
    const stored = loadFromStorage(entityKey);
    if (stored?.items) {
      return {
        items: mergeSeed(stored.items, seedItems),
        auditLog: stored.auditLog || [],
      };
    }
    const items = seedItems.map((s) => withAuditFields({ ...s }, true));
    const initial = { items, auditLog: [] };
    saveToStorage(entityKey, initial);
    return initial;
  }

  function pushAudit(action, entityId, details = {}) {
    const data = getStoreData();
    const entry = createAuditEntry(action, entityKey, entityId, details);
    data.auditLog = [entry, ...(data.auditLog || [])].slice(0, 500);
    persist(data.items, data.auditLog);
    return entry;
  }

  function pushActivity(item, action, details = {}) {
    const entry = createTimelineEntry(action, getLabel(item), details);
    return [entry, ...(item.activity || [])].slice(0, 100);
  }

  return {
    entityKey,
    nameField,

    list(filters = {}) {
      const { items } = getStoreData();
      let result = [...items];

      const includeDeleted = filters.includeDeleted === true;
      const includeArchived = filters.includeArchived === true;
      const archivedOnly = filters.archivedOnly === true;
      const deletedOnly = filters.deletedOnly === true;
      const archivedView = filters.archivedView === true;

      if (archivedView) {
        result = result.filter((i) => i.deletedAt || i.archivedAt);
      } else if (deletedOnly) {
        result = result.filter((i) => i.deletedAt);
      } else if (!includeDeleted) {
        result = result.filter((i) => !i.deletedAt);
      }

      if (archivedOnly) {
        result = result.filter((i) => i.archivedAt && !i.deletedAt);
      } else if (!includeArchived) {
        result = result.filter((i) => !i.archivedAt);
      }

      if (filters.status && filters.status !== 'all') {
        result = result.filter((i) => i.status === filters.status);
      }

      if (filters.search) {
        const q = filters.search.toLowerCase();
        result = result.filter((i) =>
          Object.values(i).some((v) => String(v ?? '').toLowerCase().includes(q)),
        );
      }

      if (filters.hospitalId) {
        result = result.filter((i) => i.hospitalId === filters.hospitalId);
      }

      if (filters.sortBy) {
        const { sortBy, sortDir = 'asc' } = filters;
        result.sort((a, b) => {
          const av = a[sortBy] ?? '';
          const bv = b[sortBy] ?? '';
          const cmp = String(av).localeCompare(String(bv));
          return sortDir === 'desc' ? -cmp : cmp;
        });
      }

      return result;
    },

    getById(id) {
      const { items } = getStoreData();
      return items.find((i) => i.id === id) ?? null;
    },

    create(data) {
      const { items, auditLog } = getStoreData();
      const id = data.id || `${entityKey}-${Date.now()}`;
      const item = withAuditFields(
        {
          ...data,
          id,
          activity: pushActivity({ ...data, id }, AUDIT_ACTIONS.CREATE),
        },
        true,
      );
      items.push(item);
      const entry = createAuditEntry(AUDIT_ACTIONS.CREATE, entityKey, id, {
        label: getLabel(item),
      });
      persist(items, [entry, ...auditLog].slice(0, 500));
      return item;
    },

    update(id, data) {
      const { items, auditLog } = getStoreData();
      const idx = items.findIndex((i) => i.id === id);
      if (idx < 0) return null;
      const prev = items[idx];
      const statusChange = trackStatusChange(prev.status, data.status);
      const updated = withAuditFields({
        ...prev,
        ...data,
        id,
        activity: pushActivity(prev, AUDIT_ACTIONS.UPDATE, {
          description: statusChange ? `Status: ${statusChange.from} → ${statusChange.to}` : null,
        }),
      });
      items[idx] = updated;
      const action = statusChange ? AUDIT_ACTIONS.STATUS_CHANGE : AUDIT_ACTIONS.UPDATE;
      const entry = createAuditEntry(action, entityKey, id, {
        label: getLabel(updated),
        changes: statusChange,
      });
      persist(items, [entry, ...auditLog].slice(0, 500));
      return updated;
    },

    softDelete(id) {
      const { items, auditLog } = getStoreData();
      const idx = items.findIndex((i) => i.id === id);
      if (idx < 0) return null;
      const ts = now();
      items[idx] = {
        ...items[idx],
        deletedAt: ts,
        status: 'deleted',
        updatedBy: CURRENT_USER,
        updatedAt: ts,
        activity: pushActivity(items[idx], AUDIT_ACTIONS.SOFT_DELETE),
      };
      const entry = createAuditEntry(AUDIT_ACTIONS.SOFT_DELETE, entityKey, id, {
        label: getLabel(items[idx]),
      });
      persist(items, [entry, ...auditLog].slice(0, 500));
      return items[idx];
    },

    restore(id) {
      const { items, auditLog } = getStoreData();
      const idx = items.findIndex((i) => i.id === id);
      if (idx < 0) return null;
      items[idx] = {
        ...items[idx],
        deletedAt: null,
        status: 'active',
        updatedBy: CURRENT_USER,
        updatedAt: now(),
        activity: pushActivity(items[idx], AUDIT_ACTIONS.RESTORE),
      };
      const entry = createAuditEntry(AUDIT_ACTIONS.RESTORE, entityKey, id, {
        label: getLabel(items[idx]),
      });
      persist(items, [entry, ...auditLog].slice(0, 500));
      return items[idx];
    },

    archive(id) {
      const { items, auditLog } = getStoreData();
      const idx = items.findIndex((i) => i.id === id);
      if (idx < 0) return null;
      const ts = now();
      items[idx] = {
        ...items[idx],
        archivedAt: ts,
        status: 'archived',
        updatedBy: CURRENT_USER,
        updatedAt: ts,
        activity: pushActivity(items[idx], AUDIT_ACTIONS.ARCHIVE),
      };
      const entry = createAuditEntry(AUDIT_ACTIONS.ARCHIVE, entityKey, id, {
        label: getLabel(items[idx]),
      });
      persist(items, [entry, ...auditLog].slice(0, 500));
      return items[idx];
    },

    unarchive(id) {
      const { items, auditLog } = getStoreData();
      const idx = items.findIndex((i) => i.id === id);
      if (idx < 0) return null;
      items[idx] = {
        ...items[idx],
        archivedAt: null,
        status: 'active',
        updatedBy: CURRENT_USER,
        updatedAt: now(),
        activity: pushActivity(items[idx], AUDIT_ACTIONS.UNARCHIVE),
      };
      const entry = createAuditEntry(AUDIT_ACTIONS.UNARCHIVE, entityKey, id, {
        label: getLabel(items[idx]),
      });
      persist(items, [entry, ...auditLog].slice(0, 500));
      return items[idx];
    },

    duplicate(id) {
      const source = this.getById(id);
      if (!source) return null;
      const { id: _id, createdAt, updatedAt, activity, ...rest } = source;
      const copy = this.create({
        ...rest,
        [nameField]: `${getLabel(source)} (Copy)`,
        status: 'draft',
      });
      const { items, auditLog } = getStoreData();
      const entry = createAuditEntry(AUDIT_ACTIONS.DUPLICATE, entityKey, copy.id, {
        label: getLabel(copy),
        metadata: { sourceId: id },
      });
      persist(items, [entry, ...auditLog].slice(0, 500));
      return copy;
    },

    bulkSoftDelete(ids) {
      return ids.map((id) => this.softDelete(id)).filter(Boolean);
    },

    bulkArchive(ids) {
      return ids.map((id) => this.archive(id)).filter(Boolean);
    },

    bulkRestore(ids) {
      return ids.map((id) => this.restore(id)).filter(Boolean);
    },

    getAuditLog(entityId) {
      const { auditLog } = getStoreData();
      if (!entityId) return auditLog || [];
      return (auditLog || []).filter((e) => e.entityId === entityId);
    },

    reset(seedOverride) {
      const items = (seedOverride || seedItems).map((s) => withAuditFields({ ...s }, true));
      persist(items, []);
      return items;
    },
  };
}

export function getEntityStore(entityKey) {
  return stores.get(entityKey) ?? null;
}

export function registerEntityStore(entityKey, seedItems, options) {
  if (!stores.has(entityKey)) {
    stores.set(entityKey, createEntityStore(entityKey, seedItems, options));
  }
  return stores.get(entityKey);
}
