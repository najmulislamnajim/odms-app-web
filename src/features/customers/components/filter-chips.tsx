import { cn } from "@/lib/utils"

export interface ChipOption<T extends string> {
  value: T
  label: string
}

interface FilterChipsProps<T extends string> {
  label: string
  options: ChipOption<T>[]
  value: T
  onChange: (value: T) => void
}

/**
 * One row of pill buttons; exactly one is selected (black). The row scrolls
 * sideways when the pills don't fit the phone width.
 */
export function FilterChips<T extends string>({ label, options, value, onChange }: FilterChipsProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {options.map((option) => {
        const selected = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              "h-8 shrink-0 cursor-pointer rounded-full border px-3 text-[13px] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              selected
                ? "border-foreground bg-foreground font-medium text-background"
                : "bg-background hover:bg-accent"
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
