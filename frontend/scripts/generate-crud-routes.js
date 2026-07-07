/**
 * Generates thin CRUD route pages for all registered entities.
 * Run: node scripts/generate-crud-routes.js
 */
const fs = require('fs');
const path = require('path');

const APP_ROOT = path.join(__dirname, '..', 'app', '(doctor)', 'doctor');

const ROUTE_MAP = {
  hospitals: 'practice/hospitals',
  clinics: 'practice/clinics',
  departments: 'practice/departments',
  'consultation-types': 'practice/consultation-types',
  'availability-rules': 'practice/availability-rules',
  'blocked-time': 'practice/blocked-time',
  leaves: 'practice/leaves',
  holidays: 'practice/holidays',
  'capacity-rules': 'practice/capacity',
  pricing: 'practice/pricing',
  'whatsapp-templates': 'practice/whatsapp-templates',
  'notification-rules': 'practice/notification-rules',
  exceptions: 'practice/exceptions',
  announcements: 'practice/announcements',
  patients: 'patients',
  appointments: 'appointments',
  prescriptions: 'prescriptions',
  'laboratory-reports': 'laboratory-reports',
  'medical-records': 'medical-records',
  files: 'files',
  articles: 'articles',
  'research-publications': 'research-publications',
  'educational-videos': 'educational-videos',
  'education-courses': 'education/courses',
  'education-lectures': 'education/lectures',
  'education-assignments': 'education/assignments',
  'education-mcqs': 'education/mcqs',
  'education-certificates': 'education/certificates',
};

function write(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, 'utf8');
}

for (const [entityKey, routePath] of Object.entries(ROUTE_MAP)) {
  const base = path.join(APP_ROOT, routePath);

  write(
    path.join(base, 'page.js'),
    `import { EntityListRoute } from '@/components/crud';

export default function Page() {
  return <EntityListRoute entityKey="${entityKey}" />;
}
`,
  );

  write(
    path.join(base, 'new', 'page.js'),
    `import { EntityFormRoute } from '@/components/crud';

export default function Page() {
  return <EntityFormRoute entityKey="${entityKey}" id="new" />;
}
`,
  );

  write(
    path.join(base, 'archived', 'page.js'),
    `import { EntityArchivedRoute } from '@/components/crud';

export default function Page() {
  return <EntityArchivedRoute entityKey="${entityKey}" />;
}
`,
  );

  write(
    path.join(base, '[id]', 'page.js'),
    `import { EntityDetailRoute } from '@/components/crud';

export default async function Page({ params }) {
  const { id } = await params;
  return <EntityDetailRoute entityKey="${entityKey}" id={id} />;
}
`,
  );

  write(
    path.join(base, '[id]', 'edit', 'page.js'),
    `import { EntityFormRoute } from '@/components/crud';

export default async function Page({ params }) {
  const { id } = await params;
  return <EntityFormRoute entityKey="${entityKey}" id={id} />;
}
`,
  );
}

console.log(`Generated CRUD routes for ${Object.keys(ROUTE_MAP).length} entities.`);
