'use client';

import { Button } from '@/components/ui/Button';
import { useThemeContext } from '@/components/providers/ThemeProvider';
import { cn } from '@/lib/utils/cn';
import { NavigationBrand } from './Navigation';
import { Z_INDEX } from '@/constants';

export function Topbar({ className, children, showThemeToggle = true }) {
  const { resolvedTheme, toggleTheme } = useThemeContext();

  return (
    <header
      className={cn(
        'sticky top-0 flex h-16 items-center justify-between border-b border-border glass px-4 sm:px-6',
        className,
      )}
      style={{ zIndex: Z_INDEX.sticky }}
    >
      <div className="flex items-center gap-4 lg:hidden">
        <NavigationBrand />
      </div>

      <div className="hidden flex-1 lg:block">{children}</div>

      <div className="flex items-center gap-2">
        {showThemeToggle && (
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
          >
            <span aria-hidden="true">{resolvedTheme === 'dark' ? '☀' : '☾'}</span>
          </Button>
        )}
      </div>
    </header>
  );
}
