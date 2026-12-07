import { CaretLeft, Pause } from "@phosphor-icons/react"

import { ActionBar, ActionBarItem, Button, IconButton } from "@pinchblock/ui"
import { CodeBlock, ExampleBlock, PageIntro, Showcase } from "../../sink/showcase.tsx"

function Controls({ surface }: { surface: "solid" | "glass" }) {
  return (
    <ActionBar aria-label="Workout controls" surface={surface} className="absolute inset-x-0 bottom-0">
      <ActionBarItem>
        <Button variant="secondary" size="2xl">
          <CaretLeft aria-hidden />
          Back
        </Button>
      </ActionBarItem>
      <ActionBarItem>
        <IconButton aria-label="Pause session" variant="secondary" size="2xl">
          <Pause />
        </IconButton>
      </ActionBarItem>
      <ActionBarItem grow>
        <Button size="2xl">Done</Button>
      </ActionBarItem>
    </ActionBar>
  )
}

function Screen({ surface }: { surface: "solid" | "glass" }) {
  return (
    <div className="relative h-96 max-w-sm overflow-hidden rounded-xl border border-border bg-background">
      <div className="h-full space-y-3 overflow-y-auto p-5 pb-28">
        {["Push-up", "Split squat", "Plank", "Glute bridge", "Jump rope", "Hip mobility flow"].map((name) => (
          <div key={name} className="rounded-xl border border-border bg-card p-4">
            <p className="text-sm font-semibold">{name}</p>
            <p className="text-xs text-muted-foreground">3 sets of 8</p>
          </div>
        ))}
      </div>
      <Controls surface={surface} />
    </div>
  )
}

export default function ActionBarPage() {
  return (
    <div>
      <PageIntro
        title="ActionBar"
        description="The bottom bar of a focus screen. It lays out its own items across the width: the item marked grow fills the row, the others keep their size. Bottom padding clears the iOS home indicator."
        use="Use on screens that own the whole viewport and have one main action per step: the guided workout runner, step-by-step logging. It is the only button row that spans the screen; everywhere else buttons stay as wide as their label. For app navigation use MobileTabBar."
      />

      <Showcase title="Solid" hint="The default: a hairline and the page background. Use it when nothing scrolls behind the bar.">
        <Screen surface="solid" />
      </Showcase>

      <Showcase
        title="Glass"
        hint="For bars that content scrolls under. Dark themes blur; light themes collapse to solid through --glass-filter."
      >
        <Screen surface="glass" />
      </Showcase>

      <ExampleBlock title="One action" description="A single grow item reads as the screen's main button.">
        <div className="relative h-24 max-w-sm overflow-hidden rounded-xl border border-border bg-background">
          <ActionBar aria-label="Finish" className="absolute inset-x-0 bottom-0">
            <ActionBarItem grow>
              <Button size="2xl">Save session</Button>
            </ActionBarItem>
          </ActionBar>
        </div>
      </ExampleBlock>

      <CodeBlock
        code={`<ActionBar aria-label="Workout controls" surface="glass" position="sticky">
  <ActionBarItem>
    <Button variant="secondary" size="2xl">Back</Button>
  </ActionBarItem>
  <ActionBarItem>
    <IconButton aria-label="Pause session" variant="secondary" size="2xl"><Pause /></IconButton>
  </ActionBarItem>
  <ActionBarItem grow>
    <Button size="2xl">Done</Button>
  </ActionBarItem>
</ActionBar>`}
      />
    </div>
  )
}
