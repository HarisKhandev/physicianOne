/**
 * Hybrid Slot Management — demo seed data generator
 * Run: node scripts/generate-slots-demo-data.js
 */
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, '..', 'content', 'practice', 'slots.json');

const HOSPITALS = [
  { id: 'hos-001', name: 'Hameed Latif Hospital', fee: 3500 },
  { id: 'hos-002', name: 'Mid City Hospital', fee: 3000 },
  { id: 'hos-003', name: 'Niazi Medical Center', fee: 2800 },
];

const CLINICS = {
  'hos-001': ['cln-001', 'cln-002'],
  'hos-002': ['cln-003'],
  'hos-003': ['cln-004'],
};

const TYPES = {
  'hos-001': 'ct-001',
  'hos-002': 'ct-001',
  'hos-003': 'ct-003',
};

const MORNING = ['09:00', '09:25', '09:50', '10:15', '10:40', '11:05', '11:30', '12:00', '12:25'];
const EVENING = ['16:00', '16:25', '16:50', '17:15', '17:40', '18:05', '18:30', '19:00', '19:25'];

const STATUSES = ['available', 'available', 'available', 'booked', 'blocked', 'full', 'cancelled'];

function addMins(t, m) {
  const [h, min] = t.split(':').map(Number);
  const total = h * 60 + min + m;
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

function dateOffset(days) {
  const d = new Date('2026-06-29');
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

const items = [];
let idx = 1;

for (const hos of HOSPITALS) {
  const clinicId = CLINICS[hos.id][0];
  const typeId = TYPES[hos.id];
  const times = [...MORNING, ...EVENING];

  for (let day = -2; day <= 7; day++) {
    const date = dateOffset(day);
    const dayTimes = times.slice(0, 6 + (idx % 4));
    for (let i = 0; i < dayTimes.length; i++) {
      const start = dayTimes[i];
      const end = addMins(start, 20);
      const status = day < 0 ? 'disabled' : STATUSES[(idx + i) % STATUSES.length];
      const bookedCount = status === 'booked' ? 1 : status === 'full' ? 1 : 0;
      const source = i % 3 === 0 ? 'manual' : i % 3 === 1 ? 'bulk' : 'auto';
      items.push({
        id: `slot-${String(idx).padStart(4, '0')}`,
        hospitalId: hos.id,
        clinicId,
        consultationTypeId: typeId,
        date,
        startTime: start,
        endTime: end,
        duration: 20,
        feePKR: hos.fee,
        maxPatients: status === 'full' ? 1 : 2,
        bookedCount,
        waitingCount: status === 'full' ? 2 : 0,
        status,
        source,
        notes: status === 'blocked' ? 'Prayer break overlap' : '',
        patientName: status === 'booked' ? `Patient ${idx % 20}` : null,
        appointmentId: status === 'booked' ? `apt-pr-${String(idx % 30).padStart(3, '0')}` : null,
        createdBy: 'Dr. Mohsin Masud',
        createdAt: '2026-06-28T10:00:00.000Z',
      });
      idx += 1;
    }
  }
}

fs.writeFileSync(OUT, JSON.stringify({ items }, null, 2) + '\n', 'utf8');
console.log(`Wrote ${items.length} slots to ${OUT}`);
