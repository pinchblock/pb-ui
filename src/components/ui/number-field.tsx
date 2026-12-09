"use client"

import { NumberField as BaseNumberField } from "@base-ui/react/number-field"
import { cva, type VariantProps } from "class-variance-authority"
import { DotsSixVertical, Minus, Plus } from "@phosphor-icons/react"
import type * as React from "react"

import { cn } from "../../lib/cn.ts"

/**
 * NumberField. Base UI NumberField family composed into one control,
 * styled like Input: bordered group with decrement / input / increment.
 * min, max, step, largeStep, smallStep, snapOnStep, format
 * (Intl.NumberFormatOptions), locale, value/onValueChange all pass
 * through to Base UI Root. Inside a Field it picks up label
 * association and data-invalid for free; standalone, set `aria-label`
 * and `aria-invalid` here (they are forwarded to the inner input).
 * Keyboard: arrows step, shift+arrow steps by largeStep, Home/End
 * jump to min/max.
 *
 * variant="split" lays the control out for a focus screen (the guided
 * workout runner): two separate round stepper buttons with the value
 * between them and no shared border, so each target is a full button
 * a thumb can hit without looking. The group hugs its content instead
 * of filling the row.
 */
export const numberFieldGroupVariants = cva(
  "flex data-disabled:pointer-events-none data-disabled:opacity-50",
  {
    variants: {
      variant: {
        joined: cn(
          "w-full min-w-0 items-stretch overflow-hidden rounded-md border border-input bg-input-background",
          "transition-[border-color,background-color,box-shadow] duration-(--duration-fast) ease-(--ease-out)",
          /* The inner input suppresses its own outline, so the group carries
             the visible focus indicator: a real ring, not just a border tint. */
          "focus-within:border-ring focus-within:ring-2 focus-within:ring-ring",
          "hover:not-focus-within:border-border-strong",
          "data-invalid:border-destructive has-aria-invalid:border-destructive",
        ),
        /* Split: the value carries its own focus ring and invalid border. */
        split: "w-auto items-center gap-1",
      },
      size: {
        sm: "h-8",
        md: "h-9",
        lg: "h-10",
        xl: "h-12",
        "2xl": "h-14",
      },
    },
    defaultVariants: {
      variant: "joined",
      size: "md",
    },
  },
)

/** Steppers hold a w-9 touch floor in sm/md and are square with the field from lg up. */
export const numberFieldButtonVariants = cva(
  cn(
    "flex shrink-0 items-center justify-center select-none",
    "transition-[background-color,color] duration-(--duration-fast) ease-(--ease-out)",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ),
  {
    variants: {
      variant: {
        joined: "text-muted-foreground hover:bg-muted hover:text-foreground",
        /* Split steppers are round buttons as tall as the field, so they stay square. */
        split: "h-full rounded-full bg-secondary text-secondary-foreground hover:bg-muted",
      },
      size: {
        sm: "w-9",
        md: "w-9",
        lg: "w-10",
        xl: "w-12 [&_svg:not([class*='size-'])]:size-5",
        "2xl": "w-14 [&_svg:not([class*='size-'])]:size-5",
      },
    },
    compoundVariants: [{ variant: "split", size: "sm", className: "w-8" }],
    defaultVariants: {
      variant: "joined",
      size: "md",
    },
  },
)

const inputSizeClasses = {
  sm: "px-2 text-xs",
  md: "px-2.5 text-sm",
  lg: "px-3 text-sm",
  xl: "px-3 text-base",
  "2xl": "px-3 text-xl font-semibold",
} as const

/** Split values have a fixed width so the steppers do not move as the number grows. */
const splitInputSizeClasses = {
  sm: "w-10 text-xs",
  md: "w-12 text-sm",
  lg: "w-14 text-base",
  xl: "w-16 text-xl font-semibold",
  "2xl": "w-19 text-3xl font-bold",
} as const

export interface NumberFieldProps
  extends Omit<BaseNumberField.Root.Props, "className">,
    VariantProps<typeof numberFieldGroupVariants> {
  className?: string | undefined
  /** Placeholder for the inner input. */
  placeholder?: string
  /** Accessible name for the inner input when not inside a Field with a label. */
  "aria-label"?: string
  /** Marks the inner input invalid and paints the border destructive. */
  "aria-invalid"?: React.AriaAttributes["aria-invalid"]
  /**
   * Adds a pointer-drag scrub handle before the steppers (Base UI
   * ScrubArea). Pointer-only affordance; keyboard stepping is
   * unaffected. Off by default.
   */
  scrub?: boolean
  /**
   * Forwarded to the inner input. "none" keeps the system keyboard
   * closed on touch devices so a NumberPad can take over; hardware
   * keyboards and arrow keys still work.
   */
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"]
  /** Fires when the value itself is tapped or clicked (open a NumberPad here). */
  onInputClick?: React.MouseEventHandler<HTMLInputElement>
}

export function NumberField({
  className,
  size,
  variant,
  placeholder,
  "aria-label": ariaLabel,
  "aria-invalid": ariaInvalid,
  scrub = false,
  inputMode,
  onInputClick,
  ...props
}: NumberFieldProps) {
  const split = variant === "split"
  const sizeKey = size ?? "md"
  return (
    <BaseNumberField.Root className={cn(split ? "w-auto shrink-0" : "w-full min-w-0", className)} {...props}>
      <BaseNumberField.Group className={numberFieldGroupVariants({ size, variant })}>
        {scrub && (
          /* Value scrub, not reorder drag: ew-resize is the platform cursor for it. */
          <BaseNumberField.ScrubArea className="flex shrink-0 cursor-ew-resize touch-none items-center border-e border-input px-1.5 text-faint-foreground">
            <DotsSixVertical aria-hidden className="size-4" />
          </BaseNumberField.ScrubArea>
        )}
        {/* Base UI labels the steppers (Decrease/Increase) and keeps them
            out of the tab order; keyboard users step with the arrow keys. */}
        <BaseNumberField.Decrement
          className={cn(numberFieldButtonVariants({ size, variant }), !split && "border-e border-input")}
        >
          <Minus aria-hidden />
        </BaseNumberField.Decrement>
        <BaseNumberField.Input
          placeholder={placeholder}
          aria-label={ariaLabel}
          aria-invalid={ariaInvalid}
          inputMode={inputMode}
          onClick={onInputClick}
          className={cn(
            "h-full bg-transparent text-center tabular-nums text-foreground",
            "placeholder:text-faint-foreground",
            "outline-none focus-visible:outline-none",
            split
              ? cn(
                  "shrink-0 rounded-md px-0 focus-visible:ring-2 focus-visible:ring-ring",
                  "aria-invalid:border aria-invalid:border-destructive",
                  /* A value that opens a NumberPad reads as tappable. */
                  onInputClick && "border border-input bg-input-background",
                  splitInputSizeClasses[sizeKey],
                )
              : cn("w-full min-w-0 flex-1", inputSizeClasses[sizeKey]),
          )}
        />
        <BaseNumberField.Increment
          className={cn(numberFieldButtonVariants({ size, variant }), !split && "border-s border-input")}
        >
          <Plus aria-hidden />
        </BaseNumberField.Increment>
      </BaseNumberField.Group>
    </BaseNumberField.Root>
  )
}
