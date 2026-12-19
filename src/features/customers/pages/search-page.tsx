import { Loader2, Search, SearchX, X } from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router"
import { toast } from "sonner"

import { QueryError } from "@/components/common/query-error"
import { MobileShell } from "@/components/layout/mobile-shell"
import { useDebouncedValue } from "@/lib/use-debounced-value"
import { useRecentSearchStore } from "@/stores/recent-search-store"

import type { CustomerAction } from "../actions"
import { CustomerResult } from "../components/customer-result"
import { MIN_SEARCH_LENGTH, useCustomerSearch } from "../hooks"
import type { CustomerSearchResult } from "../types"

/** Customer search (Figma search screen): type, see results with action buttons. */
export function SearchPage() {
  const navigate = useNavigate()
  const [text, setText] = useState("")
  const query = useDebouncedValue(text.trim(), 300)
  const search = useCustomerSearch(query)
  const { searches: recent, add: addRecent, clear: clearRecent } = useRecentSearchStore()

  const tooShort = query.length < MIN_SEARCH_LENGTH
  const results = tooShort ? [] : (search.data ?? [])
  // Still typing, or waiting for the server.
  const busy = text.trim() !== query || search.isFetching

  const onAction = (action: CustomerAction, customer: CustomerSearchResult) => {
    addRecent(query)
    // The screens behind these buttons come with their APIs.
    toast.info(`${action.label}: ${customer.shop_name}`, { description: "This screen is coming next." })
  }

  return (
    <MobileShell>
      <header className="sticky top-0 z-20 flex items-center gap-3 border-b bg-background px-4 py-3">
        <form
          role="search"
          className="flex h-11 flex-1 items-center gap-2 rounded-full border border-foreground px-4"
          onSubmit={(e) => {
            e.preventDefault()
            if (text.trim().length >= MIN_SEARCH_LENGTH) addRecent(text)
          }}
        >
          {busy && !tooShort ? (
            <Loader2 className="size-[18px] shrink-0 animate-spin text-muted-foreground" />
          ) : (
            <Search className="size-[18px] shrink-0" />
          )}
          <input
            type="search"
            autoFocus
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Shop name or customer ID"
            aria-label="Search customers"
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
        </form>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="cursor-pointer text-sm font-semibold underline underline-offset-2"
        >
          Cancel
        </button>
      </header>

      <div className="flex-1 px-5 pt-4 pb-8">
        {tooShort ? (
          <>
            <p className="text-sm text-muted-foreground">
              Type at least {MIN_SEARCH_LENGTH} letters of the shop name, or a customer ID.
            </p>
            {recent.length > 0 && (
              <section className="mt-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-medium text-muted-foreground">Recent searches</h2>
                  <button
                    type="button"
                    onClick={clearRecent}
                    className="cursor-pointer text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground"
                  >
                    Clear
                  </button>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {recent.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => setText(q)}
                      className="cursor-pointer rounded-full border px-3 py-1.5 text-[13px] hover:bg-accent"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </section>
            )}
          </>
        ) : search.isError && !search.data ? (
          <QueryError error={search.error} onRetry={() => search.refetch()} />
        ) : search.isPending ? (
          <ResultSkeleton />
        ) : results.length === 0 ? (
          <div className="flex flex-col items-center gap-3 pt-16 text-center text-muted-foreground">
            <SearchX className="size-10" strokeWidth={1.5} />
            <p className="text-sm">No customers found for “{query}”.</p>
          </div>
        ) : (
          <section className={busy ? "opacity-60 transition-opacity" : undefined}>
            <h2 className="text-sm font-medium text-muted-foreground">Customers · {results.length}</h2>
            <ul className="divide-y">
              {results.map((customer) => (
                <CustomerResult key={customer.customer_id} customer={customer} onAction={onAction} />
              ))}
            </ul>
          </section>
        )}
      </div>
    </MobileShell>
  )
}

/** Grey placeholder rows while the first results load. */
function ResultSkeleton() {
  return (
    <div aria-hidden className="space-y-6 pt-2">
      {[0, 1, 2].map((i) => (
        <div key={i} className="animate-pulse space-y-2">
          <div className="h-4 w-2/3 rounded bg-muted" />
          <div className="h-3 w-1/2 rounded bg-muted" />
          <div className="grid grid-cols-3 gap-2 pt-1">
            <div className="h-9 rounded-lg bg-muted" />
            <div className="h-9 rounded-lg bg-muted" />
            <div className="h-9 rounded-lg bg-muted" />
          </div>
        </div>
      ))}
    </div>
  )
}
