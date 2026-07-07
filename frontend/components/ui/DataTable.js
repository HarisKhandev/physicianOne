'use client';

import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { EmptyState } from './EmptyState';
import { LoadingState } from './LoadingState';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './Table';

function SortIcon({ direction }) {
  if (direction === 'asc') return <ArrowUp className="ml-1 h-3.5 w-3.5" aria-hidden="true" />;
  if (direction === 'desc') return <ArrowDown className="ml-1 h-3.5 w-3.5" aria-hidden="true" />;
  return <ArrowUpDown className="ml-1 h-3.5 w-3.5 opacity-40" aria-hidden="true" />;
}

export function DataTable({
  columns = [],
  data = [],
  isLoading = false,
  emptyTitle = 'No records found',
  emptyDescription,
  getRowKey = (row, index) => row.id ?? index,
  className,
  onRowClick,
}) {
  const [sortKey, setSortKey] = useState(null);
  const [sortDirection, setSortDirection] = useState('asc');

  const sortedData = useMemo(() => {
    if (!sortKey) return data;

    const column = columns.find((col) => col.key === sortKey);
    if (!column) return data;

    const sorted = [...data].sort((a, b) => {
      const aVal = column.accessor ? column.accessor(a) : a[sortKey];
      const bVal = column.accessor ? column.accessor(b) : b[sortKey];

      if (aVal == null && bVal == null) return 0;
      if (aVal == null) return 1;
      if (bVal == null) return -1;

      if (typeof aVal === 'number' && typeof bVal === 'number') return aVal - bVal;
      return String(aVal).localeCompare(String(bVal));
    });

    return sortDirection === 'desc' ? sorted.reverse() : sorted;
  }, [columns, data, sortDirection, sortKey]);

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  if (isLoading) {
    return <LoadingState title="Loading table data" className={className} />;
  }

  if (!data.length) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        className={className}
      />
    );
  }

  return (
    <Table className={className}>
      <TableHeader>
        <TableRow>
          {columns.map((column) => (
            <TableHead key={column.key} className={column.headerClassName}>
              {column.sortable ? (
                <button
                  type="button"
                  className="inline-flex cursor-pointer items-center font-medium uppercase tracking-wider transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  onClick={() => handleSort(column.key)}
                  aria-sort={
                    sortKey === column.key
                      ? sortDirection === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : 'none'
                  }
                >
                  {column.header}
                  <SortIcon direction={sortKey === column.key ? sortDirection : null} />
                </button>
              ) : (
                column.header
              )}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {sortedData.map((row, rowIndex) => (
          <TableRow
            key={getRowKey(row, rowIndex)}
            data-clickable={onRowClick ? true : undefined}
            className={cn(onRowClick && 'cursor-pointer')}
            onClick={
              onRowClick
                ? (event) => {
                    if (event.target instanceof Element && event.target.closest('[data-prevent-row-click]')) {
                      return;
                    }
                    onRowClick(row, rowIndex);
                  }
                : undefined
            }
            tabIndex={onRowClick ? 0 : undefined}
            onKeyDown={
              onRowClick
                ? (event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      onRowClick(row, rowIndex);
                    }
                  }
                : undefined
            }
          >
            {columns.map((column) => (
              <TableCell key={column.key} className={column.cellClassName}>
                {column.render
                  ? column.render(row, rowIndex)
                  : column.accessor
                    ? column.accessor(row)
                    : row[column.key]}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
