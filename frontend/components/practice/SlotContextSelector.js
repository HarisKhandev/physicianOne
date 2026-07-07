'use client';

import { useEffect, useState } from 'react';
import { Building2, MapPin, Stethoscope, Calendar } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Select } from '@/components/ui/Select';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { useSlotContext } from '@/hooks/useSlotContext';
import { getHospitals, getClinics, getConsultationTypes } from '@/services/practiceService';

export function SlotContextSelector({ required = true, compact = false }) {
  const { context, setContext, isComplete } = useSlotContext();
  const [hospitals, setHospitals] = useState([]);
  const [clinics, setClinics] = useState([]);
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getHospitals(), getConsultationTypes()]).then(([h, t]) => {
      setHospitals(h);
      setTypes(t);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (context.hospitalId) {
      getClinics(context.hospitalId).then(setClinics);
    } else {
      setClinics([]);
    }
  }, [context.hospitalId]);

  if (loading) return <Skeleton className="h-24 w-full" />;

  const hospitalOpts = hospitals.map((h) => ({ value: h.id, label: h.name }));
  const clinicOpts = clinics.map((c) => ({ value: c.id, label: c.name }));
  const typeOpts = types.map((t) => ({ value: t.id, label: t.name }));

  return (
    <Card variant="glass" className={compact ? 'border-border/40' : ''}>
      <CardContent className={`flex flex-wrap items-end gap-4 ${compact ? 'py-4' : 'pt-6'}`}>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Building2 className="h-4 w-4" />
          <Select
            label="Hospital"
            value={context.hospitalId}
            onValueChange={(v) => setContext({ hospitalId: v, clinicId: '' })}
            options={[{ value: '', label: 'Select hospital…' }, ...hospitalOpts]}
            className="min-w-[200px]"
          />
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-muted-foreground" />
          <Select
            label="Clinic"
            value={context.clinicId}
            onValueChange={(v) => setContext({ clinicId: v })}
            options={[{ value: '', label: context.hospitalId ? 'Select clinic…' : 'Select hospital first' }, ...clinicOpts]}
            disabled={!context.hospitalId}
            className="min-w-[200px]"
          />
        </div>
        <div className="flex items-center gap-2">
          <Stethoscope className="h-4 w-4 text-muted-foreground" />
          <Select
            label="Consultation Type"
            value={context.consultationTypeId}
            onValueChange={(v) => setContext({ consultationTypeId: v })}
            options={[{ value: '', label: 'Select type…' }, ...typeOpts]}
            className="min-w-[180px]"
          />
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <Input
            label="Date"
            type="date"
            value={context.date}
            onChange={(e) => setContext({ date: e.target.value })}
            className="w-40"
          />
        </div>
        {required && !isComplete && (
          <Badge variant="outline" className="text-amber-600 border-amber-500/50">Complete all filters</Badge>
        )}
        {isComplete && (
          <Badge variant="outline" className="text-emerald-600 border-emerald-500/50">Ready</Badge>
        )}
      </CardContent>
    </Card>
  );
}
