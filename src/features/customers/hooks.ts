import { keepPreviousData, useQuery } from "@tanstack/react-query"

import * as customersApi from "./api"

/** The backend needs at least this many characters (Query min_length=2). */
export const MIN_SEARCH_LENGTH = 2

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
