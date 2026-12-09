"use client"

import { Slider as BaseSlider } from "@base-ui/react/slider"
import { cva } from "class-variance-authority"

import { cn } from "../../lib/cn.ts"

/**
 * Slider. Base UI Slider with primary track fill; the Pinchblock
 * effort-1-to-10 control. Pass an array value for a range slider
 * (thumbs are derived from the array length). Give each thumb an
 * accessible name via `aria-label` (single) or `getThumbAriaLabel`.
 * `size="lg"` gives a phone-sized thumb and a thicker track for a scale
 * that is the main question on a screen.
 */
export const sliderThumbVariants = cva(
  cn(
    "rounded-full border border-foreground bg-card shadow-card select-none",
    "transition-[box-shadow] duration-(--duration-fast) ease-(--ease-out)",
    "data-dragging:shadow-raised",
    "data-disabled:pointer-events-none",
  ),
  {
    variants: {
      size: {
        md: "size-4",
        lg: "size-7",
      },
    },
    defaultVariants: { size: "md" },
  },
)

const sliderControlClasses = { md: "py-2", lg: "py-3" } as const
const sliderTrackClasses = { md: "h-1.5", lg: "h-2" } as const

export interface SliderProps extends Omit<BaseSlider.Root.Props, "className"> {
  className?: string | undefined
  /** aria-label for the (single) thumb. */
  "aria-label"?: string
  /** aria-label per thumb for range sliders. */
  getThumbAriaLabel?: (index: number) => string
  /** `md` (default) for forms; `lg` for a scale that is the screen's main question. */
  size?: "md" | "lg" | undefined
}

export function Slider({
  className,
  "aria-label": ariaLabel,
  getThumbAriaLabel,
  size = "md",
  ...props
}: SliderProps) {
  const values = props.value ?? props.defaultValue
  const thumbCount = Array.isArray(values) ? values.length : 1
  return (
    <BaseSlider.Root
      className={cn("w-full data-disabled:opacity-50", className)}
      {...props}
    >
      <BaseSlider.Control className={cn("flex w-full touch-none items-center select-none", sliderControlClasses[size])}>
        <BaseSlider.Track className={cn("w-full rounded-full bg-muted select-none", sliderTrackClasses[size])}>
          <BaseSlider.Indicator className="rounded-full bg-foreground select-none" />
          {Array.from({ length: thumbCount }, (_, index) => (
            <BaseSlider.Thumb
              key={index}
              index={index}
              getAriaLabel={
                getThumbAriaLabel ??
                (ariaLabel !== undefined ? () => ariaLabel : undefined)
              }
              className={sliderThumbVariants({ size })}
            />
          ))}
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  )
}
