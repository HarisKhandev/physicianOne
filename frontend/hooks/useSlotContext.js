'use client';

import { useCallback, useMemo } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';

const KEYS = ['hospitalId', 'clinicId', 'consultationTypeId', 'date'];

export function useSlotContext() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const context = useMemo(() => ({
    hospitalId: searchParams.get('hospitalId') || '',
    clinicId: searchParams.get('clinicId') || '',
    consultationTypeId: searchParams.get('consultationTypeId') || '',
    date: searchParams.get('date') || new Date().toISOString().slice(0, 10),
  }), [searchParams]);

  const isComplete = !!(context.hospitalId && context.clinicId && context.consultationTypeId && context.date);

  const setContext = useCallback((updates) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([k, v]) => {
      if (v) params.set(k, v);
      else params.delete(k);
    });
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }, [pathname, router, searchParams]);

  const setField = useCallback((key, value) => setContext({ [key]: value }), [setContext]);

  return { context, setContext, setField, isComplete, keys: KEYS };
}
