import { cn } from "@/lib/utils";

export function SidebarLayout({
  sidebar,
  children,
  className,
  sidebarClassName,
  contentClassName,
}) {
  return (
    <div className={cn("flex min-h-screen w-full", className)}>
      <aside
        className={cn(
          "hidden w-64 shrink-0 border-r border-sidebar-border bg-sidebar lg:block",
          sidebarClassName
        )}
      >
        {sidebar}
      </aside>
      <main className={cn("flex-1 overflow-auto", contentClassName)}>{children}</main>
    </div>
  );
}
