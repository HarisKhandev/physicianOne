import NextImage from 'next/image';

/**
 * Optimized Image wrapper — re-exports Next.js Image with HC-DE defaults.
 *
 * Lazy loading: Next/Image lazy-loads by default unless priority is set.
 * Use `priority` only for above-the-fold hero images.
 */
export function Image({ alt, loading, ...props }) {
  return (
    <NextImage
      alt={alt || ''}
      loading={loading ?? (props.priority ? undefined : 'lazy')}
      {...props}
    />
  );
}

export { NextImage };
