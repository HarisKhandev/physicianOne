'use client';

import { Stethoscope, GraduationCap, UserRound } from 'lucide-react';
import { ROLES, ROLE_LABELS } from '@/lib/auth/constants';
import { cn } from '@/lib/utils/cn';

const roleConfig = [
  {
    value: ROLES.DOCTOR,
    label: ROLE_LABELS[ROLES.DOCTOR],
    description: 'Medical professionals',
    icon: Stethoscope,
  },
  {
    value: ROLES.PATIENT,
    label: ROLE_LABELS[ROLES.PATIENT],
    description: 'Patients & caregivers',
    icon: UserRound,
  },
  {
    value: ROLES.STUDENT,
    label: ROLE_LABELS[ROLES.STUDENT],
    description: 'Medical students',
    icon: GraduationCap,
  },
];

export function RoleSelector({ value, onChange, className }) {
  return (
    <div className={cn('grid gap-3 sm:grid-cols-3', className)} role="radiogroup" aria-label="Select role">
      {roleConfig.map(({ value: roleValue, label, description, icon: Icon }) => {
        const selected = value === roleValue;
        return (
          <button
            key={roleValue}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(roleValue)}
            className={cn(
              'flex flex-col items-center gap-2 rounded-xl border p-4 text-center transition-all',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              selected
                ? 'border-primary bg-primary/5 shadow-sm'
                : 'border-border bg-background/50 hover:border-primary/40',
            )}
          >
            <Icon className={cn('h-6 w-6', selected ? 'text-primary' : 'text-muted-foreground')} />
            <div>
              <p className="text-sm font-medium">{label}</p>
              <p className="text-xs text-muted-foreground">{description}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
