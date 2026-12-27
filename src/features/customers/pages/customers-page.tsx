import { CalendarX2, Loader2, Search, SearchX, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"

import { QueryError } from "@/components/common/query-error"
import { Button } from "@/components/ui/button"
import { useDebouncedValue } from "@/lib/use-debounced-value"

import { showActionComingSoon } from "../actions"
import { CustomerResult } from "../components/customer-result"
import { FilterChips, type ChipOption } from "../components/filter-chips"
import { useCustomerList, useTodayRoutes } from "../hooks"
import type { CustomerStatusFilter } from "../types"

const STATUS_OPTIONS: ChipOption<CustomerStatusFilter>[] = [
  { value: "all", label: "All" },
  { value: "to_deliver", label: "To deliver" },
  { value: "to_collect", label: "To collect" },
  { value: "overdue", label: "Overdue" },
  { value: "no_location", label: "No location" },
]

/**
 * The middle tab: customers on the routes the DA works today, customers with work
 * left first (the API sorts them). Filter by text, route and status.
 */
export function CustomersPage() {
  const [text, setText] = useState("")
  const [routeCode, setRouteCode] = useState("")
  const [status, setStatus] = useState<CustomerStatusFilter>("all")
  const search = useDebouncedValue(text.trim(), 300)

  const routes = useTodayRoutes()
  const list = useCustomerList({ search, route_code: routeCode, status })

  const customers = list.data?.pages.flatMap((page) => page.items) ?? []
  const total = list.data?.pages[0]?.pagination.total ?? 0
  const filtered = search !== "" || routeCode !== "" || status !== "all"
  // The DA has no invoices today, so there are no routes and no customers.
  const noRoutesToday = routes.data?.length === 0
  // Still typing, or new filters are loading over the old list.
  const busy = text.trim() !== search || (list.isFetching && !list.isFetchingNextPage)

  const routeOptions: ChipOption<string>[] = [
    { value: "", label: "All routes" },
    ...(routes.data ?? []).map((route) => ({ value: route.route_code, label: route.route_name })),
  ]

  return (
    <div className="flex flex-1 flex-col">
      <header className="sticky top-0 z-10 space-y-3 border-b bg-background px-4 pt-4 pb-3">
        <div className="flex items-baseline justify-between gap-3">
          <h1 className="text-2xl font-semibold">Customers</h1>
          {list.data && !noRoutesToday && (
            <p className="text-sm text-muted-foreground">
              {total} {filtered ? "found" : "today"}
            </p>
          )}
        </div>

        {!noRoutesToday && (
          <>
            <div className="flex h-11 items-center gap-2 rounded-full border bg-muted/60 px-4 focus-within:border-foreground focus-within:bg-background">
              {busy ? (
                <Loader2 className="size-[18px] shrink-0 animate-spin text-muted-foreground" />
              ) : (
                <Search className="size-[18px] shrink-0" />
              )}
              <input
                type="search"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Shop name or customer ID"
                aria-label="Filter customers"
                enterKeyHint="search"
                className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
              />
              {text && (
                <button
                  type="button"
                  aria-label="Clear"
                  onClick={() => setText("")}
                  className="-mr-1.5 flex size-7 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>
            {/* One route needs no route filter. */}
            {(routes.data?.length ?? 0) > 1 && (
              <FilterChips label="Route" options={routeOptions} value={routeCode} onChange={setRouteCode} />
            )}
            <FilterChips label="Status" options={STATUS_OPTIONS} value={status} onChange={setStatus} />
          </>
        )}
      </header>

      <div className="flex-1 px-5 pb-6">
        {noRoutesToday ? (
          <EmptyState
            icon={<CalendarX2 className="size-10" strokeWidth={1.5} />}
            title="No customers today"
            text="Customers of your routes show here once you have invoices for today."
          />
        ) : list.isError && !list.data ? (
          <div className="pt-4">
            <QueryError error={list.error} onRetry={() => list.refetch()} />
          </div>
        ) : list.isPending ? (
          <ListSkeleton />
        ) : customers.length === 0 ? (
          <EmptyState
            icon={<SearchX className="size-10" strokeWidth={1.5} />}
            title="No customers found"
            text={filtered ? "Try another name, route or status." : "No active customers on today's routes."}
          />
        ) : (
          <section className={busy ? "opacity-60 transition-opacity" : undefined}>
            <ul className="divide-y">
              {customers.map((customer) => (
                <CustomerResult
                  key={customer.customer_id}
                  customer={customer}
                  onAction={(action) => showActionComingSoon(action, customer.shop_name)}
                />
              ))}
            </ul>
            <LoadMore
              hasMore={list.hasNextPage}
              loading={list.isFetchingNextPage}
              failed={list.isFetchNextPageError}
              shown={customers.length}
              total={total}
              onLoadMore={() => list.fetchNextPage()}
            />
          </section>
        )}
      </div>
    </div>
  )
}

interface LoadMoreProps {
  hasMore: boolean
  loading: boolean
  failed: boolean
  shown: number
  total: number
  onLoadMore: () => void
}

/**
 * End of the list. Loads the next page by itself when it scrolls into view;
 * the button is there for when that fails or the browser can't tell.
 */
function LoadMore({ hasMore, loading, failed, shown, total, onLoadMore }: LoadMoreProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !hasMore || loading || failed) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) onLoadMore()
      },
      { rootMargin: "200px" }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [hasMore, loading, failed, onLoadMore])

  return (
    <div ref={ref} className="flex flex-col items-center gap-2 pt-2 text-center">
      <p className="text-xs text-muted-foreground">
        Showing {shown} of {total}
      </p>
      {hasMore && (
        <Button variant="outline" size="sm" onClick={onLoadMore} disabled={loading}>
          {loading && <Loader2 className="animate-spin" />}
          {failed ? "Try again" : "Show more"}
        </Button>
      )}
    </div>
  )
}

function EmptyState({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="flex flex-col items-center gap-2 pt-16 text-center text-muted-foreground">
      {icon}
      <p className="font-medium text-foreground">{title}</p>
      <p className="max-w-[280px] text-sm">{text}</p>
    </div>
  )
}

/** Grey placeholder rows while the first page loads. */
function ListSkeleton() {
  return (
    <div aria-hidden className="space-y-6 pt-6">
      {[0, 1, 2].map((i) => (
        <div key={i} className="animate-pulse space-y-2">
          <div className="h-4 w-2/3 rounded bg-muted" />
          <div className="h-3 w-1/2 rounded bg-muted" />
          <div className="grid grid-cols-3 gap-2 pt-1">
            <div className="h-14 rounded-lg bg-muted" />
            <div className="h-14 rounded-lg bg-muted" />
            <div className="h-14 rounded-lg bg-muted" />
          </div>
        </div>
      ))}
    </div>
  )
}
