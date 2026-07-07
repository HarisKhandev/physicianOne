'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { BookOpen, PlayCircle, Trophy, Award, HelpCircle } from 'lucide-react';
import {
  PageHeader,
  DataTableWithToolbar,
  DetailPageLayout,
  StatusBadge,
  StatsGrid,
} from '@/components/shared';
import { PageSuccess } from '@/components/shared/PageStates';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Progress } from '@/components/ui/Progress';
import { RadioGroup, Radio } from '@/components/ui/Radio';
import { Textarea } from '@/components/ui/Textarea';
import { fetchStudentDashboard } from '@/services/studentService';
import {
  getStudentCourses,
  getStudentCourseById,
  getStudentLectures,
  getStudentLectureById,
  getStudentAssignments,
  getStudentAssignmentById,
  getStudentMcqs,
  getStudentMcqResults,
  getStudentMcqBankMeta,
  getStudentLeaderboard,
  getStudentCertificates,
  STUDENT_ANNOUNCEMENTS,
  STUDENT_DOWNLOADS,
  STUDENT_BOOKMARKS,
  STUDENT_PROFILE,
} from '@/lib/content/student';

export function StudentDashboard() {
  const [data, setData] = useState(null);
  useEffect(() => { fetchStudentDashboard().then(setData); }, []);
  if (!data) return null;

  return (
    <div className="space-y-8">
      <PageHeader title={`Welcome, ${data.profile.name.split(' ')[0]}`} description={data.profile.batch} />
      <StatsGrid columns={3} stats={[
        { title: 'Courses Enrolled', value: data.profile.coursesEnrolled, icon: BookOpen, accent: 'primary' },
        { title: 'Pending Assignments', value: data.pendingAssignments.length, icon: HelpCircle, accent: 'warning' },
        { title: 'Average Score', value: `${data.profile.averageScore}%`, icon: Trophy, accent: 'success' },
      ]} />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {data.courses.map((c) => (
          <Link key={c.id} href={`/student/courses/${c.id}`}>
            <Card variant="glass" hover="lift" className="group h-full">
              <CardContent className="pt-6">
                <Badge variant="outline">{c.code}</Badge>
                <h3 className="mt-3 font-display text-lg font-semibold group-hover:text-primary">{c.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{c.instructor}</p>
                <Progress value={c.progress} className="mt-5" />
                <p className="mt-2 text-xs font-medium text-muted-foreground">{c.progress}% complete</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function StudentCourses() {
  const router = useRouter();
  const courses = getStudentCourses();
  const columns = [
    { key: 'title', header: 'Course', sortable: true },
    { key: 'code', header: 'Code', sortable: true },
    { key: 'progress', header: 'Progress', render: (r) => `${r.progress}%` },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status === 'active' ? 'confirmed' : 'completed'} /> },
  ];
  return (
    <div>
      <PageHeader title="My Courses" description="Enrolled curriculum and progress." />
      <DataTableWithToolbar columns={columns} data={courses} searchKeys={['title', 'code']} onRowClick={(r) => router.push(`/student/courses/${r.id}`)} />
    </div>
  );
}

export function StudentCourseDetail({ id }) {
  const course = getStudentCourseById(id);
  if (!course) return <p className="text-muted-foreground">Course not found.</p>;
  const lectures = getStudentLectures().filter((l) => l.courseId === id);
  return (
    <DetailPageLayout
      title={course.title}
      subtitle={`${course.code} · ${course.instructor}`}
      overview={
        <div className="space-y-4">
          <Progress value={course.progress} />
          <p className="text-sm text-muted-foreground">{course.completedModules}/{course.modules} modules · {course.students} students</p>
          <div className="space-y-2">
            {lectures.map((l) => (
              <Link key={l.id} href={`/student/lectures/${l.id}`} className="flex justify-between rounded-lg border p-3 hover:bg-muted/50">
                <span>{l.title}</span>
                <span className="text-sm text-muted-foreground">{l.duration}</span>
              </Link>
            ))}
          </div>
        </div>
      }
    />
  );
}

export function StudentLectures() {
  const router = useRouter();
  const lectures = getStudentLectures();
  const columns = [
    { key: 'title', header: 'Lecture', sortable: true },
    { key: 'module', header: 'Module', sortable: true },
    { key: 'duration', header: 'Duration', sortable: true },
    { key: 'progress', header: 'Progress', render: (r) => `${r.progress}%` },
  ];
  return (
    <div>
      <PageHeader title="Lectures" description="Video lectures and learning materials." />
      <DataTableWithToolbar columns={columns} data={lectures} searchKeys={['title', 'module']} onRowClick={(r) => router.push(`/student/lectures/${r.id}`)} />
    </div>
  );
}

export function StudentLecturePlayer({ id }) {
  const lecture = getStudentLectureById(id);
  if (!lecture) return <p className="text-muted-foreground">Lecture not found.</p>;
  return (
    <div className="space-y-6">
      <PageHeader title={lecture.title} description={`${lecture.module} · ${lecture.duration}`} />
      <div className="aspect-video overflow-hidden rounded-xl bg-muted flex items-center justify-center">
        <PlayCircle className="h-16 w-16 text-primary" />
        <span className="sr-only">Video player placeholder</span>
      </div>
      <Progress value={lecture.progress} />
      <p className="text-sm text-muted-foreground">{lecture.progress}% watched</p>
    </div>
  );
}

export function StudentAssignments() {
  const router = useRouter();
  const assignments = getStudentAssignments();
  const columns = [
    { key: 'title', header: 'Assignment', sortable: true },
    { key: 'dueDate', header: 'Due', sortable: true },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.submitted ? 'completed' : 'pending'} /> },
    { key: 'score', header: 'Score', accessor: (r) => r.score ? `${r.score}/${r.maxScore}` : '—' },
  ];
  return (
    <div>
      <PageHeader title="Assignments" description="Coursework and submissions." />
      <DataTableWithToolbar columns={columns} data={assignments} searchKeys={['title']} onRowClick={(r) => router.push(`/student/assignments/${r.id}`)} />
    </div>
  );
}

export function StudentAssignmentDetail({ id }) {
  const [submitted, setSubmitted] = useState(false);
  const assignment = getStudentAssignmentById(id);
  if (!assignment) return <p className="text-muted-foreground">Assignment not found.</p>;
  return (
    <div className="space-y-6">
      <PageHeader title={assignment.title} description={`Due ${assignment.dueDate} · Max score: ${assignment.maxScore}`} />
      {submitted && <PageSuccess message="Assignment submitted successfully!" />}
      {assignment.submitted ? (
        <Card><CardContent className="pt-6"><p>Score: {assignment.score}/{assignment.maxScore}</p><p className="text-sm text-muted-foreground mt-2">Graded</p></CardContent></Card>
      ) : (
        <Card><CardContent className="space-y-4 pt-6">
          <Textarea label="Your submission" rows={8} placeholder="Enter your analysis..." />
          <Button onClick={() => setSubmitted(true)}>Submit Assignment</Button>
        </CardContent></Card>
      )}
    </div>
  );
}

export function StudentMcqHub() {
  const bank = getStudentMcqBankMeta();
  return (
    <div>
      <PageHeader title="MCQ Hub" description={`Practice and exam assessments — ${bank.total} questions across ${bank.topics.length} topics.`} />
      <div className="grid gap-4 sm:grid-cols-3">
        <Card><CardContent className="pt-6 text-center">
          <HelpCircle className="mx-auto h-10 w-10 text-primary" />
          <h3 className="mt-4 font-semibold">Practice Mode</h3>
          <p className="text-sm text-muted-foreground">Untimed review with instant feedback</p>
          <Button className="mt-4" asChild><Link href="/student/mcqs/practice">Start Practice</Link></Button>
        </CardContent></Card>
        <Card><CardContent className="pt-6 text-center">
          <Trophy className="mx-auto h-10 w-10 text-warning" />
          <h3 className="mt-4 font-semibold">Exam Mode</h3>
          <p className="text-sm text-muted-foreground">Timed assessment with scoring</p>
          <Button className="mt-4" variant="outline" asChild><Link href="/student/mcqs/exam">Take Exam</Link></Button>
        </CardContent></Card>
        <Card><CardContent className="pt-6 text-center">
          <Award className="mx-auto h-10 w-10 text-success" />
          <h3 className="mt-4 font-semibold">Results</h3>
          <p className="text-sm text-muted-foreground">View past exam scores</p>
          <Button className="mt-4" variant="ghost" asChild><Link href="/student/mcqs/results">View Results</Link></Button>
        </CardContent></Card>
      </div>
    </div>
  );
}

export function StudentMcqPractice() {
  const mcqs = getStudentMcqs({ limit: 20 });
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const q = mcqs[index];

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader title="Practice Mode" description={`Question ${index + 1} of ${mcqs.length}`} />
      <Card><CardContent className="space-y-4 pt-6">
        <Badge>{q.category}</Badge>
        <p className="text-lg font-medium">{q.question}</p>
        <RadioGroup value={selected} onValueChange={setSelected}>
          {q.options.map((opt, i) => (
            <Radio key={opt} value={String(i)} label={opt} />
          ))}
        </RadioGroup>
        {showAnswer && <p className={selected === String(q.correctIndex) ? 'text-success' : 'text-destructive'}>{selected === String(q.correctIndex) ? 'Correct!' : `Incorrect. Answer: ${q.options[q.correctIndex]}`}</p>}
        <div className="flex gap-2">
          <Button onClick={() => setShowAnswer(true)}>Check Answer</Button>
          {index < mcqs.length - 1 && <Button variant="outline" onClick={() => { setIndex((i) => i + 1); setSelected(null); setShowAnswer(false); }}>Next</Button>}
        </div>
      </CardContent></Card>
    </div>
  );
}

export function StudentMcqExam() {
  const mcqs = getStudentMcqs({ topic: 'diabetes-mellitus', limit: 10 });
  const [answers, setAnswers] = useState({});
  const [done, setDone] = useState(false);
  const score = done ? Object.entries(answers).filter(([i, a]) => mcqs[Number(i)].correctIndex === Number(a)).length : 0;

  if (done) return <PageSuccess message={`Exam complete! Score: ${score}/${mcqs.length}`} />;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader title="Exam Mode" description="Timed assessment — 30 minutes" />
      {mcqs.map((q, qi) => (
        <Card key={q.id}><CardContent className="space-y-3 pt-6">
          <p className="font-medium">{qi + 1}. {q.question}</p>
          <RadioGroup value={answers[qi]} onValueChange={(v) => setAnswers({ ...answers, [qi]: v })}>
            {q.options.map((opt, i) => <Radio key={opt} value={String(i)} label={opt} />)}
          </RadioGroup>
        </CardContent></Card>
      ))}
      <Button onClick={() => setDone(true)}>Submit Exam</Button>
    </div>
  );
}

export function StudentMcqResults() {
  const results = getStudentMcqResults();
  const columns = [
    { key: 'exam', header: 'Exam', sortable: true },
    { key: 'score', header: 'Score', render: (r) => `${r.score}/${r.total}` },
    { key: 'date', header: 'Date', sortable: true },
    { key: 'passed', header: 'Result', render: (r) => <StatusBadge status={r.passed ? 'completed' : 'no-show'} /> },
  ];
  return (
    <div>
      <PageHeader title="MCQ Results" description="Past exam performance." />
      <DataTableWithToolbar columns={columns} data={results} searchKeys={['exam']} />
    </div>
  );
}

export function StudentLeaderboard() {
  const board = getStudentLeaderboard();
  return (
    <div>
      <PageHeader title="Leaderboard" description="Top performers in your cohort." />
      <div className="space-y-2">
        {board.map((entry) => (
          <div key={entry.rank} className={`flex items-center gap-4 rounded-lg border p-4 ${entry.isCurrentUser ? 'border-primary bg-primary/5' : ''}`}>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-muted font-bold">{entry.rank}</span>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold">{entry.avatar}</div>
            <div className="flex-1"><p className="font-medium">{entry.name}</p><p className="text-sm text-muted-foreground">{entry.coursesCompleted} courses</p></div>
            <span className="font-semibold text-primary">{entry.score} pts</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StudentCertificates() {
  const certs = getStudentCertificates();
  return (
    <div>
      <PageHeader title="Certificates" description="Earned credentials and completions." />
      <div className="grid gap-4 sm:grid-cols-2">
        {certs.map((c) => (
          <Card key={c.id} className="glass-card"><CardContent className="pt-6">
            <Award className="h-8 w-8 text-primary" />
            <h3 className="mt-4 font-semibold">{c.title}</h3>
            <p className="text-sm text-muted-foreground">Issued {c.issuedDate}</p>
            <p className="mt-2 text-xs text-muted-foreground">ID: {c.credentialId}</p>
            <Button variant="outline" size="sm" className="mt-4">Download</Button>
          </CardContent></Card>
        ))}
      </div>
    </div>
  );
}

export function StudentAnnouncements() {
  return (
    <div>
      <PageHeader title="Announcements" description="Course updates and notices." />
      <div className="space-y-3">
        {STUDENT_ANNOUNCEMENTS.map((a) => (
          <Card key={a.id}><CardContent className="flex justify-between pt-6">
            <div><p className="font-medium">{a.title}</p><p className="text-sm text-muted-foreground">{a.date}</p></div>
            <Badge variant={a.priority === 'high' ? 'destructive' : 'outline'}>{a.priority}</Badge>
          </CardContent></Card>
        ))}
      </div>
    </div>
  );
}

export function StudentDownloads() {
  return (
    <div>
      <PageHeader title="Downloads" description="Course materials and resources." />
      <DataTableWithToolbar
        columns={[
          { key: 'title', header: 'File', sortable: true },
          { key: 'type', header: 'Type', sortable: true },
          { key: 'size', header: 'Size', sortable: true },
        ]}
        data={STUDENT_DOWNLOADS}
        searchKeys={['title']}
      />
    </div>
  );
}

export function StudentBookmarks() {
  return (
    <div>
      <PageHeader title="Bookmarks" description="Saved lectures and assignments." />
      <div className="space-y-2">
        {STUDENT_BOOKMARKS.map((b) => (
          <Link key={b.id} href={b.href} className="flex justify-between rounded-lg border p-4 hover:bg-muted/50">
            <span className="font-medium">{b.title}</span>
            <Badge variant="outline">{b.type}</Badge>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function StudentProfile() {
  const p = STUDENT_PROFILE;
  return (
    <div>
      <PageHeader title="Profile" description="Your student identity." />
      <Card><CardContent className="grid gap-4 pt-6 sm:grid-cols-2">
        <div><p className="text-sm text-muted-foreground">Name</p><p className="font-medium">{p.name}</p></div>
        <div><p className="text-sm text-muted-foreground">Batch</p><p className="font-medium">{p.batch}</p></div>
        <div><p className="text-sm text-muted-foreground">Institution</p><p className="font-medium">{p.institution}</p></div>
        <div><p className="text-sm text-muted-foreground">Average Score</p><p className="font-medium">{p.averageScore}%</p></div>
      </CardContent></Card>
    </div>
  );
}
