'use client';

import { useEffect, useMemo, useState } from 'react';
import { Plus, Save, Trash2 } from 'lucide-react';
import { PageHeader } from '@/components/shared';
import { PageSuccess } from '@/components/shared/PageStates';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { getHospitals, getConsultationTypes, saveManualSlot } from '@/services/practiceService';
import { formatPKR } from '@/lib/practice/calendarUtils';

const SESSION_PRESETS = {
  morning: { label: 'Morning', start: '09:00', end: '13:00' },
  evening: { label: 'Evening', start: '16:00', end: '20:00' },
};

const SLOT_MODES = {
  auto: {
    label: 'Auto-generate',
    description: 'Evenly spaced slots between start and end time',
  },
  manual: {
    label: 'Manual times',
    description: 'Add specific times — useful when attending hospital rounds',
  },
};

const DEFAULT_FORM = {
  hospitalId: '',
  date: new Date().toISOString().slice(0, 10),
  session: 'morning',
  mode: 'auto',
  startTime: SESSION_PRESETS.morning.start,
  endTime: SESSION_PRESETS.morning.end,
  duration: 20,
  gapMinutes: 5,
  maxPatients: 1,
  consultationTypeId: '',
  feePKR: 3500,
  manualTimes: ['09:00'],
};

function parseTime(t) {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
}

function formatTime(mins) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function buildSlot(base, startTime, duration, feePKR, maxPatients) {
  return {
    ...base,
    startTime,
    endTime: formatTime(parseTime(startTime) + duration),
    duration,
    feePKR,
    maxPatients,
    status: 'available',
  };
}

function buildAutoSlots({ hospitalId, consultationTypeId, date, startTime, endTime, duration, gapMinutes, feePKR, maxPatients }) {
  const base = { hospitalId, consultationTypeId, date };
  const slots = [];
  let current = parseTime(startTime);
  const end = parseTime(endTime);
  const step = duration + Math.max(0, gapMinutes);

  while (current + duration <= end) {
    slots.push(buildSlot(base, formatTime(current), duration, feePKR, maxPatients));
    current += step;
  }
  return slots;
}

function buildManualSlots({ hospitalId, consultationTypeId, date, manualTimes, duration, feePKR, maxPatients }) {
  const base = { hospitalId, consultationTypeId, date };
  return [...new Set(manualTimes.filter(Boolean))]
    .sort((a, b) => parseTime(a) - parseTime(b))
    .map((startTime) => buildSlot(base, startTime, duration, feePKR, maxPatients));
}

function isAutoFormValid(form) {
  return (
    !!form.hospitalId &&
    !!form.date &&
    !!form.startTime &&
    !!form.endTime &&
    form.duration >= 5 &&
    form.gapMinutes >= 0 &&
    form.maxPatients >= 1 &&
    parseTime(form.endTime) > parseTime(form.startTime)
  );
}

function isManualFormValid(form) {
  return (
    !!form.hospitalId &&
    !!form.date &&
    form.duration >= 5 &&
    form.maxPatients >= 1 &&
    form.manualTimes.some(Boolean)
  );
}

export function SimpleSlotCreator() {
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedCount, setSavedCount] = useState(0);
  const [hospitals, setHospitals] = useState([]);
  const [types, setTypes] = useState([]);
  const [form, setForm] = useState(DEFAULT_FORM);

  useEffect(() => {
    getHospitals().then(setHospitals);
    getConsultationTypes().then((t) => {
      setTypes(t);
      if (t[0]) setForm((f) => ({ ...f, consultationTypeId: t[0].id }));
    });
  }, []);

  const previewSlots = useMemo(() => {
    if (form.mode === 'auto') {
      if (!isAutoFormValid(form)) return [];
      return buildAutoSlots(form);
    }
    if (!isManualFormValid(form)) return [];
    return buildManualSlots(form);
  }, [form]);

  const update = (patch) => setForm((f) => ({ ...f, ...patch }));

  const applySession = (sessionKey) => {
    const preset = SESSION_PRESETS[sessionKey];
    update({
      session: sessionKey,
      startTime: preset.start,
      endTime: preset.end,
    });
  };

  const addManualTime = () => {
    const times = form.manualTimes.filter(Boolean);
    const last = times[times.length - 1];
    const next = last
      ? formatTime(parseTime(last) + form.duration + form.gapMinutes)
      : form.startTime;
    update({ manualTimes: [...form.manualTimes, next] });
  };

  const updateManualTime = (index, value) => {
    const manualTimes = [...form.manualTimes];
    manualTimes[index] = value;
    update({ manualTimes });
  };

  const removeManualTime = (index) => {
    if (form.manualTimes.length <= 1) return;
    update({ manualTimes: form.manualTimes.filter((_, i) => i !== index) });
  };

  const handleSave = async () => {
    if (!previewSlots.length) return;
    setSaving(true);
    for (const slot of previewSlots) {
      await saveManualSlot(slot);
    }
    setSavedCount(previewSlots.length);
    setSaving(false);
    setSaved(true);
  };

  const resetForm = () => {
    setSaved(false);
    setForm({
      ...DEFAULT_FORM,
      consultationTypeId: types[0]?.id || '',
    });
  };

  if (saved) {
    return (
      <div className="space-y-4">
        <PageSuccess message={`${savedCount} slots saved successfully.`} />
        <Button onClick={resetForm}>Create another schedule</Button>
      </div>
    );
  }

  const hospitalName = hospitals.find((h) => h.id === form.hospitalId)?.name;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Create Slots"
        description="Set hospital, timing, and patient capacity — auto-generate or add manual times for hospital rounds."
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Slot details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <Select
              label="Hospital"
              value={form.hospitalId}
              onValueChange={(v) => update({ hospitalId: v })}
              options={hospitals.map((h) => ({ value: h.id, label: h.name }))}
              placeholder="Select hospital"
            />
            <Input
              label="Date"
              type="date"
              value={form.date}
              onChange={(e) => update({ date: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium">Slot creation mode</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {Object.entries(SLOT_MODES).map(([key, mode]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => update({ mode: key })}
                  className={`rounded-xl border p-4 text-left transition-colors ${
                    form.mode === key ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted/50'
                  }`}
                >
                  <p className="font-medium">{mode.label}</p>
                  <p className="text-sm text-muted-foreground">{mode.description}</p>
                </button>
              ))}
            </div>
          </div>

          {form.mode === 'auto' && (
            <>
              <div className="space-y-2">
                <p className="text-sm font-medium">Session</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {Object.entries(SESSION_PRESETS).map(([key, preset]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => applySession(key)}
                      className={`rounded-xl border p-4 text-left transition-colors ${
                        form.session === key ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted/50'
                      }`}
                    >
                      <p className="font-medium">{preset.label}</p>
                      <p className="text-sm text-muted-foreground">{preset.start} – {preset.end}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="Start time"
                  type="time"
                  value={form.startTime}
                  onChange={(e) => update({ startTime: e.target.value })}
                />
                <Input
                  label="End time"
                  type="time"
                  value={form.endTime}
                  onChange={(e) => update({ endTime: e.target.value })}
                />
              </div>
            </>
          )}

          {form.mode === 'manual' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">Slot times</p>
                <Button type="button" variant="outline" size="sm" onClick={addManualTime}>
                  <Plus className="mr-1 h-4 w-4" />
                  Add time
                </Button>
              </div>
              <div className="space-y-2">
                {form.manualTimes.map((time, index) => (
                  <div key={index} className="flex items-end gap-2">
                    <Input
                      label={index === 0 ? 'Start time' : undefined}
                      type="time"
                      value={time}
                      onChange={(e) => updateManualTime(index, e.target.value)}
                      className="flex-1"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => removeManualTime(index)}
                      disabled={form.manualTimes.length <= 1}
                      aria-label="Remove slot time"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                Add each time Dr. Mohsin is available — e.g. after rounds or between hospital duties.
              </p>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Select
              label="Consultation type"
              value={form.consultationTypeId}
              onValueChange={(v) => update({ consultationTypeId: v })}
              options={types.map((t) => ({ value: t.id, label: t.name }))}
            />
            <Input
              label="Duration (minutes)"
              type="number"
              min={5}
              step={5}
              value={form.duration}
              onChange={(e) => update({ duration: Number(e.target.value) })}
            />
            <Input
              label="Gap between slots (minutes)"
              type="number"
              min={0}
              step={5}
              value={form.gapMinutes}
              onChange={(e) => update({ gapMinutes: Number(e.target.value) })}
            />
            <Input
              label="Patients per slot"
              type="number"
              min={1}
              value={form.maxPatients}
              onChange={(e) => update({ maxPatients: Number(e.target.value) })}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Input
              label="Fee per slot (PKR)"
              type="number"
              value={form.feePKR}
              onChange={(e) => update({ feePKR: Number(e.target.value) })}
            />
          </div>

          {previewSlots.length > 0 && (
            <div className="space-y-3 border-t border-border pt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium">
                  Preview — {previewSlots.length} slot{previewSlots.length !== 1 ? 's' : ''}
                </p>
                {hospitalName && (
                  <p className="text-xs text-muted-foreground">
                    {hospitalName} · {form.date}
                    {form.mode === 'auto' && ` · ${form.startTime}–${form.endTime}`}
                    {form.gapMinutes > 0 && ` · ${form.gapMinutes} min gap`}
                    {form.maxPatients > 1 && ` · ${form.maxPatients} patients/slot`}
                  </p>
                )}
              </div>
              <div className="max-h-48 space-y-2 overflow-y-auto">
                {previewSlots.map((slot, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between rounded-lg border border-border/60 px-4 py-2 text-sm"
                  >
                    <span>
                      {slot.startTime} – {slot.endTime}
                      {slot.maxPatients > 1 && (
                        <span className="ml-2 text-muted-foreground">({slot.maxPatients} patients)</span>
                      )}
                    </span>
                    <span className="text-muted-foreground">{formatPKR(slot.feePKR)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-end border-t border-border pt-4">
            <Button onClick={handleSave} disabled={saving || !previewSlots.length}>
              <Save className="mr-2 h-4 w-4" />
              {saving ? 'Saving…' : `Save ${previewSlots.length || ''} slot${previewSlots.length !== 1 ? 's' : ''}`}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
