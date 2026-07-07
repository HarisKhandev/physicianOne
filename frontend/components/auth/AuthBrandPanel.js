import Image from 'next/image';
import { Calendar, HeartPulse, ShieldCheck } from 'lucide-react';
import { getDoctor } from '@/lib/content';

const FEATURES = [
  { icon: ShieldCheck, label: 'Secure patient portal' },
  { icon: Calendar, label: 'Book appointments online' },
  { icon: HeartPulse, label: 'Access your health records' },
];

export function AuthBrandPanel() {
  const doctor = getDoctor();

  return (
    <div className="relative flex h-full min-h-0 flex-col">
      <Image
        src={doctor.hero.backgroundImage.src}
        alt=""
        fill
        className="object-cover"
        sizes="50vw"
        priority
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-br from-primary-950/95 via-primary-900/85 to-secondary-900/80"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(255,255,255,0.12),transparent_45%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full flex-col p-8 xl:p-10">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-sm font-bold text-white backdrop-blur-sm">
            P1
          </div>
          <div>
            <p className="text-sm font-semibold tracking-wide text-white">PhysicianOne</p>
            <p className="text-[11px] uppercase tracking-[0.18em] text-white/60">Pakistan</p>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-center py-8">
          <p className="text-eyebrow mb-3 text-white/60">Patient registration</p>
          <h2 className="font-display max-w-md text-3xl leading-tight tracking-tight text-white xl:text-4xl">
            {doctor.tagline}
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75 xl:text-base">
            Join thousands of patients managing their care with Dr. Mohsin Masud — appointments,
            prescriptions, and records in one secure place.
          </p>

          <ul className="mt-8 space-y-3">
            {FEATURES.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-sm text-white/90">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 backdrop-blur-sm">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-white/20 shadow-lg">
              <Image
                src={doctor.portrait.src}
                alt={doctor.portrait.alt}
                fill
                className="object-cover object-top"
                sizes="64px"
              />
            </div>
            <div className="min-w-0">
              <p className="truncate font-semibold text-white">{doctor.name}</p>
              <p className="line-clamp-2 text-xs leading-snug text-white/70">{doctor.title}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
