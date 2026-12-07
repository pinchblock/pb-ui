"use client"

import { cva, type VariantProps } from "class-variance-authority"
import type * as React from "react"

import { cn } from "../lib/cn.ts"

/**
 * ActionBar. The bottom bar of a focus screen (guided workout runner,
 * step-by-step logging): the row of actions the thumb can always reach.
 *
 * The bar owns the layout, so the buttons inside stay plain. Wrap each
 * one in an ActionBarItem and mark the main action `grow`: it fills the
 * row while the others keep their own width. This is the one button row
 * that spans the screen (GUARDRAILS, "Buttons are as wide as their
 * label"); never stretch the buttons themselves.
 *
 * - surface: solid (default) or glass. Glass is the guardrail's focus
 *   screen carve-out, for bars that content scrolls under. Light themes
 *   collapse it to solid through --glass-filter.
 * - position: static in normal flow (the screen is a flex column),
 *   sticky, or fixed to the viewport. Inside a positioned preview box
 *   pass className="absolute inset-x-0 bottom-0".
 *
 * `aria-label` is required: the bar is a labelled group for screen
 * readers ("Workout controls").
 */
export const actionBarVariants = cva(
  cn(
    "z-30 flex w-full items-center gap-3 px-5 pt-3",
    /* Device inset, not a design value: clears the iOS home indicator
       and falls back to the bar's own padding everywhere else. */
    "pb-[max(env(safe-area-inset-bottom),calc(var(--spacing)*3))]",
  ),
  {
    variants: {
      surface: {
        solid: "border-t border-border bg-background",
        glass: "glass-footer",
      },
      position: {
        static: "",
        sticky: "sticky bottom-0",
        fixed: "fixed inset-x-0 bottom-0",
      },
    },
    defaultVariants: {
      surface: "solid",
      position: "static",
    },
  },
)

export interface ActionBarProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof actionBarVariants> {
  /** Required: names the group of actions for screen readers. */
  "aria-label": string
}

export function ActionBar({ className, surface, position, ...props }: ActionBarProps) {
  return (
    <div
      role="group"
      data-surface={surface ?? "solid"}
      className={cn(actionBarVariants({ surface, position }), className)}
      {...props}
    />
  )
}

export interface ActionBarItemProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Fills the space the other items leave; its button spans the slot. */
  grow?: boolean
}

/** One slot in an ActionBar. Holds exactly one Button or IconButton. */
export function ActionBarItem({ className, grow = false, ...props }: ActionBarItemProps) {
  return (
    <div
      data-grow={grow ? "" : undefined}
      className={cn("flex min-w-0", grow ? "flex-1 *:w-full" : "shrink-0", className)}
      {...props}
    />
  )
}
