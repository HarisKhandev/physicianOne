'use client';

import { PageHeader } from '@/components/shared';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { getDoctorAnalytics } from '@/lib/content/doctor';

export default function AcademyResultsPage() {
  const { overview, studentPerformance } = getDoctorAnalytics();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Assessment Results"
        description="Student MCQ and assignment performance from Medical Academy."
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader><CardTitle className="text-sm font-medium text-muted-foreground">Students Enrolled</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-semibold">{overview.studentsEnrolled}</p></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-sm font-medium text-muted-foreground">Average Score</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-semibold">{overview.studentAvgScore}%</p></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-sm font-medium text-muted-foreground">Lecture Attendance</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-semibold">{overview.lectureAttendance}%</p></CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader><CardTitle className="text-base">Monthly Performance Trend</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {studentPerformance.map((row) => (
            <div key={row.month} className="flex items-center justify-between rounded-lg border border-border/60 px-4 py-3">
              <span className="font-medium">{row.month}</span>
              <span className="text-muted-foreground">Avg score: {row.avgScore}%</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
