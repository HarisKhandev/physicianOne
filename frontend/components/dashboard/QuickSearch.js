'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import { SearchInput } from '@/components/ui/SearchInput';
import { Button } from '@/components/ui/Button';
import { GlobalSearch } from './GlobalSearch';

export function QuickSearch() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="relative hidden md:block">
        <SearchInput
          placeholder="Search..."
          className="w-48 lg:w-64"
          aria-label="Quick search"
          onFocus={() => setOpen(true)}
          readOnly
        />
      </div>
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        aria-label="Open search"
        onClick={() => setOpen(true)}
      >
        <Search className="h-5 w-5" />
      </Button>
      <GlobalSearch open={open} onOpenChange={setOpen} />
    </>
  );
}
