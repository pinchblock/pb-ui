import {
  Button,
  Dialog,
  DialogBody,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  type DialogPopupProps,
  DialogTitle,
  DialogTrigger,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
} from "@pinchblock/ui"

const WEEKS = [1, 2, 3, 4, 5, 6]

const SESSIONS = [
  { name: "Max strength", items: ["Back squat 4 x 5", "Bench press 4 x 5", "Pull-up 4 x 6"] },
  { name: "Power endurance", items: ["4 x 4 boulders", "Campus ladders 3 x 6"] },
  { name: "Easy aerobic", items: ["Run 40 min", "Mobility 15 min"] },
]

/** Week 6 is the lighter week; the others add a set every second week. */
function cellFor(item: string, week: number) {
  if (week === 6) return item.replace(/^(.*?)(\d+) x/, (_, name, sets) => `${name}${Math.max(1, Number(sets) - 2)} x`)
  return item.replace(/(\d+) x/, (_, sets) => `${Number(sets) + Math.floor((week - 1) / 2)} x`)
}

/** A six-week block grid: the content the 2xl size exists for. */
function WeekGrid() {
  return (
    <TableContainer>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Session</TableHead>
            {WEEKS.map((week) => (
              <TableHead key={week}>{week === 6 ? "Week 6 (lighter)" : `Week ${week}`}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {SESSIONS.flatMap((session) =>
            session.items.map((item, index) => (
              <TableRow key={`${session.name}-${item}`}>
                <TableCell className="font-medium">{index === 0 ? session.name : ""}</TableCell>
                {WEEKS.map((week) => (
                  <TableCell key={week} className={week === 6 ? "text-muted-foreground" : undefined}>
                    {cellFor(item, week)}
                  </TableCell>
                ))}
              </TableRow>
            )),
          )}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

/** One trigger plus a wide dialog holding the week grid. */
export function WideDialog({
  label,
  size,
  density,
}: {
  label: string
  size: DialogPopupProps["size"]
  density?: DialogPopupProps["density"]
}) {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary" />}>{label}</DialogTrigger>
      <DialogPopup size={size} density={density}>
        <DialogHeader>
          <DialogTitle>Strength block, weeks 1 to 6</DialogTitle>
          <DialogDescription>
            Three sessions a week, ramping one set every second week, week 6 lighter.
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          <WeekGrid />
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary" />}>Close</DialogClose>
          <DialogClose render={<Button />}>Send to athlete</DialogClose>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  )
}

/** A long body: the header and the actions stay put while it scrolls. */
export function ScrollingBodyDialog() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary" />}>Long body (xl)</DialogTrigger>
      <DialogPopup size="xl">
        <DialogHeader>
          <DialogTitle>Session history</DialogTitle>
          <DialogDescription>Every logged session this season, newest first.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <ul className="divide-y divide-border text-sm">
            {Array.from({ length: 40 }, (_, index) => (
              <li key={index} className="flex justify-between gap-4 py-2">
                <span className="text-foreground">Session {40 - index}: Max strength</span>
                <span className="tabular-nums text-muted-foreground">{55 + (index % 7) * 5} min</span>
              </li>
            ))}
          </ul>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary" />}>Close</DialogClose>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  )
}
