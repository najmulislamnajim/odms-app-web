import { useEffect, useState } from "react"

import { DetailRows } from "@/components/common/detail-rows"
import { QueryError } from "@/components/common/query-error"
import { useMe } from "@/features/auth/hooks"
import { SearchBarLink } from "@/features/customers/components/search-bar-link"
import { depotLabel, roleLabel, shortName } from "@/features/auth/display"
import { dhakaTimeParts, formatDhakaDate, greeting } from "@/lib/dhaka-time"

/** Re-renders every second so the clock's seconds tick. */
function useNow() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1_000)
    return () => clearInterval(id)
  }, [])
  return now
}

/** Start-of-day screen (Figma "Good morning, Rahim"). Work/attendance comes later. */
export function TodayPage() {
  const now = useNow()
  const me = useMe()
  const user = me.data
  const name = shortName(user?.da_name)
  const clock = dhakaTimeParts(now)

  return (
    <div className="flex flex-1 flex-col px-5 pt-4 pb-6">
      <SearchBarLink />

      <h1 className="mt-6 text-2xl font-semibold">
        {greeting(now)}
        {name && `, ${name}`}
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">{formatDhakaDate(now)}</p>

      <div className="mt-5 rounded-xl border px-5 py-6 text-center">
        <p className="text-5xl font-semibold tracking-tight tabular-nums">
          {clock.time}
          <span className="ml-2 text-2xl font-medium text-muted-foreground">{clock.period}</span>
        </p>
      </div>

      <h2 className="mt-7 text-lg font-semibold">Your details</h2>
      {me.isError && !user ? (
        <QueryError error={me.error} onRetry={() => me.refetch()} />
      ) : (
        <DetailRows
          className="mt-1"
          rows={[
            { label: "SAP ID", value: user?.da_code },
            { label: "Role", value: user ? roleLabel(user) : undefined },
            { label: "Depot", value: depotLabel(user) },
            { label: "Mobile", value: user?.mobile_no },
          ]}
        />
      )}
    </div>
  )
}
