import { cn } from "@/lib/utils";
import { Container } from "./Container";

export function HeroSection({
  title,
  description,
  action,
  className,
  children,
}) {
  return (
    <section className={cn("relative overflow-hidden bg-muted/30 py-16 md:py-24", className)}>
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          {title && (
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              {title}
            </h1>
          )}
          {description && (
            <p className="mt-4 text-base text-muted-foreground sm:text-lg">{description}</p>
          )}
          {action && <div className="mt-8 flex justify-center">{action}</div>}
          {children}
        </div>
      </Container>
    </section>
  );
}
