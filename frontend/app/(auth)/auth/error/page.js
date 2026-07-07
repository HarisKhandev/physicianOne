import { Suspense } from 'react';
import AuthErrorClient from './AuthErrorClient';

export const metadata = { title: 'Error', robots: { index: false, follow: false } };

export default function AuthErrorPage() {
  return (
    <Suspense fallback={null}>
      <AuthErrorClient />
    </Suspense>
  );
}
