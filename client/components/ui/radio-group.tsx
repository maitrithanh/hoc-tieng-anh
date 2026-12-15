"use client";

import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function RadioGroup(props: ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return <RadioGroupPrimitive.Root data-slot="radio-group" {...props} />;
}

export function RadioGroupItem({ className, children, ...props }: ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn("inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full border border-solid border-input bg-field p-0 text-primary shadow-xs transition-[border-color,box-shadow] disabled:cursor-default data-[state=checked]:border-primary", className)}
      {...props}
    >
      {children ?? <RadioGroupPrimitive.Indicator className="size-2.5 rounded-full bg-current" />}
    </RadioGroupPrimitive.Item>
  );
}
