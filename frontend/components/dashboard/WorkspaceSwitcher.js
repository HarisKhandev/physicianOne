'use client';

import { useState } from 'react';
import { Building2, Check, ChevronsUpDown } from 'lucide-react';
import { WORKSPACES } from '@/constants/navigation';
import { Button } from '@/components/ui/Button';
import { Dropdown, DropdownItem } from '@/components/ui/Dropdown';

export function WorkspaceSwitcher() {
  const [workspace, setWorkspace] = useState(WORKSPACES[0]);

  return (
    <Dropdown
      label="Switch workspace"
      align="end"
      trigger={
        <Button variant="outline" size="sm" className="hidden gap-2 lg:inline-flex">
          <Building2 className="h-4 w-4 text-muted-foreground" />
          <span className="max-w-[8rem] truncate">{workspace.label}</span>
          <ChevronsUpDown className="h-3 w-3 text-muted-foreground" />
        </Button>
      }
    >
      <p className="px-3 py-1.5 text-xs font-medium text-muted-foreground">Workspaces</p>
      {WORKSPACES.map((ws) => (
        <DropdownItem key={ws.id} onClick={() => setWorkspace(ws)}>
          <span className="flex items-center gap-2">
            {workspace.id === ws.id ? <Check className="h-4 w-4" /> : <span className="w-4" />}
            {ws.label}
          </span>
        </DropdownItem>
      ))}
    </Dropdown>
  );
}
