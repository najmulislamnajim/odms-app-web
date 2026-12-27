import { keepPreviousData, useInfiniteQuery, useQuery } from "@tanstack/react-query"

import * as customersApi from "./api"
import type { CustomerListFilters } from "./types"

/** The backend needs at least this many characters (Query min_length=2). */
export const MIN_SEARCH_LENGTH = 2

/** Customers per page of the customer list. */
export const CUSTOMER_PAGE_SIZE = 30

/** Customer search. Runs only for 2+ characters; keeps old results while the next ones load. */
export function useCustomerSearch(query: string) {
  const q = query.trim()
  return useQuery({
    queryKey: ["customers", "search", q],
    queryFn: () => customersApi.searchCustomers(q),
    enabled: q.length >= MIN_SEARCH_LENGTH,
    placeholderData: keepPreviousData,
    // Flags (pending, due) change during the day, so don't keep them long.
    staleTime: 10_000,
  })
}

/**
 * The DA's customer list, one page at a time. `fetchNextPage` loads the next page
 * until all `total` customers are in.
 */
export function useCustomerList(filters: CustomerListFilters) {
  return useInfiniteQuery({
    queryKey: ["customers", "list", filters],
    queryFn: ({ pageParam }) => customersApi.listCustomers(filters, pageParam, CUSTOMER_PAGE_SIZE),
    initialPageParam: 1,
    getNextPageParam: ({ pagination }) =>
      pagination.page * pagination.page_size < pagination.total ? pagination.page + 1 : undefined,
    placeholderData: keepPreviousData,
    staleTime: 10_000,
  })
}

/** Today's routes for the route filter. They only change when new invoices come in. */
export function useTodayRoutes() {
  return useQuery({
    queryKey: ["customers", "routes"],
    queryFn: customersApi.listTodayRoutes,
    staleTime: 5 * 60_000,
  })
}
