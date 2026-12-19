/** POST /app/auth/login response data. */
export interface LoginResponse {
  access_token: string
  refresh_token: string
  token_type: string
  must_reset: boolean
}

/**
 * GET /app/auth/me response data.
 * The backend sends da_code, da_name and depot_code today. The optional fields are
 * shown on the profile as soon as /me starts sending them.
 */
export interface DaUser {
  da_code: string
  da_name: string
  depot_code: string
  depot_name?: string | null
  mobile_no?: string | null
  designation?: string | null
}
