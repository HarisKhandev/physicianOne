'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { PageHeader } from '@/components/shared/PageHeader';
import { PageSuccess, PageStates } from '@/components/shared/PageStates';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Checkbox } from '@/components/ui/Checkbox';
import { CancelConfirmDialog } from './ConfirmDialogs';
import { useEntityCrud } from '@/hooks/useEntityCrud';
import { getEntityConfig } from '@/lib/crud/entityRegistry';

function buildSchema(fields) {
  const shape = {};
  for (const f of fields) {
    if (f.type === 'number') {
      shape[f.name] = f.required ? z.coerce.number() : z.coerce.number().optional();
    } else if (f.type === 'checkbox') {
      shape[f.name] = z.boolean().optional();
    } else {
      shape[f.name] = f.required ? z.string().min(1, `${f.label} is required`) : z.string().optional();
    }
  }
  return z.object(shape);
}

function buildDefaults(fields) {
  const d = {};
  for (const f of fields) {
    d[f.name] = f.defaultValue ?? (f.type === 'number' ? 0 : f.type === 'checkbox' ? false : '');
  }
  return d;
}

export function EntityFormPage({ entityKey, id, mode = 'create' }) {
  const config = getEntityConfig(entityKey);
  const router = useRouter();
  const isEdit = mode === 'edit' && id && id !== 'new';
  const { item, loading, create, update } = useEntityCrud(entityKey, { id: isEdit ? id : null });
  const [saved, setSaved] = useState(false);
  const [showCancel, setShowCancel] = useState(false);
  const [dirty, setDirty] = useState(false);

  const schema = buildSchema(config?.formFields || []);
  const form = useForm({ resolver: zodResolver(schema), defaultValues: buildDefaults(config?.formFields || []) });

  useEffect(() => {
    if (isEdit && item) {
      const values = {};
      for (const f of config.formFields) values[f.name] = item[f.name] ?? f.defaultValue ?? '';
      form.reset(values);
    }
  }, [isEdit, item, config, form]);

  if (!config) return <p>Unknown entity</p>;

  const onSubmit = async (data, andContinue = false) => {
    if (isEdit) await update(id, data);
    else await create(data);
    setSaved(true);
    setDirty(false);
    if (andContinue && !isEdit) {
      setTimeout(() => { setSaved(false); form.reset(buildDefaults(config.formFields)); }, 1500);
      return;
    }
    setTimeout(() => router.push(isEdit ? `${config.basePath}/${id}` : config.basePath), 1200);
  };

  const handleCancel = () => {
    if (dirty) setShowCancel(true);
    else router.push(isEdit ? `${config.basePath}/${id}` : config.basePath);
  };

  if (saved) return <PageSuccess message={`${config.label} saved successfully.`} />;

  return (
    <PageStates isLoading={isEdit && loading}>
      <PageHeader
        title={isEdit ? `Edit ${config.label}` : `Add ${config.label}`}
        description={config.description}
      />
      <Card>
        <CardContent className="space-y-4 pt-6">
          {(config.formFields || []).map((field) => {
            if (field.type === 'textarea') {
              return (
                <Textarea
                  key={field.name}
                  label={field.label}
                  {...form.register(field.name, { onChange: () => setDirty(true) })}
                  error={form.formState.errors[field.name]?.message}
                />
              );
            }
            if (field.type === 'checkbox') {
              return (
                <div key={field.name} className="flex items-center gap-2">
                  <Checkbox {...form.register(field.name)} onCheckedChange={(v) => { form.setValue(field.name, v); setDirty(true); }} />
                  <span className="text-sm">{field.label}</span>
                </div>
              );
            }
            return (
              <Input
                key={field.name}
                label={field.label}
                type={field.type === 'number' ? 'number' : field.type || 'text'}
                {...form.register(field.name, { onChange: () => setDirty(true) })}
                error={form.formState.errors[field.name]?.message}
              />
            );
          })}
          <p className="text-xs text-muted-foreground">Draft autosave — placeholder (localStorage on save).</p>
          <div className="flex flex-wrap gap-2 pt-2">
            <Button onClick={form.handleSubmit((d) => onSubmit(d, false))}>Save</Button>
            <Button variant="secondary" onClick={form.handleSubmit((d) => onSubmit(d, true))}>Save & Continue</Button>
            <Button variant="ghost" onClick={handleCancel}>Cancel</Button>
          </div>
        </CardContent>
      </Card>
      <CancelConfirmDialog open={showCancel} onOpenChange={setShowCancel} onConfirm={() => router.push(isEdit ? `${config.basePath}/${id}` : config.basePath)} />
    </PageStates>
  );
}
