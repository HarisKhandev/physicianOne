import { cn } from "@/lib/utils";

export function Grid({
  cols = 1,
  sm,
  md,
  lg,
  xl,
  gap = "md",
  className,
  children,
  ...props
}) {
  const gapMap = {
    sm: "gap-2",
    md: "gap-4",
    lg: "gap-6",
    xl: "gap-8",
  };

  const colMap = {
    1: "grid-cols-1",
    2: "grid-cols-2",
    3: "grid-cols-3",
    4: "grid-cols-4",
    6: "grid-cols-6",
    12: "grid-cols-12",
  };

  const smMap = sm ? { 1: "sm:grid-cols-1", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-4", 6: "sm:grid-cols-6", 12: "sm:grid-cols-12" } : {};
  const mdMap = md ? { 1: "md:grid-cols-1", 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-4", 6: "md:grid-cols-6", 12: "md:grid-cols-12" } : {};
  const lgMap = lg ? { 1: "lg:grid-cols-1", 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 6: "lg:grid-cols-6", 12: "lg:grid-cols-12" } : {};
  const xlMap = xl ? { 1: "xl:grid-cols-1", 2: "xl:grid-cols-2", 3: "xl:grid-cols-3", 4: "xl:grid-cols-4", 6: "xl:grid-cols-6", 12: "xl:grid-cols-12" } : {};

  return (
    <div
      className={cn(
        "grid",
        colMap[cols],
        sm && smMap[sm],
        md && mdMap[md],
        lg && lgMap[lg],
        xl && xlMap[xl],
        gapMap[gap],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
