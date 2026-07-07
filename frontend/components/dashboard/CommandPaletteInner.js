'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Modal } from '@/components/ui/Modal';
import { SearchInput } from '@/components/ui/SearchInput';
import { COMMAND_PALETTE_COMMANDS } from '@/constants/navigation';
import { useKeyboardShortcut } from '@/hooks/useKeyboardShortcut';
import { cn } from '@/lib/utils/cn';

export function CommandPaletteInner() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const router = useRouter();

  useKeyboardShortcut(['mod', 'k'], () => setOpen(true));

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    if (!q) return COMMAND_PALETTE_COMMANDS;
    return COMMAND_PALETTE_COMMANDS.filter((cmd) => cmd.label.toLowerCase().includes(q));
  }, [query]);

  const groups = useMemo(() => {
    const map = {};
    filtered.forEach((cmd) => {
      if (!map[cmd.group]) map[cmd.group] = [];
      map[cmd.group].push(cmd);
    });
    return map;
  }, [filtered]);

  const runCommand = (cmd) => {
    setOpen(false);
    setQuery('');
    router.push(cmd.href);
  };

  return (
    <Modal open={open} onClose={() => setOpen(false)} title="Command Palette" size="md">
      <SearchInput
        placeholder="Type a command or search..."
        aria-label="Command palette search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoFocus
      />
      <div className="mt-4 max-h-72 overflow-y-auto" role="listbox" aria-label="Commands">
        {Object.entries(groups).map(([group, commands]) => (
          <div key={group} className="mb-2">
            <p className="px-1 py-1 text-xs font-medium text-muted-foreground">{group}</p>
            {commands.map((cmd) => (
              <button
                key={cmd.id}
                type="button"
                role="option"
                className={cn(
                  'flex w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-muted',
                )}
                onClick={() => runCommand(cmd)}
              >
                {cmd.label}
              </button>
            ))}
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="py-4 text-center text-sm text-muted-foreground">No commands found</p>
        )}
      </div>
      <p className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">
        Press Ctrl+K to open
      </p>
    </Modal>
  );
}
