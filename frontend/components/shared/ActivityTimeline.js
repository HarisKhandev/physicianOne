import { cn } from '@/lib/utils/cn';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Timeline } from '@/components/ui/Timeline';

export function ActivityTimeline({ items = [], title = 'Recent Activity', className }) {
  return (
    <Card className={cn(className)}>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <Timeline items={items.map((item) => ({
          id: item.id,
          title: item.title,
          time: item.time,
          dateTime: item.dateTime,
          description: item.type ? `${item.type.charAt(0).toUpperCase()}${item.type.slice(1)}` : undefined,
        }))} />
      </CardContent>
    </Card>
  );
}
