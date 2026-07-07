'use client';

import { getPasswordStrength } from '@/lib/auth/schemas';
import { cn } from '@/lib/utils/cn';

const strengthColors = {
  weak: 'bg-red-500',
  fair: 'bg-amber-500',
  good: 'bg-blue-500',
  strong: 'bg-emerald-500',
};

const strengthLabels = {
  weak: 'Weak',
  fair: 'Fair',
  good: 'Good',
  strong: 'Strong',
};

export function PasswordStrengthMeter({ password = '' }) {
  const { score, label } = getPasswordStrength(password);
  if (!password) return null;

  return (
    <div className="space-y-1.5" aria-live="polite">
      <div className="flex gap-1">
        {[1, 2, 3, 4].map((level) => (
          <div
            key={level}
            className={cn(
              'h-1 flex-1 rounded-full bg-muted transition-colors',
              score >= level && strengthColors[label],
            )}
          />
        ))}
      </div>
      <p className="text-xs text-muted-foreground">
        Password strength:{' '}
        <span className="font-medium capitalize">{strengthLabels[label]}</span>
      </p>
    </div>
  );
}
