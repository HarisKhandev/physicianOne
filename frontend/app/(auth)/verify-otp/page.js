import { Suspense } from 'react';
import VerifyOtpClient from './VerifyOtpClient';

export const metadata = { title: 'Verify OTP', robots: { index: false, follow: false } };

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={null}>
      <VerifyOtpClient />
    </Suspense>
  );
}
