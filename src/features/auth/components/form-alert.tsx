import { CircleAlert } from "lucide-react"

/** Red box for a form-level error from the server. */
export function FormAlert({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="fade-up flex items-start gap-2.5 rounded-lg bg-danger-soft px-3.5 py-3 text-sm text-danger"
    >
      <CircleAlert className="mt-0.5 size-4 shrink-0" />
      {message}
    </div>
  )
}
