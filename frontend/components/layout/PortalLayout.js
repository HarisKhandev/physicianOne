import { cn } from "@/lib/utils";
import { Container } from "./Container";

export function PortalLayout({ header, children, className, footer }) {
  return (
    <div className={cn("flex min-h-screen flex-col bg-background", className)}>
      {header && (
        <header className="border-b border-border bg-card">{header}</header>
      )}
      <main className="flex-1">
        <Container className="py-6 sm:py-8">{children}</Container>
      </main>
      {footer && (
        <footer className="border-t border-border bg-muted/30">{footer}</footer>
      )}
    </div>
  );
}
