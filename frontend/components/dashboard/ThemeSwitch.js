'use client';

import { Moon, Sun } from 'lucide-react';
import { useThemeContext } from '@/components/providers/ThemeProvider';
import { Button } from '@/components/ui/Button';

export function ThemeSwitch() {
  const { resolvedTheme, toggleTheme } = useThemeContext();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={resolvedTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {resolvedTheme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </Button>
  );
}
