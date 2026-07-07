import { cn } from '@/lib/utils/cn';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { ChartPlaceholder } from '@/components/ui/ChartPlaceholder';

export function ChartCard({ title, description, children, height = 240, className }) {
  return (
    <Card variant="glass" className={cn('overflow-hidden', className)}>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        {children || (
          <ChartPlaceholder title={title} description={description} height={height} />
        )}
      </CardContent>
    </Card>
  );
}

/** Simple bar chart using CSS — no chart library needed */
export function SimpleBarChart({ data = [], valueKey = 'value', labelKey = 'label', className }) {
  const max = Math.max(...data.map((d) => d[valueKey]), 1);
  return (
    <div className={cn('space-y-4', className)}>
      {data.map((item) => (
        <div key={item[labelKey]}>
          <div className="mb-1.5 flex justify-between text-sm">
            <span className="text-muted-foreground">{item[labelKey]}</span>
            <span className="font-semibold tabular-nums">{item[valueKey]}{item.suffix || ''}</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-muted/80">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary via-primary to-accent-500 transition-all duration-700 ease-out"
              style={{ width: `${(item[valueKey] / max) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
