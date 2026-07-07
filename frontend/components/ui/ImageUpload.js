'use client';

import { useCallback, useId, useRef, useState } from 'react';
import Image from 'next/image';
import { ImagePlus, X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Button } from './Button';

export function ImageUpload({
  value,
  onChange,
  accept = 'image/*',
  label,
  hint,
  error,
  disabled,
  maxSize,
  className,
}) {
  const inputRef = useRef(null);
  const dropId = useId();
  const errorId = error ? `${dropId}-error` : undefined;
  const hintId = hint ? `${dropId}-hint` : undefined;
  const [dragOver, setDragOver] = useState(false);
  const [preview, setPreview] = useState(null);

  const setFile = useCallback(
    (file) => {
      if (!file) {
        setPreview(null);
        onChange?.(null);
        return;
      }
      if (maxSize && file.size > maxSize) return;
      const url = URL.createObjectURL(file);
      setPreview(url);
      onChange?.(file);
    },
    [maxSize, onChange],
  );

  const handleFiles = (fileList) => {
    const file = fileList?.[0];
    if (file) setFile(file);
  };

  const clear = () => {
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    onChange?.(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  const displaySrc = preview || (typeof value === 'string' ? value : null);

  return (
    <div className={cn('w-full space-y-2', className)}>
      {label && (
        <p id={dropId} className="text-sm font-medium text-foreground">
          {label}
        </p>
      )}
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-labelledby={label ? dropId : undefined}
        aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
        aria-disabled={disabled || undefined}
        className={cn(
          'relative flex min-h-[160px] flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed transition-colors',
          dragOver ? 'border-primary bg-primary/5' : 'border-border bg-muted/20',
          disabled && 'cursor-not-allowed opacity-50',
          !disabled && 'cursor-pointer hover:border-primary/50',
          error && 'border-destructive',
        )}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          if (!disabled) handleFiles(e.dataTransfer.files);
        }}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && !disabled) {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
      >
        {displaySrc ? (
          <>
            <Image
              src={displaySrc}
              alt="Upload preview"
              fill
              className="object-cover"
              sizes="320px"
            />
            <div className="absolute inset-0 bg-foreground/0 transition-colors hover:bg-foreground/10" />
          </>
        ) : (
          <div className="flex flex-col items-center gap-2 p-6 text-center">
            <ImagePlus className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
            <p className="text-sm font-medium">Upload an image</p>
            {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          className="sr-only"
          accept={accept}
          disabled={disabled}
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>
      {displaySrc && (
        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={disabled}
          onClick={clear}
        >
          <X className="mr-1.5 h-4 w-4" aria-hidden="true" />
          Remove image
        </Button>
      )}
      {error && (
        <p id={errorId} className="text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
