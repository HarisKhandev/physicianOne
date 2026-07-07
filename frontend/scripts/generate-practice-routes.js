/**
 * Generate practice management route pages.
 * Run: node scripts/generate-practice-routes.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', 'app', '(doctor)', 'doctor', 'practice');

const routes = [
  { path: 'page.js', component: 'PracticeDashboard', import: 'PracticeDashboard' },
  { path: 'hospitals/page.js', component: 'PracticeHospitalsList', import: 'PracticeHospitalsList' },
  { path: 'hospitals/new/page.js', component: 'PracticeHospitalForm', import: 'PracticeHospitalForm', props: 'id="new"' },
  { path: 'hospitals/[id]/page.js', component: 'PracticeHospitalForm', import: 'PracticeHospitalForm', dynamic: true },
  { path: 'clinics/page.js', component: 'PracticeClinicsList', import: 'PracticeClinicsList' },
  { path: 'clinics/new/page.js', component: 'PracticeClinicForm', import: 'PracticeClinicForm', props: 'id="new"' },
  { path: 'clinics/[id]/page.js', component: 'PracticeClinicForm', import: 'PracticeClinicForm', dynamic: true },
  { path: 'departments/page.js', component: 'PracticeDepartmentsList', import: 'PracticeDepartmentsList' },
  { path: 'consultation-types/page.js', component: 'PracticeConsultationTypesList', import: 'PracticeConsultationTypesList' },
  { path: 'availability-rules/page.js', component: 'PracticeAvailabilityRulesList', import: 'PracticeAvailabilityRulesList' },
  { path: 'availability-rules/new/page.js', component: 'PracticeAvailabilityRuleForm', import: 'PracticeAvailabilityRuleForm', props: 'id="new"' },
  { path: 'availability-rules/[id]/page.js', component: 'PracticeAvailabilityRuleForm', import: 'PracticeAvailabilityRuleForm', dynamic: true },
  { path: 'weekly-schedule/page.js', component: 'PracticeWeeklySchedule', import: 'PracticeWeeklySchedule' },
  { path: 'calendar/page.js', component: 'PracticeCalendar', import: 'PracticeCalendar' },
  { path: 'exceptions/page.js', component: 'PracticeExceptionsList', import: 'PracticeExceptionsList' },
  { path: 'blocked-time/page.js', component: 'PracticeBlockedTimeList', import: 'PracticeBlockedTimeList' },
  { path: 'leaves/page.js', component: 'PracticeLeavesList', import: 'PracticeLeavesList' },
  { path: 'holidays/page.js', component: 'PracticeHolidaysList', import: 'PracticeHolidaysList' },
  { path: 'ramadan/page.js', component: 'PracticeRamadanPage', import: 'PracticeRamadanPage' },
  { path: 'capacity/page.js', component: 'PracticeCapacityList', import: 'PracticeCapacityList' },
  { path: 'waiting-list/page.js', component: 'PracticeWaitingList', import: 'PracticeWaitingList' },
  { path: 'appointment-engine/page.js', component: 'PracticeAppointmentEngine', import: 'PracticeAppointmentEngine' },
  { path: 'pricing/page.js', component: 'PracticePricingList', import: 'PracticePricingList' },
  { path: 'whatsapp-templates/page.js', component: 'PracticeWhatsAppTemplates', import: 'PracticeWhatsAppTemplates' },
  { path: 'notification-rules/page.js', component: 'PracticeNotificationRules', import: 'PracticeNotificationRules' },
  { path: 'analytics/page.js', component: 'PracticeAnalytics', import: 'PracticeAnalytics' },
  { path: 'settings/page.js', component: 'PracticeSettingsPage', import: 'PracticeSettingsPage' },
];

routes.forEach((route) => {
  const fullPath = path.join(ROOT, route.path);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });

  let content;
  if (route.dynamic) {
    content = `'use client';

import { use } from 'react';
import { ${route.import} } from '@/components/practice';

export default function Page({ params }) {
  const { id } = use(params);
  return <${route.component} id={id} />;
}
`;
  } else {
    content = `import { ${route.import} } from '@/components/practice';

export default function Page() {
  return <${route.component} ${route.props || ''} />;
}
`;
  }

  fs.writeFileSync(fullPath, content, 'utf8');
  console.log('Created', route.path);
});

console.log(`\n${routes.length} practice routes created.`);
