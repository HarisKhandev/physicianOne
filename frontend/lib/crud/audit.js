/**
 * Activity log helpers and status change tracking for demo CRUD.
 */

export const AUDIT_ACTIONS = {
  CREATE: 'create',
  UPDATE: 'update',
  SOFT_DELETE: 'soft_delete',
  RESTORE: 'restore',
  ARCHIVE: 'archive',
  UNARCHIVE: 'unarchive',
  DUPLICATE: 'duplicate',
  STATUS_CHANGE: 'status_change',
};

const CURRENT_ACTOR = 'Dr. Mohsin Masud';

export function createAuditEntry(action, entityType, entityId, details = {}) {
  return {
    id: `audit-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    action,
    entityType,
    entityId,
    actor: details.actor || CURRENT_ACTOR,
    timestamp: new Date().toISOString(),
    summary: details.summary || formatAuditSummary(action, entityType, details),
    changes: details.changes || null,
    metadata: details.metadata || {},
  };
}

export function formatAuditSummary(action, entityType, details = {}) {
  const label = details.label || entityType;
  const map = {
    [AUDIT_ACTIONS.CREATE]: `Created ${label}`,
    [AUDIT_ACTIONS.UPDATE]: `Updated ${label}`,
    [AUDIT_ACTIONS.SOFT_DELETE]: `Deleted ${label}`,
    [AUDIT_ACTIONS.RESTORE]: `Restored ${label}`,
    [AUDIT_ACTIONS.ARCHIVE]: `Archived ${label}`,
    [AUDIT_ACTIONS.UNARCHIVE]: `Unarchived ${label}`,
    [AUDIT_ACTIONS.DUPLICATE]: `Duplicated ${label}`,
    [AUDIT_ACTIONS.STATUS_CHANGE]: `Status changed for ${label}`,
  };
  return map[action] || `${action} on ${label}`;
}

export function createTimelineEntry(action, label, details = {}) {
  return {
    id: `tl-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title: formatAuditSummary(action, label, { label, ...details }),
    time: new Date().toLocaleString('en-PK', { timeZone: 'Asia/Karachi' }),
    dateTime: new Date().toISOString(),
    type: action,
    actor: details.actor || CURRENT_ACTOR,
    description: details.description || null,
  };
}

export function trackStatusChange(oldStatus, newStatus) {
  if (oldStatus === newStatus) return null;
  return { field: 'status', from: oldStatus, to: newStatus };
}

export function getEntityAuditLog(store, entityId) {
  return (store.auditLog || []).filter((e) => e.entityId === entityId);
}

export function getGlobalAuditLog(store, limit = 50) {
  return [...(store.auditLog || [])].sort((a, b) => b.timestamp.localeCompare(a.timestamp)).slice(0, limit);
}
