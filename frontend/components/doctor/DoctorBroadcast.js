'use client';

import { useState } from 'react';
import { PageHeader, StatusBadge } from '@/components/shared';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { PageSuccess } from '@/components/shared/PageStates';
import { Badge } from '@/components/ui/Badge';
import { getDoctorBroadcasts } from '@/lib/content/doctor';
import { getWhatsAppPreviews } from '@/lib/content/shared';

const AUDIENCE_OPTIONS = [
  { value: 'all', label: 'All Patients' },
  { value: 'hospital', label: 'By Hospital' },
  { value: 'today', label: "Today's Patients" },
  { value: 'selected', label: 'Selected Patients' },
];

const HOSPITAL_OPTIONS = [
  { value: 'hos-001', label: 'Hameed Latif Hospital' },
  { value: 'hos-002', label: 'Mid City Hospital' },
  { value: 'hos-004', label: 'Doctors Hospital Lahore' },
];

export function DoctorBroadcast() {
  const [sent, setSent] = useState(false);
  const [audience, setAudience] = useState('all');
  const [hospitalId, setHospitalId] = useState('hos-001');
  const [message, setMessage] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const broadcasts = getDoctorBroadcasts();
  const whatsappPreviews = getWhatsAppPreviews();

  const audienceLabel = AUDIENCE_OPTIONS.find((o) => o.value === audience)?.label;
  const hospitalLabel = HOSPITAL_OPTIONS.find((o) => o.value === hospitalId)?.label;

  const handleSend = () => {
    setSent(true);
    setShowPreview(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Broadcast WhatsApp" description="Send templated messages to patient cohorts. Demo mode — preview only." />
      {sent && <PageSuccess message="Broadcast queued for delivery (demo toast)." />}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Compose Message</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <Select
              label="Audience"
              value={audience}
              onValueChange={setAudience}
              options={AUDIENCE_OPTIONS}
            />
            {audience === 'hospital' && (
              <Select
                label="Hospital"
                value={hospitalId}
                onValueChange={setHospitalId}
                options={HOSPITAL_OPTIONS}
              />
            )}
            <Input label="Subject" placeholder="Ramadan diabetes health advisory" />
            <Textarea
              label="Message"
              rows={5}
              placeholder="Assalam-o-Alaikum, as Ramadan approaches..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={() => setShowPreview(true)}>Preview</Button>
              <Button onClick={handleSend}>Send</Button>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Broadcast History</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {broadcasts.map((b) => (
              <div key={b.id} className="flex justify-between rounded-lg border border-border p-3">
                <div>
                  <p className="font-medium">{b.title}</p>
                  <p className="text-sm text-muted-foreground">{b.audience} · {b.recipients} recipients</p>
                </div>
                <StatusBadge status={b.status} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {showPreview && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Message Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-xl border border-border bg-[#e7fce8]/40 p-4 dark:bg-emerald-950/20">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <Badge variant="outline">{audienceLabel}</Badge>
                {audience === 'hospital' && <Badge variant="secondary">{hospitalLabel}</Badge>}
              </div>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                {message || 'Assalam-o-Alaikum. This is a preview of your WhatsApp broadcast from Dr. Mohsin Masud via PhysicianOne.'}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader><CardTitle className="text-base">WhatsApp Message Previews</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {whatsappPreviews.map((msg) => (
            <div key={msg.id} className="rounded-xl border border-border bg-[#e7fce8]/40 p-4 dark:bg-emerald-950/20">
              <div className="mb-2 flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-medium">{msg.contact}</p>
                  <p className="text-xs text-muted-foreground">{msg.phone} · {msg.type.replace(/_/g, ' ')}</p>
                </div>
                <Badge variant="outline">{msg.direction}</Badge>
              </div>
              <p className="text-sm leading-relaxed">{msg.preview}</p>
              <p className="mt-2 text-xs text-muted-foreground">{new Date(msg.timestamp).toLocaleString('en-PK')}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
