'use client';

import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils/cn';

export function SocialLoginButtons({ className }) {
  return (
    <div className={cn('grid grid-cols-2 gap-3', className)}>
      <Button type="button" variant="secondary" disabled title="Coming soon">
        Google
      </Button>
      <Button type="button" variant="secondary" disabled title="Coming soon">
        Apple
      </Button>
    </div>
  );
}
