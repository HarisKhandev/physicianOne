'use client';

import { useLenis } from '@/lib/animations/lenis';
import { AuthProvider } from '@/contexts/AuthContext';
import { ThemeProvider } from './ThemeProvider';
import { ModalProvider } from './ModalProvider';
import { ToastProvider } from './ToastProvider';
import { LoaderProvider } from './LoaderProvider';
import { DrawerProvider } from '@/components/global/DrawerManager';
import { ErrorBoundary } from '@/components/global/ErrorBoundary';
import { OfflineBanner } from '@/components/global/OfflineBanner';
import { RouteAnnouncer } from '@/components/global/RouteAnnouncer';

function SmoothScrollProvider({ children }) {
  useLenis();
  return children;
}

export function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <LoaderProvider>
          <ToastProvider>
            <ModalProvider>
              <DrawerProvider>
                <ErrorBoundary>
                  <RouteAnnouncer />
                  <OfflineBanner />
                  <SmoothScrollProvider>{children}</SmoothScrollProvider>
                </ErrorBoundary>
              </DrawerProvider>
            </ModalProvider>
          </ToastProvider>
        </LoaderProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
