import { Suspense } from 'react';
import AuthSuccessClient from './AuthSuccessClient';

export const metadata = { title: 'Success', robots: { index: false, follow: false } };

export default function AuthSuccessPage() {
  return (
    <Suspense fallback={null}>
      <AuthSuccessClient />
    </Suspense>
  );
}
