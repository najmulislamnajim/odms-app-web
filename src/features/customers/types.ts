/** Action flags every customer row carries (CustomerFlagsOut in the backend). */
export interface CustomerFlags {
  /** This DA has today's invoices for the customer, not delivered yet. */
  has_pending_delivery: boolean
  /** This DA delivered today but has not collected the cash yet. */
  has_pending_collection: boolean
  /** Older delivered invoices still unpaid (any DA). */
  has_overdue: boolean
  /** The customer's location is saved. */
  has_location: boolean
  /** The customer's shop photo is saved. */
  has_photo: boolean
}

/** The fields a customer card shows, shared by search results and the customer list. */
export interface CustomerSummary extends CustomerFlags {
  customer_id: string
  shop_name: string
  customer_name: string | null
  address: string | null
  mobile_no: string | null
  route_code: string
}

/** One item of GET /app/customers/search (DaCustomerSearchResult in the backend). */
export type CustomerSearchResult = CustomerSummary

/** One item of GET /app/customers (CustomerListItem in the backend). */
export interface CustomerListItem extends CustomerSummary {
  upazila: string | null
  district: string | null
  customer_group: string | null
  route_name: string
  depot_code: string
  depot_name: string
  active: boolean
  latitude: number | null
  longitude: number | null
  /** e.g. /api/v1/media/customers/C001-1a2b.jpg, null when there is no photo. */
  photo_url: string | null
}

/** One item of GET /app/customers/routes: a route the DA works today. */
export interface DaRoute {
  route_code: string
  route_name: string
}

/** Quick filters on the customer list. Each one maps to one flag filter of the API. */
export type CustomerStatusFilter = "all" | "to_deliver" | "to_collect" | "overdue" | "no_location"

/** Filters the customer list screen sends to GET /app/customers. */
export interface CustomerListFilters {
  search: string
  /** Empty string means all of today's routes. */
  route_code: string
  status: CustomerStatusFilter
}
