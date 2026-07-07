'use client';

import { Badge } from '@/components/ui/Badge';

const VARIANTS = {
  active: 'default',
  published: 'default',
  confirmed: 'default',
  completed: 'secondary',
  pending: 'outline',
  draft: 'outline',
  inactive: 'outline',
  archived: 'secondary',
  deleted: 'destructive',
  waiting: 'outline',
  promoted: 'default',
  final: 'default',
  'checked-in': 'default',
  'no-show': 'destructive',
  paid: 'default',
  delivered: 'secondary',
  revoked: 'destructive',
};

export function CrudStatusBadge({ status }) {
  if (!status) return null;
  const label = String(status).replace(/_/g, ' ');
  return (
    <Badge variant={VARIANTS[status] || 'outline'} className="capitalize">
      {label}
    </Badge>
  );
}
