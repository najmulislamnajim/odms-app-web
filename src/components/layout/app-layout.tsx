import { Outlet } from "react-router"

import { BottomNav } from "./bottom-nav"
import { MobileShell } from "./mobile-shell"

/** Screens with the bottom tab bar (Today, Invoices, Customers, Overdue, Menu). */
export function AppLayout() {
  return (
    <MobileShell>
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <BottomNav />
    </MobileShell>
  )
}
