import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { useAuthStore } from "@/stores/auth-store"

import * as authApi from "./api"

export const meQueryKey = ["auth", "me"] as const

/** Signs in, saves the tokens, then loads the DA's profile. */
export function useLogin() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (vars: { da_code: string; password: string; force?: boolean }) => {
      const tokens = await authApi.login(vars)
      useAuthStore.getState().setSession({
        accessToken: tokens.access_token,
        refreshToken: tokens.refresh_token,
        mustReset: tokens.must_reset,
      })
      // /me works even before a must_reset password change (get_current_da_allow_reset).
      const me = await authApi.getMe()
      useAuthStore.getState().setUser(me)
      queryClient.setQueryData(meQueryKey, me)
      return { mustReset: tokens.must_reset, user: me }
    },
  })
}

/** The signed-in DA, loaded again from the server so changes show up. */
export function useMe() {
  const accessToken = useAuthStore((s) => s.accessToken)
  return useQuery({
    queryKey: meQueryKey,
    queryFn: async () => {
      const me = await authApi.getMe()
      useAuthStore.getState().setUser(me)
      return me
    },
    enabled: !!accessToken,
    // Show the saved copy at once while the fresh one loads.
    placeholderData: () => useAuthStore.getState().user ?? undefined,
  })
}

/** Ends the session on the server (best effort) and clears it here. */
export function useLogout() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async () => {
      const refreshToken = useAuthStore.getState().refreshToken
      if (refreshToken) await authApi.logout(refreshToken).catch(() => undefined)
    },
    onSettled: () => {
      useAuthStore.getState().clear()
      queryClient.clear()
    },
  })
}

/** Changes the password. The backend ends every session, so the DA logs in again. */
export function useChangePassword() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: authApi.changePassword,
    onSuccess: () => {
      useAuthStore.getState().clear()
      queryClient.clear()
    },
  })
}
