'use client';

import dynamic from 'next/dynamic';

const CommandPaletteInner = dynamic(
  () => import('./CommandPaletteInner').then((m) => m.CommandPaletteInner),
  { ssr: false },
);

export function CommandPalette() {
  return <CommandPaletteInner />;
}
