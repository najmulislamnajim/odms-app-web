import { zodResolver } from "@hookform/resolvers/zod"
import { KeyRound, Loader2, Lock, LockKeyhole } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router"
import { toast } from "sonner"

import { MobileShell } from "@/components/layout/mobile-shell"
import { PageHeader } from "@/components/layout/page-header"
import { Button } from "@/components/ui/button"
import { getErrorMessage } from "@/lib/api-client"
import { useAuthStore } from "@/stores/auth-store"

import { FloatingField } from "../components/floating-field"
import { FormAlert } from "../components/form-alert"
import { useChangePassword, useLogout } from "../hooks"
import { changePasswordSchema, type ChangePasswordValues } from "../schemas"

/**
 * Change password. Also the forced screen right after log in when the backend
 * says must_reset (a password set by the depot): nothing else works until it's changed.
 */
export function ChangePasswordPage() {
  const navigate = useNavigate()
  const mustReset = useAuthStore((s) => s.mustReset)
  const changePassword = useChangePassword()
  const logout = useLogout()
  const [formError, setFormError] = useState<string | null>(null)

  const form = useForm<ChangePasswordValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { old_password: "", new_password: "", confirm_password: "" },
  })
  const { errors } = form.formState

  const onSubmit = (values: ChangePasswordValues) => {
    setFormError(null)
    changePassword.mutate(
      { old_password: values.old_password, new_password: values.new_password },
      {
        onSuccess: () => {
          // The backend ends every session after a password change.
          toast.success("Password changed. Log in with your new password.")
          navigate("/login", { replace: true })
        },
        onError: (error) => setFormError(getErrorMessage(error)),
      }
    )
  }

  // With must_reset there is nowhere to go back to, so back means log out.
  const onBack = () => {
    if (mustReset) {
      logout.mutate(undefined, { onSettled: () => navigate("/login", { replace: true }) })
    } else {
      navigate(-1)
    }
  }

  return (
    <MobileShell>
      <PageHeader onBack={onBack} />

      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-1 flex-col px-6" noValidate>
        <h1 className="text-2xl font-semibold">{mustReset ? "Set your password" : "Change password"}</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
          {mustReset
            ? "Your depot gave you a temporary password. Choose your own password to start using ODMS."
            : "After the change you'll log in again, on this phone and any other."}
        </p>

        <div className="mt-6 space-y-3">
          {formError && <FormAlert message={formError} />}
          <FloatingField
            label={mustReset ? "Temporary password" : "Current password"}
            icon={Lock}
            password
            autoComplete="current-password"
            autoFocus
            error={errors.old_password?.message}
            {...form.register("old_password")}
          />
          <FloatingField
            label="New password"
            icon={KeyRound}
            password
            autoComplete="new-password"
            error={errors.new_password?.message}
            {...form.register("new_password")}
          />
          <FloatingField
            label="Confirm password"
            icon={LockKeyhole}
            password
            autoComplete="new-password"
            error={errors.confirm_password?.message}
            {...form.register("confirm_password")}
          />
          <p className="px-1 text-[13px] text-muted-foreground">At least 8 characters.</p>
        </div>

        <div className="mt-auto py-6">
          <Button type="submit" size="lg" className="w-full" disabled={changePassword.isPending}>
            {changePassword.isPending && <Loader2 className="animate-spin" />}
            Save password
          </Button>
        </div>
      </form>
    </MobileShell>
  )
}
