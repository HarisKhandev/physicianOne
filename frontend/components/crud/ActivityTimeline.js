'use client';

import { ActivityTimeline as SharedActivityTimeline } from '@/components/shared/ActivityTimeline';

export function ActivityTimeline({ items = [], title = 'Activity', className }) {
  const mapped = items.map((item) => ({
    id: item.id,
    title: item.title,
    time: item.time || item.dateTime,
    dateTime: item.dateTime,
    type: item.type || item.action,
  }));
  return <SharedActivityTimeline items={mapped} title={title} className={className} />;
}
