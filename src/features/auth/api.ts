import { api, unwrap } from "@/lib/api-client"
import type { ApiResponse } from "@/types/api"

import type { DaUser, LoginResponse } from "./types"

// Raw HTTP calls for DA auth (/api/v1/app/auth). Components use the hooks in hooks.ts.

export async function login(body: { da_code: string; password: string; force?: boolean }) {
  const res = await api.post<ApiResponse<LoginResponse>>("/app/auth/login", body)
  return unwrap<LoginResponse>(res.data)
}

export async function getMe() {
  const res = await api.get<ApiResponse<DaUser>>("/app/auth/me")
  return unwrap<DaUser>(res.data)
}

export async function logout(refreshToken: string) {
  await api.post("/app/auth/logout", { refresh_token: refreshToken })
}

export async function changePassword(body: { old_password: string; new_password: string }) {
  await api.post("/app/auth/change-password", body)
}
