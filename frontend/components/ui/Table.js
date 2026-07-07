import { cn } from '@/lib/utils/cn';
import { tableHeadClasses, tableRowClasses } from './_shared/variants';

export function Table({ className, children, zebra = false, ...props }) {
  return (
    <div className="w-full overflow-auto rounded-xl border border-border-subtle shadow-sm">
      <table className={cn('w-full caption-bottom text-sm', zebra && '[&_tbody_tr:nth-child(even)]:bg-muted/20', className)} {...props}>
        {children}
      </table>
    </div>
  );
}

export function TableHeader({ className, children, ...props }) {
  return (
    <thead className={cn('border-b border-border-subtle', className)} {...props}>
      {children}
    </thead>
  );
}

export function TableBody({ className, children, ...props }) {
  return (
    <tbody className={cn('[&_tr:last-child]:border-0', className)} {...props}>
      {children}
    </tbody>
  );
}

export function TableRow({ className, children, ...props }) {
  return (
    <tr className={cn(tableRowClasses, className)} {...props}>
      {children}
    </tr>
  );
}

export function TableHead({ className, children, ...props }) {
  return (
    <th className={cn(tableHeadClasses, className)} {...props}>
      {children}
    </th>
  );
}

export function TableCell({ className, children, ...props }) {
  return (
    <td className={cn('px-4 py-3.5 align-middle', className)} {...props}>
      {children}
    </td>
  );
}

export function TableCaption({ className, children, ...props }) {
  return (
    <caption
      className={cn('mt-4 text-sm text-muted-foreground', className)}
      {...props}
    >
      {children}
    </caption>
  );
}
