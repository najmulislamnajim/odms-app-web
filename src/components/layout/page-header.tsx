import { ChevronLeft } from "lucide-react"

import { cn } from "@/lib/utils"

interface PageHeaderProps {
  title?: string
  /** Shows a back arrow on the left that calls this. */
  onBack?: () => void
  className?: string
}

/** Top bar with an optional back arrow and a centred title (Figma: Log in, Profile). */
export function PageHeader({ title, onBack, className }: PageHeaderProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-20 grid h-14 shrink-0 grid-cols-[48px_1fr_48px] items-center bg-background",
        title && "border-b",
        className
      )}
    >
      {onBack ? (
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="ml-2 flex size-10 cursor-pointer items-center justify-center rounded-full hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
        >
          <ChevronLeft className="size-6" />
        </button>
      ) : (
        <span />
      )}
      {title && <h1 className="text-center text-[17px] font-semibold">{title}</h1>}
    </header>
  )
}
