'use client';

import { Bell } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Dropdown } from '@/components/ui/Dropdown';

export function Notifications() {
  return (
    <Dropdown
      label="Notifications"
      trigger={
        <Button variant="ghost" size="icon" aria-label="Notifications">
          <Bell className="h-5 w-5" />
        </Button>
      }
      align="end"
      menuClassName="w-80 p-4"
    >
      <p className="text-sm font-medium">Notifications</p>
      <p className="mt-4 text-center text-sm text-muted-foreground">No new notifications</p>
    </Dropdown>
  );
}
