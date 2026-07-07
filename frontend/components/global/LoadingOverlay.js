'use client';

import { Loader2 } from 'lucide-react';
import { Z_INDEX } from '@/constants';

export function LoadingOverlay({ visible, label = 'Loading...' }) {
  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm"
      style={{ zIndex: Z_INDEX.loader }}
      role="alert"
      aria-busy="true"
      aria-label={label}
    >
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-primary" aria-hidden="true" />
        <p className="text-sm text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}
