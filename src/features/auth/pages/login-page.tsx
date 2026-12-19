import { zodResolver } from "@hookform/resolvers/zod"
import { IdCard, Loader2, Lock } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { useLocation, useNavigate } from "react-router"
import { toast } from "sonner"

import logo from "@/assets/logo/odms-logo.png"
import { MobileShell } from "@/components/layout/mobile-shell"
import { PageHeader } from "@/components/layout/page-header"
import { BottomSheet } from "@/components/ui/bottom-sheet"
import { Button } from "@/components/ui/button"
import { getErrorMessage, getErrorStatus } from "@/lib/api-client"

import { FloatingField } from "../components/floating-field"
import { FormAlert } from "../components/form-alert"
import { useLogin } from "../hooks"
import { loginSchema, type LoginValues } from "../schemas"

/** DA log in with SAP ID (da_code) and password (Figma "Log in"). */
export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const login = useLogin()
  // Set when the backend says this DA is logged in on another device (409).
  const [pending, setPending] = useState<LoginValues | null>(null)
  const [formError, setFormError] = useState<string | null>(null)

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { da_code: "", password: "" },
  })
  const { errors } = form.formState

  const submit = (values: LoginValues, force = false) => {
    setFormError(null)
    login.mutate(
      { ...values, force },
      {
        onSuccess: ({ mustReset, user }) => {
          if (mustReset) {
            navigate("/change-password", { replace: true })
            return
          }
          toast.success(`Welcome, ${user.da_name}`)
          const from = (location.state as { from?: string } | null)?.from
          navigate(from || "/", { replace: true })
        },
        onError: (error) => {
          if (getErrorStatus(error) === 409) {
            setPending(values)
            return
          }
          setFormError(getErrorMessage(error))
        },
      }
    )
  }

  return (
    <MobileShell>
      <PageHeader title="Log in" />

      <div className="flex flex-1 flex-col px-6 pt-8">
        <img src={logo} alt="ODMS" className="mx-auto h-auto w-[200px]" draggable={false} />
        <h2 className="mt-8 text-2xl font-semibold">Welcome to ODMS</h2>
        <p className="mt-1 text-[15px] text-muted-foreground">Log in to start your day.</p>

        <form onSubmit={form.handleSubmit((v) => submit(v))} className="mt-6 space-y-5" noValidate>
          {formError && <FormAlert message={formError} />}

          <div className="space-y-3">
            <FloatingField
              label="SAP ID"
              icon={IdCard}
              inputMode="numeric"
              autoComplete="username"
              autoFocus
              error={errors.da_code?.message}
              {...form.register("da_code")}
            />
            <FloatingField
              label="Password"
              icon={Lock}
              password
              autoComplete="current-password"
              error={errors.password?.message}
              {...form.register("password")}
            />
          </div>

          <div className="text-[13px] leading-relaxed text-muted-foreground">
            Use the SAP ID and password provided by your depot.
            <br />
            <button
              type="button"
              onClick={() => toast.info("Ask your depot in-charge to reset your password.")}
              className="cursor-pointer font-semibold text-foreground underline underline-offset-2"
            >
              Forgot password?
            </button>
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={login.isPending}>
            {login.isPending && <Loader2 className="animate-spin" />}
            {login.isPending ? "Logging in" : "Continue"}
          </Button>
        </form>

        <p className="mt-auto py-6 text-center text-xs text-muted-foreground">
          Radiant Pharmaceuticals Limited · v{__APP_VERSION__}
        </p>
      </div>

      <BottomSheet
        open={!!pending}
        onOpenChange={(open) => !open && setPending(null)}
        title="Logged in on another device"
        description="Your account is open on another phone. If you continue, that phone will be logged out."
      >
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" size="lg" onClick={() => setPending(null)}>
            Cancel
          </Button>
          <Button
            size="lg"
            onClick={() => {
              if (pending) submit(pending, true)
              setPending(null)
            }}
          >
            Continue here
          </Button>
        </div>
      </BottomSheet>
    </MobileShell>
  )
}
