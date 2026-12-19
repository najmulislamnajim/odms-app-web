import { Search } from "lucide-react"
import { Link } from "react-router"

/** Looks like a search box; opens the search screen (Figma Today header). */
export function SearchBarLink() {
  return (
    <Link
      to="/search"
      className="flex h-12 items-center gap-3 rounded-full border bg-muted/60 px-4 hover:border-muted-foreground/60 focus-visible:outline-2 focus-visible:outline-ring"
    >
      <Search className="size-[18px] shrink-0" strokeWidth={2} />
      <span className="min-w-0">
        <span className="block text-sm font-medium">Search customers</span>
        <span className="block truncate text-xs text-muted-foreground">Shop name or customer ID</span>
      </span>
    </Link>
  )
}
