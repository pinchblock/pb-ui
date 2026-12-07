import { useState } from "react"

import { Button, NumberField, NumberPad } from "@pinchblock/ui"
import { CodeBlock, ExampleBlock, PageIntro, Showcase } from "../../sink/showcase.tsx"

function Display({ value, unit }: { value: string; unit: string }) {
  return (
    <p className="mb-4 text-center text-4xl font-semibold tabular-nums" aria-live="polite">
      {value === "" ? <span className="text-faint-foreground">0</span> : value}
      <span className="ms-2 text-base font-medium text-muted-foreground">{unit}</span>
    </p>
  )
}

export default function NumberPadPage() {
  const [reps, setReps] = useState("8")
  const [weight, setWeight] = useState("22.5")
  const [saved, setSaved] = useState<number | null>(20)
  const [draft, setDraft] = useState<string | null>(null)

  return (
    <div>
      <PageIntro
        title="NumberPad"
        description="An in-app keypad with 56px keys. It edits text, not a number, so half-typed values such as '12.' stay representable; the consumer parses on confirm. Digits, Backspace and the decimal key also work from a hardware keyboard while focus is inside the pad."
        use="Use where a number is typed with one hand and the system keyboard would cover the screen: reps, weight and minutes while logging a workout. For small adjustments use NumberField steppers; pair the two by opening the pad from the field's value."
      />

      <Showcase title="Whole numbers" hint="No decimal key. A leading zero is replaced by the first digit.">
        <div className="mx-auto max-w-xs">
          <Display value={reps} unit="reps" />
          <NumberPad aria-label="Enter reps" value={reps} onValueChange={setReps} maxLength={3} />
        </div>
      </Showcase>

      <Showcase title="Decimals" hint="decimal shows the separator key; decimalSeparator takes ',' for comma locales.">
        <div className="mx-auto max-w-xs">
          <Display value={weight} unit="kg" />
          <NumberPad aria-label="Enter weight" value={weight} onValueChange={setWeight} decimal />
        </div>
      </Showcase>

      <ExampleBlock
        title="Opened from a NumberField"
        description="inputMode='none' keeps the system keyboard closed on phones; tapping the value opens the pad, and the steppers still nudge it."
      >
        <div className="mx-auto max-w-xs space-y-4">
          <NumberField
            size="2xl"
            aria-label="Weight in kilograms"
            value={saved}
            onValueChange={setSaved}
            min={0}
            step={2.5}
            inputMode="none"
            onInputClick={() => setDraft(saved == null ? "" : String(saved))}
          />
          {draft != null ? (
            <div className="rounded-xl border border-border bg-card p-4">
              <Display value={draft} unit="kg" />
              <NumberPad aria-label="Enter weight" value={draft} onValueChange={setDraft} decimal />
              <div className="mt-4 flex justify-end gap-2">
                <Button variant="ghost" size="xl" onClick={() => setDraft(null)}>
                  Cancel
                </Button>
                <Button
                  size="xl"
                  onClick={() => {
                    setSaved(draft === "" ? null : Number(draft))
                    setDraft(null)
                  }}
                >
                  Set weight
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      </ExampleBlock>

      <CodeBlock
        code={`const [text, setText] = useState("")

<NumberPad
  aria-label="Enter weight"
  value={text}
  onValueChange={setText}
  decimal
  backspaceLabel={t("Delete last digit")}
  decimalLabel={t("Decimal point")}
/>`}
      />
    </div>
  )
}
