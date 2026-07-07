'use client';

import { useEffect, useState } from 'react';
import { Building2, Plane, Megaphone } from 'lucide-react';
import { PageHeader } from '@/components/shared';
import { PageSuccess } from '@/components/shared/PageStates';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Switch } from '@/components/ui/Switch';
import { Skeleton } from '@/components/ui/Skeleton';
import { getBookingDisplay, getHospitals, updateBookingDisplay } from '@/services/practiceService';
import { getHospitalTiming } from '@/lib/practice/bookingDisplay';

const EMPTY_HOSPITAL = {
  displayTiming: '',
  displayDays: '',
  onLeave: false,
  leaveStartDate: '',
  leaveEndDate: '',
  leaveMessage: '',
  importantNote: '',
};

export function DoctorBookingDisplay() {
  const [loading, setLoading] = useState(true);
  const [hospitals, setHospitals] = useState([]);
  const [display, setDisplay] = useState(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    Promise.all([getBookingDisplay(), getHospitals()]).then(([d, h]) => {
      setDisplay(d);
      setHospitals(h.filter((x) => x.status !== 'inactive' && x.status !== 'archived'));
      setLoading(false);
    });
  }, []);

  if (loading || !display) return <Skeleton className="h-96" />;

  const updateHospital = (hospitalId, field, value) => {
    const timings = [...(display.hospitalTimings || [])];
    const idx = timings.findIndex((t) => t.hospitalId === hospitalId);
    if (idx >= 0) {
      timings[idx] = { ...timings[idx], [field]: value };
    } else {
      timings.push({ hospitalId, ...EMPTY_HOSPITAL, [field]: value });
    }
    setDisplay({ ...display, hospitalTimings: timings });
    setSaved(false);
  };

  const getEntry = (hospitalId) => ({
    hospitalId,
    ...EMPTY_HOSPITAL,
    ...getHospitalTiming(display, hospitalId),
  });

  const handleSave = async () => {
    await updateBookingDisplay(display);
    setSaved(true);
  };

  return (
    <div>
      <PageHeader
        title="Patient Booking Display"
        description="Manage hospital-wise what patients see — timings, leave status, and notes. Doctor can be on leave at one hospital and on duty at another."
      />
      {saved && (
        <PageSuccess message="Booking display saved. Patients will see these updates on step 1." className="mb-4" />
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        {hospitals.map((h) => {
          const entry = getEntry(h.id);
          return (
            <Card key={h.id} variant="glass">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Building2 className="h-4 w-4 text-primary" />
                  {h.name}
                </CardTitle>
                <p className="text-sm text-muted-foreground">{h.address}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  label="Consultation hours"
                  placeholder="3:00 PM – 5:00 PM"
                  value={entry.displayTiming}
                  onChange={(e) => updateHospital(h.id, 'displayTiming', e.target.value)}
                />
                <Input
                  label="Working days"
                  placeholder="Mon–Sat"
                  value={entry.displayDays}
                  onChange={(e) => updateHospital(h.id, 'displayDays', e.target.value)}
                />

                <div className="rounded-lg border p-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Plane className="h-4 w-4 text-amber-600" />
                      <p className="text-sm font-medium">On leave at this hospital</p>
                    </div>
                    <Switch
                      checked={entry.onLeave}
                      onCheckedChange={(v) => updateHospital(h.id, 'onLeave', v)}
                    />
                  </div>
                  {entry.onLeave && (
                    <>
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        <Input
                          label="Leave starts"
                          type="date"
                          value={entry.leaveStartDate}
                          onChange={(e) => updateHospital(h.id, 'leaveStartDate', e.target.value)}
                        />
                        <Input
                          label="Leave ends"
                          type="date"
                          value={entry.leaveEndDate}
                          onChange={(e) => updateHospital(h.id, 'leaveEndDate', e.target.value)}
                        />
                      </div>
                      <Textarea
                        className="mt-3"
                        label="Leave message"
                        placeholder="e.g. Dr. Masud is on leave at Mid City until 15 July."
                        value={entry.leaveMessage}
                        onChange={(e) => updateHospital(h.id, 'leaveMessage', e.target.value)}
                      />
                    </>
                  )}
                </div>

                <Textarea
                  label="Important note / news"
                  placeholder="e.g. Ramadan timings updated, use Gate 2 entrance..."
                  value={entry.importantNote}
                  onChange={(e) => updateHospital(h.id, 'importantNote', e.target.value)}
                />
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-6 flex justify-end">
        <Button onClick={handleSave}>Save Booking Display</Button>
      </div>
    </div>
  );
}
