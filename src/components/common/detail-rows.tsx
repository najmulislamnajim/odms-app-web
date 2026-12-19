import { cn } from "@/lib/utils"

export interface DetailRow {
  label: string
  value?: string | null
}

/** Label on the left, value on the right, with lines between (Figma "Your details", Profile). */
export function DetailRows({ rows, className }: { rows: DetailRow[]; className?: string }) {
  return (
    <dl className={cn("divide-y", className)}>
      {rows
        .filter((row) => row.value)
        .map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-4 py-3.5 text-[15px]">
            <dt className="text-muted-foreground">{row.label}</dt>
            <dd className="text-right">{row.value}</dd>
          </div>
        ))}
    </dl>
  )
}
