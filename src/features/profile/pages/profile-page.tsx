import { useNavigate } from "react-router"

import { DetailRows } from "@/components/common/detail-rows"
import { QueryError } from "@/components/common/query-error"
import { MobileShell } from "@/components/layout/mobile-shell"
import { PageHeader } from "@/components/layout/page-header"
import { UserAvatar } from "@/components/user-avatar"
import { useMe } from "@/features/auth/hooks"
import { depotLabel, roleLabel } from "@/features/auth/display"

/** The DA's own details from GET /app/auth/me (Figma "Profile"). Read only. */
export function ProfilePage() {
  const navigate = useNavigate()
  const me = useMe()
  const user = me.data

  return (
    <MobileShell>
      <PageHeader title="Profile" onBack={() => navigate("/menu")} />

      <div className="flex flex-1 flex-col px-6 pt-6">
        <div className="flex flex-col items-center text-center">
          <UserAvatar name={user?.da_name} className="size-20 text-3xl" />
          <h2 className="mt-3 text-xl font-semibold">{user?.da_name ?? "…"}</h2>
          <p className="mt-0.5 text-[15px] text-muted-foreground">{roleLabel(user)}</p>
        </div>

        <div className="mt-6 border-t">
          {me.isError && !user ? (
            <div className="mt-4">
              <QueryError error={me.error} onRetry={() => me.refetch()} />
            </div>
          ) : (
            <DetailRows
              className="border-b"
              rows={[
                { label: "SAP ID", value: user?.da_code },
                { label: "Mobile", value: user?.mobile_no },
                { label: "Depot", value: depotLabel(user) },
              ]}
            />
          )}
        </div>

        <div className="mt-auto space-y-3 py-8 text-center">
          <p className="text-[15px] font-semibold underline underline-offset-4">
            About ODMS · v{__APP_VERSION__}
          </p>
          <p className="text-sm text-muted-foreground">
            To change your details, contact your depot in-charge.
          </p>
        </div>
      </div>
    </MobileShell>
  )
}
