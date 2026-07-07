'use client';

import { EntityListPage } from './EntityListPage';
import { EntityDetailPage } from './EntityDetailPage';
import { EntityFormPage } from './EntityFormPage';

export function EntityListRoute({ entityKey, archived }) {
  return <EntityListPage entityKey={entityKey} archivedOnly={archived} />;
}

export function EntityDetailRoute({ entityKey, id }) {
  return <EntityDetailPage entityKey={entityKey} id={id} />;
}

export function EntityFormRoute({ entityKey, id }) {
  const mode = id === 'new' ? 'create' : 'edit';
  return <EntityFormPage entityKey={entityKey} id={id} mode={mode} />;
}

export function EntityArchivedRoute({ entityKey }) {
  return <EntityListPage entityKey={entityKey} archivedOnly />;
}
