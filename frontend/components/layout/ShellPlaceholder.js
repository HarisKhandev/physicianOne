import Link from 'next/link';

export function ShellPlaceholder({ title, description }) {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center p-8 text-center">
      <p className="text-sm font-medium text-primary">Layout shell — Phase 1.3</p>
      {title && <h1 className="mt-2 text-2xl font-semibold">{title}</h1>}
      {description && <p className="mt-2 max-w-md text-muted-foreground">{description}</p>}
      <Link
        href="/dev/layouts"
        className="mt-6 text-sm text-primary underline-offset-4 hover:underline"
      >
        View all layout previews
      </Link>
    </div>
  );
}
