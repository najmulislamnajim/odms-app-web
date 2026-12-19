/** One item of GET /app/customers/search (DaCustomerSearchResult in the backend). */
export interface CustomerSearchResult {
  customer_id: string
  shop_name: string
  customer_name: string | null
  address: string | null
  mobile_no: string | null
  route_code: string
  /** This DA has today's invoices for the customer, not delivered yet. */
  is_delivery_pending: boolean
  /** This DA delivered today but has not collected the cash yet. */
  is_collection_pending: boolean
  /** Older invoices still unpaid (any DA). */
  has_due: boolean
  /** The customer's location is saved. */
  has_location: boolean
}
