import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { ACTION_STYLES, getCustomerActions, type CustomerAction } from "../actions"
import type { CustomerSearchResult } from "../types"

interface CustomerResultProps {
  customer: CustomerSearchResult
  onAction: (action: CustomerAction, customer: CustomerSearchResult) => void
}

/** Small status label shown next to the shop name. */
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

/** One customer in the search list, with up to three action buttons. */
export function CustomerResult({ customer, onAction }: CustomerResultProps) {
  const actions = getCustomerActions(customer)
  const details = [customer.customer_id, customer.route_code, customer.mobile_no].filter(Boolean)
  const hasFlags =
    customer.is_delivery_pending || customer.is_collection_pending || customer.has_due || !customer.has_location

  return (
    <li className="py-4">
      <p className="font-semibold">{customer.shop_name}</p>
      <p className="mt-0.5 text-[13px] text-muted-foreground">{details.join(" · ")}</p>
      {customer.address && (
        <p className="mt-0.5 line-clamp-2 text-[13px] text-muted-foreground">{customer.address}</p>
      )}
      {hasFlags && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {customer.is_delivery_pending && <Flag tone="red">Delivery pending</Flag>}
          {customer.is_collection_pending && <Flag tone="red">Cash pending</Flag>}
          {customer.has_due && <Flag tone="red">Due</Flag>}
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
