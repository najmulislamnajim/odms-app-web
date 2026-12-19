import {
  BadgePercent,
  CarFront,
  ChartColumn,
  ChevronRight,
  House,
  KeyRound,
  LogOut,
  MapPin,
  Moon,
  Package,
  CalendarDays,
  Warehouse,
  type LucideIcon,
} from "lucide-react"
import { useState } from "react"
import { Link } from "react-router"

import { UserAvatar } from "@/components/user-avatar"
import { LogoutSheet } from "@/features/auth/components/logout-sheet"
import { useMe } from "@/features/auth/hooks"
import { roleLabel } from "@/features/auth/display"
import { cn } from "@/lib/utils"

interface MenuItem {
  label: string
  icon: LucideIcon
  /** Page to open. Items without one are not built yet and show "Soon". */
  to?: string
}

const groups: { title: string; items: MenuItem[] }[] = [
  {
    title: "Daily work",
    items: [
      { label: "Home delivery", icon: House },
      { label: "Expired products", icon: Package },
      { label: "Visit customer", icon: CalendarDays },
      { label: "Customer location", icon: MapPin },
      { label: "Depot location", icon: Warehouse },
      { label: "Customer discount", icon: BadgePercent },
    ],
  },
  {
    title: "Tools",
    items: [
      { label: "Conveyance", icon: CarFront },
      { label: "Reports", icon: ChartColumn },
      { label: "End your day", icon: Moon },
    ],
  },
  {
    title: "Account",
    items: [{ label: "Change password", icon: KeyRound, to: "/change-password" }],
  },
]

function MenuRow({ item }: { item: MenuItem }) {
  const Icon = item.icon
  const content = (
    <>
      <Icon className="size-5 shrink-0" strokeWidth={1.75} />
      <span className="flex-1">{item.label}</span>
      {item.to ? (
        <ChevronRight className="size-4 text-muted-foreground" />
      ) : (
        <span className="text-[13px] text-muted-foreground">Soon</span>
      )}
    </>
  )
  const base = "flex h-11 items-center gap-3.5 text-[15px]"

  if (!item.to) return <div className={cn(base, "opacity-55")}>{content}</div>
  return (
    <Link
      to={item.to}
      className={cn(base, "-mx-2 rounded-lg px-2 hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring")}
    >
      {content}
    </Link>
  )
}

/** Menu tab (Figma "Menu"): profile card, feature list and log out. */
export function MenuPage() {
  const { data: user } = useMe()
  const [logoutOpen, setLogoutOpen] = useState(false)

  return (
    <div className="px-5 pt-8 pb-6">
      <h1 className="text-2xl font-semibold">Menu</h1>

      <Link
        to="/profile"
        className="mt-4 flex items-center gap-3 rounded-xl border p-3 hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
      >
        <UserAvatar name={user?.da_name} />
        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold">{user?.da_name ?? "…"}</span>
          <span className="block truncate text-sm text-muted-foreground">
            {roleLabel(user)}
            {user && ` · ${user.da_code}`}
          </span>
        </span>
        <ChevronRight className="size-5" />
      </Link>

      {groups.map((group) => (
        <section key={group.title} className="mt-5">
          <h2 className="mb-1 text-sm font-medium text-muted-foreground">{group.title}</h2>
          {group.items.map((item) => (
            <MenuRow key={item.label} item={item} />
          ))}
        </section>
      ))}

      <div className="mt-3 border-t pt-3">
        <button
          type="button"
          onClick={() => setLogoutOpen(true)}
          className="-mx-2 flex h-11 w-[calc(100%+1rem)] cursor-pointer items-center gap-3.5 rounded-lg px-2 text-[15px] text-primary hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
        >
          <LogOut className="size-5" strokeWidth={1.75} />
          Log out
        </button>
      </div>

      <LogoutSheet open={logoutOpen} onOpenChange={setLogoutOpen} />
    </div>
  )
}
