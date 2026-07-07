'use client';

import { useMemo, useState } from 'react';
import { Download, Upload } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { DataTable } from '@/components/ui/DataTable';
import { SearchInput } from '@/components/ui/SearchInput';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Badge } from '@/components/ui/Badge';

export function DataTableWithToolbar({
  columns,
  data,
  isLoading,
  searchPlaceholder = 'Search...',
  searchKeys = [],
  filterOptions = [],
  filterKey,
  emptyTitle,
  emptyDescription,
  onRowClick,
  exportLabel = 'Export',
  className,
  pageSize = 10,
}) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let result = data;

    if (filter !== 'all' && filterKey) {
      result = result.filter((row) => String(row[filterKey]) === filter);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((row) =>
        searchKeys.some((key) => String(row[key] ?? '').toLowerCase().includes(q)),
      );
    }

    return result;
  }, [data, filter, filterKey, search, searchKeys]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className={cn('space-y-4', className)}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
          <SearchInput
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder={searchPlaceholder}
            className="sm:max-w-xs"
          />
          {filterOptions.length > 0 && (
            <Select
              value={filter}
              onValueChange={(v) => { setFilter(v); setPage(1); }}
              options={[{ value: 'all', label: 'All' }, ...filterOptions]}
              className="sm:w-40"
            />
          )}
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled title="Import (coming with API)">
            <Upload className="mr-1.5 h-4 w-4" />
            Import
          </Button>
          <Button variant="outline" size="sm" disabled title="Export (coming with API)">
            <Download className="mr-1.5 h-4 w-4" />
            {exportLabel}
          </Button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={paginated}
        isLoading={isLoading}
        emptyTitle={emptyTitle}
        emptyDescription={emptyDescription}
        onRowClick={onRowClick}
      />

      {filtered.length > pageSize && (
        <div className="flex items-center justify-between border-t border-border pt-4">
          <p className="text-sm text-muted-foreground">
            Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, filtered.length)} of {filtered.length}
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
              Previous
            </Button>
            <Button variant="outline" size="sm" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export function StatusBadge({ status }) {
  const variants = {
    confirmed: 'default',
    completed: 'secondary',
    pending: 'outline',
    'checked-in': 'default',
    'no-show': 'destructive',
    paid: 'default',
    active: 'default',
    draft: 'outline',
    delivered: 'secondary',
  };
  return <Badge variant={variants[status] || 'outline'}>{status}</Badge>;
}
