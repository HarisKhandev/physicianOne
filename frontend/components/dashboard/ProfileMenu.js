'use client';

import { useState } from 'react';
import { LogOut, Settings, User } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Dropdown, DropdownItem } from '@/components/ui/Dropdown';
import { ConfirmationDialog } from '@/components/global/ConfirmationDialog';

export function ProfileMenu() {
  const { user, logout } = useAuth();
  const [logoutOpen, setLogoutOpen] = useState(false);

  return (
    <>
      <Dropdown
        label="Profile menu"
        align="end"
        menuClassName="min-w-[12rem]"
        trigger={
          <Button variant="ghost" size="icon" className="rounded-full" aria-label="Profile menu">
            <Avatar name={user?.name || 'Guest'} size="sm" />
          </Button>
        }
      >
        {({ close }) => (
          <>
            <div className="px-3 py-2 text-sm">
              <p className="font-medium">{user?.name || 'Guest'}</p>
              {user?.email && <p className="text-xs text-muted-foreground">{user.email}</p>}
            </div>
            <div className="my-1 h-px bg-border" role="separator" />
            <DropdownItem onClick={close}>
              <User className="mr-2 h-4 w-4" /> Profile
            </DropdownItem>
            <DropdownItem onClick={close}>
              <Settings className="mr-2 h-4 w-4" /> Settings
            </DropdownItem>
            <div className="my-1 h-px bg-border" role="separator" />
            <DropdownItem
              onClick={() => {
                close();
                setLogoutOpen(true);
              }}
            >
              <LogOut className="mr-2 h-4 w-4" /> Logout
            </DropdownItem>
          </>
        )}
      </Dropdown>

      <ConfirmationDialog
        open={logoutOpen}
        onOpenChange={setLogoutOpen}
        title="Log out?"
        description="Are you sure you want to log out of your PhysicianOne account?"
        confirmLabel="Log out"
        cancelLabel="Stay signed in"
        onConfirm={logout}
      />
    </>
  );
}
