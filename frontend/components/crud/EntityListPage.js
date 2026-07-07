'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Plus, Archive, Trash2, RotateCcw, Copy, MoreHorizontal } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { PageStates } from '@/components/shared/PageStates';
import { DataTable } from '@/components/ui/DataTable';
import { SearchInput } from '@/components/ui/SearchInput';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Card, CardContent } from '@/components/ui/Card';
import { Checkbox } from '@/components/ui/Checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { CrudStatusBadge } from './StatusBadge';
import {
  DeleteConfirmDialog, ArchiveConfirmDialog, RestoreConfirmDialog,
} from './ConfirmDialogs';
import { useEntityCrud } from '@/hooks/useEntityCrud';
import { getEntityConfig } from '@/lib/crud/entityRegistry';
import { cn } from '@/lib/utils/cn';

function buildColumns(config, router, basePath) {
  return config.columns.map((col) => {
    if (col.type === 'status') {
      return { ...col, render: (r) => <CrudStatusBadge status={r.status || r.deletedAt ? 'deleted' : r.archivedAt ? 'archived' : r.status} /> };
    }
    if (col.render === 'join') {
      return { ...col, render: (r) => (Array.isArray(r[col.key]) ? r[col.key].join(', ') : r[col.key]) };
    }
    if (col.truncate) {
      return { ...col, render: (r) => {
        const v = String(r[col.key] ?? '');
        return v.length > 60 ? `${v.slice(0, 60)}…` : v;
      } };
    }
    return col;
  });
}

function MobileCard({ item, config, selected, onSelect, onClick }) {
  const name = item[config.nameField] || item[config.titleField] || item.id;
  return (
    <Card className={cn('cursor-pointer transition-colors hover:bg-muted/30', selected && 'ring-2 ring-primary')}>
      <CardContent className="flex items-start gap-3 p-4" onClick={onClick}>
        <Checkbox checked={selected} onCheckedChange={onSelect} onClick={(e) => e.stopPropagation()} />
        <div className="flex-1 min-w-0">
          <p className="font-medium truncate">{name}</p>
          <p className="text-sm text-muted-foreground">{item.status || 'active'}</p>
        </div>
        <CrudStatusBadge status={item.status} />
      </CardContent>
    </Card>
  );
}

export function EntityListPage({ entityKey, archivedOnly = false }) {
  const config = getEntityConfig(entityKey);
  const router = useRouter();
  const { items, loading, error, refresh, softDelete, archive, restore, duplicate } = useEntityCrud(entityKey, {
    archivedView: archivedOnly,
  });

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState([]);
  const [confirm, setConfirm] = useState(null);
  const pageSize = 10;

  const filtered = useMemo(() => {
    let result = items;
    if (filter !== 'all' && config.filterKey) {
      result = result.filter((r) => String(r[config.filterKey]) === filter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      const keys = config.searchKeys || [];
      result = result.filter((r) => keys.some((k) => String(r[k] ?? '').toLowerCase().includes(q)));
    }
    return result;
  }, [items, filter, search, config]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);
  const columns = buildColumns(config, router, config.basePath);

  const toggleSelect = (id) => {
    setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const toggleAll = () => {
    setSelected(selected.length === paginated.length ? [] : paginated.map((r) => r.id));
  };

  const handleBulk = async (action) => {
    for (const id of selected) {
      if (action === 'delete') await softDelete(id);
      if (action === 'archive') await archive(id);
      if (action === 'restore') await restore(id);
    }
    setSelected([]);
    refresh();
  };

  const colsWithSelect = [
    {
      key: '_select',
      header: <Checkbox checked={paginated.length > 0 && selected.length === paginated.length} onCheckedChange={toggleAll} />,
      render: (r) => <Checkbox checked={selected.includes(r.id)} onCheckedChange={() => toggleSelect(r.id)} onClick={(e) => e.stopPropagation()} />,
    },
    ...columns,
    {
      key: '_actions',
      header: '',
      render: (r) => (
        <div className="flex gap-1" onClick={(e) => e.stopPropagation()}>
          {config.canDuplicate && (
            <Button size="icon" variant="ghost" title="Duplicate" onClick={() => { duplicate(r.id); refresh(); }}>
              <Copy className="h-4 w-4" />
            </Button>
          )}
          <Button size="icon" variant="ghost" title="Archive" onClick={() => setConfirm({ type: 'archive', id: r.id })}>
            <Archive className="h-4 w-4" />
          </Button>
          <Button size="icon" variant="ghost" title="Delete" onClick={() => setConfirm({ type: 'delete', id: r.id })}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  const goDetail = (r) => router.push(`${config.basePath}/${r.id}`);

  if (!config) return <p className="text-muted-foreground">Unknown entity: {entityKey}</p>;

  return (
    <div>
      <PageHeader
        title={archivedOnly ? `Archived ${config.labelPlural}` : config.labelPlural}
        description={config.description}
        actions={!archivedOnly && (
          <Button asChild>
            <Link href={`${config.basePath}/new`}><Plus className="mr-2 h-4 w-4" />Add {config.label}</Link>
          </Button>
        )}
      />

      {!archivedOnly && (
        <Tabs defaultValue="active" className="mb-4">
          <TabsList>
            <TabsTrigger value="active" onClick={() => router.push(config.basePath)}>Active</TabsTrigger>
            <TabsTrigger value="archived" onClick={() => router.push(`${config.basePath}/archived`)}>Archived / Deleted</TabsTrigger>
          </TabsList>
        </Tabs>
      )}

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-2 sm:flex-row">
          <SearchInput value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder={`Search ${config.labelPlural.toLowerCase()}...`} className="sm:max-w-xs" />
          {config.filterOptions?.length > 0 && (
            <Select value={filter} onValueChange={(v) => { setFilter(v); setPage(1); }} options={[{ value: 'all', label: 'All' }, ...config.filterOptions]} className="sm:w-40" />
          )}
        </div>
        {selected.length > 0 && (
          <div className="flex gap-2">
            {archivedOnly ? (
              <Button size="sm" variant="outline" onClick={() => handleBulk('restore')}><RotateCcw className="mr-1 h-4 w-4" />Restore ({selected.length})</Button>
            ) : (
              <>
                <Button size="sm" variant="outline" onClick={() => handleBulk('archive')}><Archive className="mr-1 h-4 w-4" />Archive ({selected.length})</Button>
                <Button size="sm" variant="destructive" onClick={() => handleBulk('delete')}><Trash2 className="mr-1 h-4 w-4" />Delete ({selected.length})</Button>
              </>
            )}
          </div>
        )}
      </div>

      <PageStates isLoading={loading} error={error} isEmpty={!filtered.length} emptyTitle={`No ${config.labelPlural.toLowerCase()}`} emptyDescription={archivedOnly ? 'No archived records.' : `Add your first ${config.label.toLowerCase()}.`}>
        <div className="hidden md:block">
          <DataTable columns={colsWithSelect} data={paginated} onRowClick={goDetail} />
        </div>
        <div className="space-y-3 md:hidden">
          {paginated.map((item) => (
            <MobileCard key={item.id} item={item} config={config} selected={selected.includes(item.id)} onSelect={() => toggleSelect(item.id)} onClick={() => goDetail(item)} />
          ))}
        </div>
        {filtered.length > pageSize && (
          <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
            <p className="text-sm text-muted-foreground">{(page - 1) * pageSize + 1}–{Math.min(page * pageSize, filtered.length)} of {filtered.length}</p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Previous</Button>
              <Button variant="outline" size="sm" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>Next</Button>
            </div>
          </div>
        )}
      </PageStates>

      <DeleteConfirmDialog
        open={confirm?.type === 'delete'}
        onOpenChange={() => setConfirm(null)}
        onConfirm={async () => { await softDelete(confirm.id); setConfirm(null); refresh(); }}
      />
      <ArchiveConfirmDialog
        open={confirm?.type === 'archive'}
        onOpenChange={() => setConfirm(null)}
        onConfirm={async () => { await archive(confirm.id); setConfirm(null); refresh(); }}
      />
    </div>
  );
}
