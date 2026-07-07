'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

const LAYOUTS = [
  { name: 'Public Website', href: '/', description: 'Sticky header, mega menu, footer' },
  { name: 'Authentication', href: '/login', description: 'Split-screen auth card shell' },
  { name: 'Dashboard', href: '/dashboard', description: 'Base sidebar + topbar' },
  { name: 'Doctor Portal', href: '/doctor', description: 'Clinical nav sections' },
  { name: 'Patient Portal', href: '/patient', description: 'Mobile-first + floating nav' },
  { name: 'Student LMS', href: '/student', description: 'Course nav placeholder' },
  { name: 'Admin Console', href: '/admin', description: 'Permission-ready sidebar' },
];

export default function DevLayoutsPage() {
  const { role, login, logout, roles, isAuthenticated } = useAuth();

  return (
    <div className="mx-auto max-w-3xl p-8">
      <h1 className="text-2xl font-semibold">Layout Dev Preview</h1>
      <p className="mt-2 text-muted-foreground">
        Phase 1.3 layout shells. Toggle mock role to test route guards.
      </p>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="text-base">Mock Auth</CardTitle>
          <CardDescription>
            Set NEXT_PUBLIC_MOCK_ROLE or use controls below. Protected routes require a non-guest role.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-muted-foreground">Current:</span>
            <Badge variant="outline">{role}</Badge>
            {isAuthenticated && (
              <Button variant="outline" size="sm" onClick={logout}>
                Logout
              </Button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {roles.map((r) => (
              <Button
                key={r}
                variant={role === r ? 'default' : 'outline'}
                size="sm"
                onClick={() => (r === 'guest' ? logout() : login(r))}
              >
                {r}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <ul className="mt-8 space-y-3">
        {LAYOUTS.map((layout) => (
          <li key={layout.href}>
            <Link
              href={layout.href}
              className="block rounded-xl border border-border p-4 hover:bg-muted"
            >
              <p className="font-medium">{layout.name}</p>
              <p className="text-sm text-muted-foreground">{layout.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
