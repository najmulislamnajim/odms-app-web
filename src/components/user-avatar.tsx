import { cn } from "@/lib/utils"

/** Black circle with the first letter of the name (Figma menu and profile). */
export function UserAvatar({ name, className }: { name?: string; className?: string }) {
  const initial = name?.trim().charAt(0).toUpperCase() || "?"
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-full bg-foreground font-semibold text-background",
        className
      )}
    >
      {initial}
    </span>
  )
}
