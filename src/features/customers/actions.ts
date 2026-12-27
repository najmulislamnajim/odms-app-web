import { Banknote, CalendarPlus, HandCoins, MapPin, Truck, type LucideIcon } from "lucide-react"
import { toast } from "sonner"

import type { CustomerFlags } from "./types"

export type CustomerActionKey = "deliver" | "collect_cash" | "collect_due" | "add_visit" | "location"

export interface CustomerAction {
  key: CustomerActionKey
  label: string
  icon: LucideIcon
}

/**
 * Each action has its own colour so a DA can tell them apart at a glance.
 * `solid` is for the most important button of a customer, `soft` for the others.
 */
export const ACTION_STYLES: Record<CustomerActionKey, { solid: string; soft: string }> = {
  deliver: {
    solid: "bg-[#1d4ed8] text-white hover:bg-[#1e40af] active:bg-[#1e40af]",
    soft: "bg-[#e8effd] text-[#1d4ed8] hover:bg-[#d6e2fb] active:bg-[#d6e2fb]",
  },
  collect_cash: {
    solid: "bg-[#15803d] text-white hover:bg-[#166534] active:bg-[#166534]",
    soft: "bg-[#e6f5eb] text-[#15803d] hover:bg-[#d2edda] active:bg-[#d2edda]",
  },
  collect_due: {
    solid: "bg-[#c2410c] text-white hover:bg-[#9a3412] active:bg-[#9a3412]",
    soft: "bg-[#fdefe6] text-[#c2410c] hover:bg-[#fbdfcc] active:bg-[#fbdfcc]",
  },
  add_visit: {
    solid: "bg-[#6d28d9] text-white hover:bg-[#5b21b6] active:bg-[#5b21b6]",
    soft: "bg-[#f0eafd] text-[#6d28d9] hover:bg-[#e2d6fb] active:bg-[#e2d6fb]",
  },
  location: {
    solid: "bg-[#0e7490] text-white hover:bg-[#155e75] active:bg-[#155e75]",
    soft: "bg-[#e3f4f7] text-[#0e7490] hover:bg-[#cdeaf0] active:bg-[#cdeaf0]",
  },
}

/** How many buttons a customer card shows. */
export const MAX_ACTIONS = 3

/**
 * Buttons for one customer, most important first, cut to MAX_ACTIONS:
 * 1 Deliver, 2 Collect cash, 3 Collect due (each only when its flag is on),
 * 4 Add visit, 5 Set/Update location (always possible).
 */
export function getCustomerActions(customer: CustomerFlags): CustomerAction[] {
  const actions: CustomerAction[] = []
  if (customer.has_pending_delivery) actions.push({ key: "deliver", label: "Deliver", icon: Truck })
  if (customer.has_pending_collection) {
    actions.push({ key: "collect_cash", label: "Collect cash", icon: Banknote })
  }
  if (customer.has_overdue) actions.push({ key: "collect_due", label: "Collect due", icon: HandCoins })
  actions.push({ key: "add_visit", label: "Add visit", icon: CalendarPlus })
  actions.push({
    key: "location",
    label: customer.has_location ? "Update location" : "Set location",
    icon: MapPin,
  })
  return actions.slice(0, MAX_ACTIONS)
}

/** The screens behind the buttons come with their APIs; until then a button only says so. */
export function showActionComingSoon(action: CustomerAction, shopName: string) {
  toast.info(`${action.label}: ${shopName}`, { description: "This screen is coming next." })
}
