'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Timeline } from '@/components/ui/Timeline';
import { cn } from '@/lib/utils/cn';

export function AuditTrail({ entries = [], title = 'Audit Log', className }) {
  const items = entries.map((e) => ({
    id: e.id,
    title: e.summary || e.action,
    time: new Date(e.timestamp).toLocaleString('en-PK', { timeZone: 'Asia/Karachi' }),
    description: e.actor ? `By ${e.actor}` : undefined,
  }));

  return (
    <Card className={cn(className)}>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {items.length > 0 ? (
          <Timeline items={items} />
        ) : (
          <p className="text-sm text-muted-foreground">No audit entries recorded.</p>
        )}
      </CardContent>
    </Card>
  );
}
