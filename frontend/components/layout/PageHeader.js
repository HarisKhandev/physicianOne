import { cn } from "@/lib/utils";

export function PageHeader({ className, children, ...props }) {
  return (
    <header
      className={cn(
        "flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between",
        className
      )}
      {...props}
    >
      {children}
    </header>
  );
}
