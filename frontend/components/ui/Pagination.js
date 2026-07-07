import { cn } from '@/lib/utils/cn';
import { Button } from './Button';

export function Pagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
  siblingCount = 1,
}) {
  if (totalPages <= 1) return null;

  const pages = buildPageRange(currentPage, totalPages, siblingCount);

  return (
    <nav aria-label="Pagination" className={cn('flex items-center gap-1', className)}>
      <Button
        variant="ghost"
        size="sm"
        disabled={currentPage <= 1}
        onClick={() => onPageChange?.(currentPage - 1)}
        aria-label="Go to previous page"
      >
        Previous
      </Button>

      <ol className="flex items-center gap-1">
        {pages.map((page, index) =>
          page === '...' ? (
            <li key={`ellipsis-${index}`} className="px-2 text-muted-foreground" aria-hidden="true">
              …
            </li>
          ) : (
            <li key={page}>
              <Button
                variant={page === currentPage ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => onPageChange?.(page)}
                aria-label={`Go to page ${page}`}
                aria-current={page === currentPage ? 'page' : undefined}
              >
                {page}
              </Button>
            </li>
          ),
        )}
      </ol>

      <Button
        variant="ghost"
        size="sm"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange?.(currentPage + 1)}
        aria-label="Go to next page"
      >
        Next
      </Button>
    </nav>
  );
}

function buildPageRange(current, total, siblingCount) {
  const range = [];
  const left = Math.max(1, current - siblingCount);
  const right = Math.min(total, current + siblingCount);

  if (left > 1) {
    range.push(1);
    if (left > 2) range.push('...');
  }

  for (let i = left; i <= right; i++) range.push(i);

  if (right < total) {
    if (right < total - 1) range.push('...');
    range.push(total);
  }

  return range;
}
