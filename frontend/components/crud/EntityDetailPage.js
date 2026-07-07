'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Pencil, Archive, Trash2, Copy, RotateCcw } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { PageStates } from '@/components/shared/PageStates';
import { StatsGrid } from '@/components/shared/StatsGrid';
import { CrudStatusBadge } from './StatusBadge';
import { ActivityTimeline } from './ActivityTimeline';
import { AuditTrail } from './AuditTrail';
import {
  DeleteConfirmDialog, ArchiveConfirmDialog, RestoreConfirmDialog,
} from './ConfirmDialogs';
import { useEntityCrud } from '@/hooks/useEntityCrud';
import { getEntityConfig } from '@/lib/crud/entityRegistry';
import { useState } from 'react';

function OverviewFields({ item, config }) {
  const skip = new Set(['id', 'activity', 'notes', 'documents', 'createdAt', 'updatedAt', 'createdBy', 'updatedBy', 'deletedAt', 'archivedAt']);
  const entries = Object.entries(item).filter(([k, v]) => !skip.has(k) && v != null && typeof v !== 'object');
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {entries.map(([key, value]) => (
        <div key={key} className="rounded-lg border border-border p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{key.replace(/([A-Z])/g, ' $1')}</p>
          <p className="mt-1 text-sm font-medium">{String(value)}</p>
        </div>
      ))}
    </div>
  );
}

export function EntityDetailPage({ entityKey, id }) {
  const config = getEntityConfig(entityKey);
  const router = useRouter();
  const { item, loading, error, softDelete, archive, restore, duplicate, auditLog } = useEntityCrud(entityKey, { id });
  const [confirm, setConfirm] = useState(null);

  if (!config) return <p>Unknown entity</p>;

  const name = item?.[config.nameField] || item?.[config.titleField] || id;
  const isDeleted = !!item?.deletedAt;
  const isArchived = !!item?.archivedAt;

  const handleAction = async (action) => {
    if (action === 'delete') { await softDelete(id); router.push(`${config.basePath}/archived`); }
    if (action === 'archive') { await archive(id); router.push(config.basePath); }
    if (action === 'restore') { await restore(id); router.push(config.basePath); }
    if (action === 'duplicate') { const copy = await duplicate(id); router.push(`${config.basePath}/${copy.id}/edit`); }
    setConfirm(null);
  };

  return (
    <PageStates isLoading={loading} error={error} isEmpty={!item} emptyTitle="Not found" emptyDescription={`${config.label} not found.`}>
      {item && (
        <div className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-semibold tracking-tight">{name}</h1>
                <CrudStatusBadge status={isDeleted ? 'deleted' : isArchived ? 'archived' : item.status} />
              </div>
              <p className="mt-1 text-sm text-muted-foreground">ID: {item.id} · Updated {new Date(item.updatedAt).toLocaleDateString('en-PK')}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(isDeleted || isArchived) ? (
                <Button variant="outline" onClick={() => setConfirm('restore')}><RotateCcw className="mr-2 h-4 w-4" />Restore</Button>
              ) : (
                <>
                  <Button asChild><Link href={`${config.basePath}/${id}/edit`}><Pencil className="mr-2 h-4 w-4" />Edit</Link></Button>
                  {config.canDuplicate && <Button variant="outline" onClick={() => handleAction('duplicate')}><Copy className="mr-2 h-4 w-4" />Duplicate</Button>}
                  <Button variant="outline" onClick={() => setConfirm('archive')}><Archive className="mr-2 h-4 w-4" />Archive</Button>
                  <Button variant="destructive" onClick={() => setConfirm('delete')}><Trash2 className="mr-2 h-4 w-4" />Delete</Button>
                </>
              )}
            </div>
          </div>

          <Tabs defaultValue="overview">
            <TabsList className="flex-wrap">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
              <TabsTrigger value="related">Related</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="notes">Notes</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="audit">Audit Log</TabsTrigger>
              <TabsTrigger value="stats">Statistics</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-6">
              <Card><CardContent className="pt-6"><OverviewFields item={item} config={config} /></CardContent></Card>
            </TabsContent>

            <TabsContent value="timeline" className="mt-6">
              <ActivityTimeline items={item.activity || []} title="Record Timeline" />
            </TabsContent>

            <TabsContent value="related" className="mt-6">
              <Card><CardContent className="pt-6 text-sm text-muted-foreground">Related records will appear when linked entities are configured.</CardContent></Card>
            </TabsContent>

            <TabsContent value="activity" className="mt-6">
              <ActivityTimeline items={item.activity || []} />
            </TabsContent>

            <TabsContent value="notes" className="mt-6">
              <Card>
                <CardHeader><CardTitle className="text-base">Notes</CardTitle></CardHeader>
                <CardContent>
                  {(item.notes || []).length > 0 ? item.notes.map((n, i) => <p key={i} className="text-sm">{n}</p>) : <p className="text-sm text-muted-foreground">No notes yet.</p>}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="documents" className="mt-6">
              <div className="space-y-2">
                {(item.documents || []).length > 0 ? item.documents.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between rounded-lg border p-4">
                    <div><p className="font-medium">{doc.title}</p><p className="text-sm text-muted-foreground">{doc.date}</p></div>
                    <Button variant="outline" size="sm">Download</Button>
                  </div>
                )) : <p className="text-sm text-muted-foreground">No documents attached.</p>}
              </div>
            </TabsContent>

            <TabsContent value="audit" className="mt-6">
              <AuditTrail entries={auditLog} />
            </TabsContent>

            <TabsContent value="stats" className="mt-6">
              <StatsGrid stats={[
                { title: 'Created', value: new Date(item.createdAt).toLocaleDateString('en-PK'), accent: 'primary' },
                { title: 'Status', value: item.status || 'active', accent: 'secondary' },
                { title: 'Activity Events', value: (item.activity || []).length, accent: 'accent' },
              ]} columns={3} />
            </TabsContent>
          </Tabs>

          <DeleteConfirmDialog open={confirm === 'delete'} onOpenChange={() => setConfirm(null)} onConfirm={() => handleAction('delete')} />
          <ArchiveConfirmDialog open={confirm === 'archive'} onOpenChange={() => setConfirm(null)} onConfirm={() => handleAction('archive')} />
          <RestoreConfirmDialog open={confirm === 'restore'} onOpenChange={() => setConfirm(null)} onConfirm={() => handleAction('restore')} />
        </div>
      )}
    </PageStates>
  );
}
