'use client';

import { cn } from '@/lib/utils/cn';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Timeline } from '@/components/ui/Timeline';
import { Button } from '@/components/ui/Button';

export function DetailPageLayout({
  title,
  subtitle,
  status,
  actions,
  overview,
  timeline = [],
  related = [],
  documents = [],
  activity = [],
  className,
}) {
  return (
    <div className={cn('space-y-6', className)}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
            {status}
          </div>
          {subtitle && <p className="mt-1 text-muted-foreground">{subtitle}</p>}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>

      <Tabs defaultValue="overview">
        <TabsList className="flex-wrap">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          {related.length > 0 && <TabsTrigger value="related">Related</TabsTrigger>}
          {documents.length > 0 && <TabsTrigger value="documents">Documents</TabsTrigger>}
          {activity.length > 0 && <TabsTrigger value="activity">Activity</TabsTrigger>}
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          {overview}
        </TabsContent>

        <TabsContent value="timeline" className="mt-6">
          <Card>
            <CardHeader><CardTitle className="text-base">Timeline</CardTitle></CardHeader>
            <CardContent>
              {timeline.length > 0 ? (
                <Timeline items={timeline} />
              ) : (
                <p className="text-sm text-muted-foreground">No timeline events recorded.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {related.length > 0 && (
          <TabsContent value="related" className="mt-6">
            <div className="grid gap-4 sm:grid-cols-2">{related}</div>
          </TabsContent>
        )}

        {documents.length > 0 && (
          <TabsContent value="documents" className="mt-6">
            <div className="space-y-2">
              {documents.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div>
                    <p className="font-medium">{doc.title}</p>
                    <p className="text-sm text-muted-foreground">{doc.date} · {doc.size || doc.type}</p>
                  </div>
                  <Button variant="outline" size="sm">Download</Button>
                </div>
              ))}
            </div>
          </TabsContent>
        )}

        {activity.length > 0 && (
          <TabsContent value="activity" className="mt-6">
            <Timeline items={activity} />
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}
