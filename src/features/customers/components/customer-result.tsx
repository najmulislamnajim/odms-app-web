import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { ACTION_STYLES, getCustomerActions, type CustomerAction } from "../actions"
import type { CustomerSummary } from "../types"

interface CustomerResultProps<T extends CustomerSummary> {
  customer: T
  onAction: (action: CustomerAction, customer: T) => void
}

/** Small status label shown under the shop name. */
function Flag({ children, tone }: { children: React.ReactNode; tone: "red" | "grey" }) {
  return (
    <span
      className={cn(
        "rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap",
        tone === "red" ? "bg-danger-soft text-danger" : "bg-muted text-muted-foreground"
      )}
    >
      {children}
    </span>
  )
}

/**
 * One customer with its status labels and up to three action buttons.
 * Used by the search results and the customer list.
 */
export function CustomerResult<T extends CustomerSummary>({ customer, onAction }: CustomerResultProps<T>) {
  const actions = getCustomerActions(customer)
  const details = [customer.customer_id, customer.route_code, customer.mobile_no].filter(Boolean)
  const hasFlags =
    customer.has_pending_delivery || customer.has_pending_collection || customer.has_overdue || !customer.has_location

  return (
    <li className="py-4">
      <p className="font-semibold">{customer.shop_name}</p>
      <p className="mt-0.5 text-[13px] text-muted-foreground">{details.join(" · ")}</p>
      {customer.address && (
        <p className="mt-0.5 line-clamp-2 text-[13px] text-muted-foreground">{customer.address}</p>
      )}
      {hasFlags && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {customer.has_pending_delivery && <Flag tone="red">Delivery pending</Flag>}
          {customer.has_pending_collection && <Flag tone="red">Cash pending</Flag>}
          {customer.has_overdue && <Flag tone="red">Overdue</Flag>}
          {!customer.has_location && <Flag tone="grey">No location</Flag>}
        </div>
      )}

      <div className="mt-3 grid grid-cols-3 gap-2">
        {actions.map((action, i) => (
          <Button
            key={action.key}
            // Own colour per action; the most important one is filled, the rest tinted.
            className={cn(
              "h-14 flex-col gap-1 rounded-lg px-1 text-xs [&_svg:not([class*='size-'])]:size-[18px]",
              i === 0 ? ACTION_STYLES[action.key].solid : ACTION_STYLES[action.key].soft
            )}
            onClick={() => onAction(action, customer)}
          >
            <action.icon strokeWidth={1.75} />
            {action.label}
          </Button>
        ))}
      </div>
    </li>
  )
}
