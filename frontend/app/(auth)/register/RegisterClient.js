'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthPageWrapper } from '@/components/auth/AuthPageWrapper';
import { AuthHeader } from '@/components/auth/AuthHeader';
import { AuthFooter, AuthLink } from '@/components/auth/AuthFooter';
import { RoleSelector } from '@/components/auth/RoleSelector';
import { Button } from '@/components/ui';
import { ROLES } from '@/lib/auth/constants';

const roleRoutes = {
  [ROLES.DOCTOR]: '/register/doctor',
  [ROLES.PATIENT]: '/register/patient',
  [ROLES.STUDENT]: '/register/student',
};

export default function RegisterClient() {
  const router = useRouter();
  const [role, setRole] = useState(ROLES.PATIENT);

  return (
    <AuthPageWrapper>
      <AuthHeader
        title="Create your account"
        subtitle="Choose your role to get started with the right experience"
      />
      <div className="space-y-6">
        <RoleSelector value={role} onChange={setRole} />
        <Button type="button" className="w-full" onClick={() => router.push(roleRoutes[role])}>
          Continue
        </Button>
      </div>
      <AuthFooter>
        Already have an account? <AuthLink href="/login">Sign in</AuthLink>
      </AuthFooter>
    </AuthPageWrapper>
  );
}
