"use client"

import { Button as BaseButton } from "@base-ui/react/button"
import { cva } from "class-variance-authority"
import { Backspace } from "@phosphor-icons/react"
import type * as React from "react"

import { cn } from "../../lib/cn.ts"

/**
 * NumberPad. An in-app keypad for typing a number without the system
 * keyboard: reps, weight and minutes in the gym, where the phone
 * keyboard covers the screen and its keys are small.
 *
 * The pad edits TEXT, not a number: `value` is what has been typed so
 * far ("", "12", "12.5") and the consumer parses it when the entry is
 * confirmed. That keeps half-typed states such as "12." representable.
 * Pair it with a display of the value and a confirm Button, usually in
 * a Sheet opened from a NumberField (`inputMode="none"`).
 *
 * Keys are 56px tall. A hardware keyboard works while focus is inside
 * the pad: digits, Backspace, and "." or "," for the decimal key.
 */
export const numberPadKeyVariants = cva(
  cn(
    "flex h-14 items-center justify-center rounded-full bg-secondary select-none",
    "text-xl font-semibold tabular-nums text-foreground",
    "transition-[background-color,transform] duration-(--duration-fast) ease-(--ease-out)",
    "hover:bg-accent active:scale-[0.98]",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:size-6 [&_svg]:shrink-0",
  ),
)

const DIGITS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"] as const

export interface NumberPadProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** What has been typed so far, as text. */
  value: string
  onValueChange: (value: string) => void
  /** Shows the decimal key. Leave off for whole numbers (reps, sets). */
  decimal?: boolean
  /** Written into the value and shown on the decimal key: "." or ",". */
  decimalSeparator?: string
  /** Longest value the pad will build, in characters. */
  maxLength?: number
  /** Required: names the pad for screen readers ("Enter weight"). */
  "aria-label": string
  /** Accessible name of the delete key; pass localized text. */
  backspaceLabel?: string
  /** Accessible name of the decimal key; pass localized text. */
  decimalLabel?: string
}

export function NumberPad({
  className,
  value,
  onValueChange,
  decimal = false,
  decimalSeparator = ".",
  maxLength = 6,
  backspaceLabel = "Delete last digit",
  decimalLabel = "Decimal point",
  onKeyDown,
  ...props
}: NumberPadProps) {
  const full = value.length >= maxLength

  function pressDigit(digit: string) {
    if (value === "0") {
      onValueChange(digit)
      return
    }
    if (!full) onValueChange(value + digit)
  }

  function pressDecimal() {
    if (!decimal || full || value.includes(decimalSeparator)) return
    onValueChange((value === "" ? "0" : value) + decimalSeparator)
  }

  function pressBackspace() {
    if (value !== "") onValueChange(value.slice(0, -1))
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event)
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return
    if (event.key >= "0" && event.key <= "9" && event.key.length === 1) {
      event.preventDefault()
      pressDigit(event.key)
    } else if (event.key === "Backspace") {
      event.preventDefault()
      pressBackspace()
    } else if (event.key === "." || event.key === ",") {
      event.preventDefault()
      pressDecimal()
    }
  }

  return (
    <div
      role="group"
      className={cn("grid w-full grid-cols-3 gap-2", className)}
      onKeyDown={handleKeyDown}
      {...props}
    >
      {DIGITS.map((digit) => (
        <BaseButton
          key={digit}
          className={numberPadKeyVariants()}
          onClick={() => pressDigit(digit)}
        >
          {digit}
        </BaseButton>
      ))}
      {decimal ? (
        <BaseButton
          aria-label={decimalLabel}
          disabled={full || value.includes(decimalSeparator)}
          className={numberPadKeyVariants()}
          onClick={pressDecimal}
        >
          <span aria-hidden>{decimalSeparator}</span>
        </BaseButton>
      ) : (
        <span aria-hidden />
      )}
      <BaseButton className={numberPadKeyVariants()} onClick={() => pressDigit("0")}>
        0
      </BaseButton>
      <BaseButton
        aria-label={backspaceLabel}
        disabled={value === ""}
        className={cn(numberPadKeyVariants(), "bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground")}
        onClick={pressBackspace}
      >
        <Backspace aria-hidden />
      </BaseButton>
    </div>
  )
}
