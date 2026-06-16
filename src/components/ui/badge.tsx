import * as React from "react";
import { cn } from "@/lib/utils";

const Badge = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { variant?: "default" | "featured" | "outline" }
>(({ className, variant = "default", ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors",
        variant === "default" &&
          "bg-blue-500/10 text-blue-400 border border-blue-500/20",
        variant === "featured" &&
          "bg-gradient-to-r from-violet-500/20 to-purple-500/20 text-violet-300 border border-violet-500/30",
        variant === "outline" &&
          "border border-white/10 text-zinc-400 bg-white/5",
        className
      )}
      {...props}
    />
  );
});
Badge.displayName = "Badge";

export { Badge };
