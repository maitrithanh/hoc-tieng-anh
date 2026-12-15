import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Input({ className, type, ...props }: ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn("field-control block w-full min-w-0 selection:bg-primary selection:text-primary-foreground", className)}
      {...props}
    />
  );
}
