import { cn } from "@/lib/utils";

const sizes = {
  sm: "max-w-[var(--container-3xl)]",
  md: "max-w-[var(--container-5xl)]",
  lg: "max-w-[var(--container-6xl)]",
  xl: "max-w-[var(--container-7xl)]",
  full: "max-w-full",
};

export function Container({ size = "xl", className, children, ...props }) {
  return (
    <div
      className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", sizes[size], className)}
      {...props}
    >
      {children}
    </div>
  );
}
