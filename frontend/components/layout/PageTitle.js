import { cn } from "@/lib/utils";

export function PageTitle({ title, description, className, children }) {
  return (
    <div className={cn("space-y-1", className)}>
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
      {description && (
        <p className="text-sm text-muted-foreground sm:text-base">{description}</p>
      )}
      {children}
    </div>
  );
}
