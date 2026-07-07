/**
 * Async service layer wrapping entity stores — extends practiceService pattern.
 */
import { initAllEntityStores } from '@/lib/crud/entityRegistry';
import { getEntityStore } from '@/lib/crud/entityStore';

const delay = (ms = 80) => new Promise((r) => setTimeout(r, ms));

function store(entityKey) {
  if (typeof window !== 'undefined') initAllEntityStores();
  const s = getEntityStore(entityKey);
  if (!s) throw new Error(`Entity store not found: ${entityKey}`);
  return s;
}

export async function entityList(entityKey, filters = {}) {
  await delay();
  return store(entityKey).list(filters);
}

export async function entityGetById(entityKey, id) {
  await delay();
  return store(entityKey).getById(id);
}

export async function entityCreate(entityKey, data) {
  await delay(150);
  return store(entityKey).create(data);
}

export async function entityUpdate(entityKey, id, data) {
  await delay(150);
  return store(entityKey).update(id, data);
}

export async function entitySoftDelete(entityKey, id) {
  await delay(150);
  return store(entityKey).softDelete(id);
}

export async function entityRestore(entityKey, id) {
  await delay(150);
  return store(entityKey).restore(id);
}

export async function entityArchive(entityKey, id) {
  await delay(150);
  return store(entityKey).archive(id);
}

export async function entityDuplicate(entityKey, id) {
  await delay(150);
  return store(entityKey).duplicate(id);
}

export async function entityAuditLog(entityKey, id) {
  await delay(50);
  return store(entityKey).getAuditLog(id);
}
