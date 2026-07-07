import { AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Button } from './Button';
import { Alert } from './Alert';

export function ErrorState({
  title = 'Something went wrong',
  description = 'We could not load this content. Please try again.',
  onRetry,
  retryLabel = 'Try again',
  className,
  children,
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-xl border border-error/20 bg-error-muted/30 px-6 py-12 text-center',
        className,
      )}
      role="alert"
    >
      <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <AlertCircle className="h-7 w-7" aria-hidden="true" />
      </span>
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      {description && (
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">{description}</p>
      )}
      {children}
      {onRetry && (
        <div className="mt-6">
          <Button variant="secondary" onClick={onRetry}>
            {retryLabel}
          </Button>
        </div>
      )}
    </div>
  );
}

export function ErrorStateInline({ title, description, className }) {
  return (
    <Alert variant="destructive" title={title} className={className}>
      {description}
    </Alert>
  );
}
