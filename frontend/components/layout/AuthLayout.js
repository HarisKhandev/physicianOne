import Image from 'next/image';
import { cn } from '@/lib/utils/cn';
import { getDoctor } from '@/lib/content';

function DefaultAside() {
  const doctor = getDoctor();

  return (
    <div className="relative z-10 flex h-full flex-col justify-between p-10 xl:p-12">
      <p className="text-eyebrow text-primary-foreground/70">PhysicianOne · Pakistan</p>
      <div className="space-y-8">
        <div className="relative h-28 w-28 overflow-hidden rounded-2xl border-2 border-primary-foreground/20 shadow-lg">
          <Image
            src={doctor.portrait.src}
            alt={doctor.portrait.alt}
            fill
            className="object-cover object-top"
            sizes="112px"
            priority
          />
        </div>
        <div className="max-w-sm space-y-3">
          <h2 className="font-display text-3xl font-normal tracking-tight text-primary-foreground xl:text-4xl">
            {doctor.tagline}
          </h2>
          <p className="text-base leading-relaxed text-primary-foreground/80">
            Secure access for patients, students, and clinical staff — one platform for your
            entire care journey with Dr. Mohsin Masud.
          </p>
        </div>
      </div>
    </div>
  );
}

export function AuthLayout({ children, className, aside, contentClassName }) {
  return (
    <div className={cn('grid h-dvh overflow-hidden lg:grid-cols-2', className)}>
      <div className="relative hidden min-h-0 overflow-hidden lg:block">
        {aside ? (
          aside
        ) : (
          <>
            <div className="absolute inset-0 gradient-hero" aria-hidden="true" />
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.1),transparent_50%)]"
              aria-hidden="true"
            />
            <DefaultAside />
          </>
        )}
      </div>
      <div className="flex min-h-0 flex-col overflow-hidden bg-surface-sunken">
        <div className="flex flex-1 flex-col overflow-y-auto">
          <div className={cn('mx-auto w-full px-5 py-6 sm:px-8 sm:py-8', contentClassName)}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
