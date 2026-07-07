import { cn } from '@/lib/utils/cn';
import { LoadingState } from '@/components/ui/LoadingState';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { Alert } from '@/components/ui/Alert';
import { CheckCircle2 } from 'lucide-react';

export function PageLoading({ title = 'Loading...', className }) {
  return <LoadingState title={title} className={className} />;
}

export function PageEmpty({ title, description, action, className }) {
  return <EmptyState title={title} description={description} action={action} className={className} />;
}

export function PageError({ title = 'Something went wrong', description, onRetry, className }) {
  return <ErrorState title={title} description={description} onRetry={onRetry} className={className} />;
}

export function PageSuccess({ message, className }) {
  return (
    <Alert variant="success" className={cn('flex items-center gap-2', className)}>
      <CheckCircle2 className="h-4 w-4" />
      {message}
    </Alert>
  );
}

export function PageStates({ isLoading, isError, isEmpty, error, emptyTitle, emptyDescription, children, loadingTitle }) {
  if (isLoading) return <PageLoading title={loadingTitle} />;
  if (isError) return <PageError description={error?.message} />;
  if (isEmpty) return <PageEmpty title={emptyTitle} description={emptyDescription} />;
  return children;
}
