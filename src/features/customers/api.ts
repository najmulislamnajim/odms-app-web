import { api, unwrap } from "@/lib/api-client"
import type { ApiResponse } from "@/types/api"

import type { CustomerSearchResult } from "./types"

/** Search the DA's depot customers by shop name or exact customer ID (q: 2+ chars). */
export async function searchCustomers(q: string, limit = 20) {
  const res = await api.get<ApiResponse<CustomerSearchResult[]>>("/app/customers/search", {
    params: { q, limit },
  })
  return unwrap<CustomerSearchResult[]>(res.data)
}
