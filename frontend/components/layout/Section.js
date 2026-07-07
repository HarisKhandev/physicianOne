import { cn } from "@/lib/utils";

export function Section({ className, children, as: Component = "section", ...props }) {
  return (
    <Component className={cn("py-12 md:py-16 lg:py-20", className)} {...props}>
      {children}
    </Component>
  );
}
