'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from '@/lib/animations/motion';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils/cn';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';

export function MultiStepForm({
  steps,
  currentStep,
  onStepChange,
  onSubmit,
  isSubmitting,
  nextDisabled = false,
  submitLabel = 'Complete registration',
  children,
  className,
  variant = 'default',
  stepDescriptions = [],
}) {
  const stepRef = useRef(null);
  const isLastStep = currentStep === steps.length - 1;
  const isFirstStep = currentStep === 0;
  const progress = ((currentStep + 1) / steps.length) * 100;

  useEffect(() => {
    stepRef.current?.focus();
  }, [currentStep]);

  const handleNext = () => {
    if (nextDisabled) return;
    if (isLastStep) onSubmit?.();
    else onStepChange(currentStep + 1);
  };

  return (
    <div className={cn(variant === 'registration' ? 'space-y-5' : 'space-y-6', className)}>
      {variant === 'registration' ? (
        <nav aria-label="Registration progress" className="space-y-4">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              Step {currentStep + 1} of {steps.length}
            </span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-border">
            <div
              className="h-full rounded-full bg-primary transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {steps.map((step, index) => {
              const isComplete = index < currentStep;
              const isCurrent = index === currentStep;

              return (
                <div
                  key={step.id}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors',
                    isCurrent && 'bg-primary text-primary-foreground',
                    isComplete && 'bg-primary/10 text-primary',
                    !isCurrent && !isComplete && 'bg-muted text-muted-foreground',
                  )}
                  aria-current={isCurrent ? 'step' : undefined}
                >
                  {isComplete ? (
                    <Check className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <span className="tabular-nums">{index + 1}</span>
                  )}
                  <span>{step.label}</span>
                </div>
              );
            })}
          </div>
          {stepDescriptions[currentStep] && (
            <p className="text-sm text-muted-foreground">{stepDescriptions[currentStep]}</p>
          )}
        </nav>
      ) : (
        <nav aria-label="Registration progress">
          <ol className="flex items-center gap-2">
            {steps.map((step, index) => (
              <li key={step.id} className="flex flex-1 items-center gap-2">
                <div
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold',
                    index <= currentStep
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground',
                  )}
                  aria-current={index === currentStep ? 'step' : undefined}
                >
                  {index + 1}
                </div>
                <span
                  className={cn(
                    'hidden text-xs font-medium sm:block',
                    index <= currentStep ? 'text-foreground' : 'text-muted-foreground',
                  )}
                >
                  {step.label}
                </span>
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      'hidden h-px flex-1 sm:block',
                      index < currentStep ? 'bg-primary' : 'bg-border',
                    )}
                  />
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}

      <div ref={stepRef} tabIndex={-1} className="outline-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.2 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>

      <div
        className={cn(
          'flex items-center justify-between gap-3 border-t border-border pt-4',
          variant === 'registration' && 'sticky bottom-0 -mx-1 bg-surface px-1 pb-1',
        )}
      >
        <Button
          type="button"
          variant="ghost"
          onClick={() => !isFirstStep && onStepChange(currentStep - 1)}
          disabled={isFirstStep}
          className={cn(isFirstStep && 'invisible')}
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </Button>
        <Button type="button" onClick={handleNext} disabled={nextDisabled} isLoading={isSubmitting && isLastStep}>
          {isLastStep ? submitLabel : 'Continue'}
          {!isLastStep && <ChevronRight className="h-4 w-4" />}
        </Button>
      </div>
    </div>
  );
}
