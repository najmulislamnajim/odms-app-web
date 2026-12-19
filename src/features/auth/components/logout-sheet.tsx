import { Loader2 } from "lucide-react"
import { useNavigate } from "react-router"

import { BottomSheet } from "@/components/ui/bottom-sheet"
import { Button } from "@/components/ui/button"

import { useLogout } from "../hooks"

/** "Log out of ODMS?" confirmation from the Menu (Figma). */
export function LogoutSheet({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const navigate = useNavigate()
  const logout = useLogout()

  return (
    <BottomSheet
      open={open}
      onOpenChange={onOpenChange}
      title="Log out of ODMS?"
      description="You'll need your SAP ID and password to log back in."
    >
      <div className="grid grid-cols-2 gap-3">
        <Button variant="outline" size="lg" onClick={() => onOpenChange(false)}>
          Stay
        </Button>
        <Button
          size="lg"
          disabled={logout.isPending}
          onClick={() =>
            logout.mutate(undefined, {
              onSettled: () => navigate("/login", { replace: true }),
            })
          }
        >
          {logout.isPending && <Loader2 className="animate-spin" />}
          Log out
        </Button>
      </div>
    </BottomSheet>
  )
}
