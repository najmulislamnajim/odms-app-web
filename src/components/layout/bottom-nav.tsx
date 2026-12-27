import { CircleUserRound, Clock, FileText, House, Store } from "lucide-react"
import { NavLink } from "react-router"

import { cn } from "@/lib/utils"

const tabs = [
  { to: "/", label: "Today", icon: House, end: true },
  { to: "/invoices", label: "Invoices", icon: FileText },
  { to: "/customers", label: "Customers", icon: Store },
  { to: "/overdue", label: "Overdue", icon: Clock },
  { to: "/menu", label: "Menu", icon: CircleUserRound },
]

/** The five tabs at the bottom of the app (Figma). The active tab is red. */
export function BottomNav() {
  return (
    <nav className="sticky bottom-0 z-20 grid shrink-0 grid-cols-5 border-t bg-background pb-[env(safe-area-inset-bottom)]">
      {tabs.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            cn(
              "flex h-16 flex-col items-center justify-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
              isActive && "font-semibold text-primary hover:text-primary"
            )
          }
        >
          <Icon className="size-[22px]" strokeWidth={1.75} />
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
