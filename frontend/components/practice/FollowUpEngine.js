'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { getFollowUpSuggestions } from '@/services/practiceService';
import { formatPKTDate } from '@/lib/practice/calendarUtils';

export function FollowUpEngine({ lastVisitDate, hospitalId, consultationTypeId }) {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFollowUpSuggestions(lastVisitDate, hospitalId, consultationTypeId)
      .then(setSuggestions)
      .finally(() => setLoading(false));
  }, [lastVisitDate, hospitalId, consultationTypeId]);

  if (loading) return <Skeleton className="h-40" />;

  return (
    <Card variant="glass">
      <CardHeader>
        <CardTitle className="text-base">Follow-up Suggestions</CardTitle>
        <p className="text-sm text-muted-foreground">Review dates from slot engine — last visit {formatPKTDate(lastVisitDate)}</p>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {suggestions.map((s) => (
            <div
              key={s.days}
              className={`rounded-xl border p-4 ${s.available ? 'border-emerald-500/40 bg-emerald-500/5' : 'border-border bg-muted/20 opacity-60'}`}
            >
              <p className="text-lg font-semibold">{s.days}d</p>
              <p className="text-xs text-muted-foreground">{formatPKTDate(s.targetDate, { month: true })}</p>
              <Badge variant="outline" className="mt-2">{s.available ? `${s.slots.length} slots` : 'Unavailable'}</Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
