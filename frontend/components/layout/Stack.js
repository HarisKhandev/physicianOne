import { cn } from "@/lib/utils";

const gaps = {
  xs: "gap-1",
  sm: "gap-2",
  md: "gap-4",
  lg: "gap-6",
  xl: "gap-8",
};

export function Stack({ gap = "md", className, children, ...props }) {
  return (
    <div className={cn("flex flex-col", gaps[gap], className)} {...props}>
      {children}
    </div>
  );
}

export function HStack({ gap = "md", className, children, align = "center", ...props }) {
  const alignMap = {
    start: "items-start",
    center: "items-center",
    end: "items-end",
    stretch: "items-stretch",
  };

  return (
    <div className={cn("flex flex-row", gaps[gap], alignMap[align], className)} {...props}>
      {children}
    </div>
  );
}

export function VStack({ gap = "md", className, children, align = "stretch", ...props }) {
  const alignMap = {
    start: "items-start",
    center: "items-center",
    end: "items-end",
    stretch: "items-stretch",
  };

  return (
    <div className={cn("flex flex-col", gaps[gap], alignMap[align], className)} {...props}>
      {children}
    </div>
  );
}
