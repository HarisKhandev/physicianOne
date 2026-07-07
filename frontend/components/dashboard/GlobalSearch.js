'use client';

import { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { SearchInput } from '@/components/ui/SearchInput';

export function GlobalSearch({ open, onOpenChange }) {
  const [query, setQuery] = useState('');

  return (
    <Modal
      open={open}
      onClose={() => onOpenChange(false)}
      title="Search"
      size="md"
    >
      <SearchInput
        placeholder="Search pages, commands..."
        aria-label="Global search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoFocus
      />
      <p className="mt-4 text-sm text-muted-foreground">
        {query ? 'No results found (UI only)' : 'Start typing to search...'}
      </p>
    </Modal>
  );
}
