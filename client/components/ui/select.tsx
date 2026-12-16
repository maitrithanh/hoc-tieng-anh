"use client";

import { animate } from "motion/react";
import * as SelectPrimitive from "@radix-ui/react-select";
import PaperIcon from "@/components/PaperIcon";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const Select = SelectPrimitive.Root;
export const SelectValue = SelectPrimitive.Value;

export function SelectTrigger({ className, children, ...props }: ComponentProps<typeof SelectPrimitive.Trigger>) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={cn("field-control group flex min-w-0 cursor-pointer items-center justify-between gap-2 text-start font-medium data-[placeholder]:text-muted-foreground", className)}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <PaperIcon name="chevron-down" className="size-4 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

/** Menu mở ra: mờ vào và phóng nhẹ (Radix gắn phần tử khi mở nên chạy ngay khi mount). */
const openMenu = (element: HTMLElement | null) => {
  if (element) animate(element, { opacity: [0.5, 1], scale: [0.98, 1] }, { duration: 0.16, ease: "easeOut" });
};

export function SelectContent({ className, children, ...props }: ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Content
      data-slot="select-content"
      ref={openMenu}
      position="popper"
      align="start"
      sideOffset={7}
      collisionPadding={12}
      className={cn("z-50 max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) overflow-hidden rounded-[var(--control-radius)] border border-solid border-border bg-popover text-popover-foreground shadow-lg", className)}
      {...props}
    >
      <SelectPrimitive.ScrollUpButton className="flex items-center justify-center py-1 text-muted-foreground">
        <PaperIcon name="chevron-up" className="size-4" />
      </SelectPrimitive.ScrollUpButton>
      <SelectPrimitive.Viewport className="p-1.5">{children}</SelectPrimitive.Viewport>
      <SelectPrimitive.ScrollDownButton className="flex items-center justify-center py-1 text-muted-foreground">
        <PaperIcon name="chevron-down" className="size-4" />
      </SelectPrimitive.ScrollDownButton>
    </SelectPrimitive.Content>
  );
}

export function SelectItem({ className, children, ...props }: ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn("relative flex min-h-10 cursor-default items-center rounded-[8px] py-1.5 pr-8 pl-2.5 text-sm select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[state=checked]:font-semibold data-[disabled]:opacity-50", className)}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="absolute end-2.5 inline-flex items-center text-primary">
        <PaperIcon name="check" className="size-4" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}
