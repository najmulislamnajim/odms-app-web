import { api, unwrap, unwrapPage } from "@/lib/api-client"
import type { ApiResponse } from "@/types/api"

import type { CustomerListFilters, CustomerListItem, CustomerSearchResult, DaRoute } from "./types"

/** Search the DA's depot customers by shop name or exact customer ID (q: 2+ chars). */
export async function searchCustomers(q: string, limit = 20) {
  const res = await api.get<ApiResponse<CustomerSearchResult[]>>("/app/customers/search", {
    params: { q, limit },
  })
  return unwrap<CustomerSearchResult[]>(res.data)
}

/** Which API flag filter each quick filter sets. */
const STATUS_PARAMS: Record<CustomerListFilters["status"], Record<string, boolean>> = {
  all: {},
  to_deliver: { has_pending_delivery: true },
  to_collect: { has_pending_collection: true },
  overdue: { has_overdue: true },
  no_location: { has_location: false },
}

/**
 * One page of the DA's customer list: active customers on the routes the DA works
 * today, customers with work left first. Empty when the DA has no invoices today.
 */
export async function listCustomers(filters: CustomerListFilters, page: number, pageSize: number) {
  const res = await api.get<ApiResponse<CustomerListItem[]>>("/app/customers", {
    params: {
      // Leave out empty filters, so the API does not filter by them.
      search: filters.search || undefined,
      route_code: filters.route_code || undefined,
      ...STATUS_PARAMS[filters.status],
      page,
      page_size: pageSize,
    },
  })
  return unwrapPage<CustomerListItem>(res.data)
}

/** The routes the DA works today (has invoices on), for the route filter. */
export async function listTodayRoutes() {
  const res = await api.get<ApiResponse<DaRoute[]>>("/app/customers/routes")
  return unwrap<DaRoute[]>(res.data)
}
