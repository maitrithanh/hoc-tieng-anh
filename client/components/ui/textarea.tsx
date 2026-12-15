import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn("field-control block w-full min-w-0 resize-y py-3 selection:bg-primary selection:text-primary-foreground", className)}
      {...props}
    />
  );
}
