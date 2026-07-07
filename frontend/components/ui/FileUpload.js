'use client';

import { useCallback, useId, useRef, useState } from 'react';
import { File, Upload, X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Button } from './Button';

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function FileUpload({
  value = [],
  onChange,
  accept,
  multiple = false,
  maxSize,
  label,
  hint,
  error,
  disabled,
  className,
}) {
  const inputRef = useRef(null);
  const dropId = useId();
  const errorId = error ? `${dropId}-error` : undefined;
  const hintId = hint ? `${dropId}-hint` : undefined;
  const [dragOver, setDragOver] = useState(false);

  const files = Array.isArray(value) ? value : value ? [value] : [];

  const validateAndSet = useCallback(
    (fileList) => {
      const incoming = Array.from(fileList);
      const valid = maxSize
        ? incoming.filter((f) => f.size <= maxSize)
        : incoming;
      onChange?.(multiple ? [...files, ...valid] : valid[0] || null);
    },
    [files, maxSize, multiple, onChange],
  );

  const removeFile = (index) => {
    if (multiple) {
      onChange?.(files.filter((_, i) => i !== index));
    } else {
      onChange?.(null);
    }
  };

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
          'flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-6 text-center transition-colors',
          dragOver ? 'border-primary bg-primary/5' : 'border-border bg-muted/20',
          disabled && 'cursor-not-allowed opacity-50',
          !disabled && 'cursor-pointer hover:border-primary/50 hover:bg-muted/40',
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
          if (!disabled) validateAndSet(e.dataTransfer.files);
        }}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && !disabled) {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
      >
        <Upload className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
        <div>
          <p className="text-sm font-medium text-foreground">
            Drop files here or click to browse
          </p>
          {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
        </div>
        <input
          ref={inputRef}
          type="file"
          className="sr-only"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={(e) => validateAndSet(e.target.files)}
        />
      </div>
      {files.length > 0 && (
        <ul className="space-y-2" aria-label="Uploaded files">
          {files.map((file, index) => (
            <li
              key={`${file.name}-${index}`}
              className="flex items-center gap-3 rounded-lg border border-border bg-card px-3 py-2"
            >
              <File className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{file.name}</p>
                <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                aria-label={`Remove ${file.name}`}
                onClick={(e) => {
                  e.stopPropagation();
                  removeFile(index);
                }}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </Button>
            </li>
          ))}
        </ul>
      )}
      {error && (
        <p id={errorId} className="text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
