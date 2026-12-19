import { Eye, EyeOff, type LucideIcon } from "lucide-react"
import { useId, useState } from "react"

import { cn } from "@/lib/utils"

interface FloatingFieldProps extends React.ComponentProps<"input"> {
  label: string
  error?: string
  /** Icon on the left of the box. */
  icon?: LucideIcon
  /** Adds a show/hide button and starts hidden. */
  password?: boolean
}

/**
 * Input with its label inside the box, above the value (Figma log-in fields).
 * Each field is its own rounded box; the error text goes under it.
 */
export function FloatingField({
  label,
  error,
  icon: Icon,
  password,
  className,
  id,
  ...props
}: FloatingFieldProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const [visible, setVisible] = useState(false)

  return (
    <div className={className}>
      <div
        className={cn(
          "group flex h-[60px] items-center rounded-xl border border-input bg-muted/60 transition-[border-color,background-color,box-shadow]",
          "hover:border-muted-foreground/60",
          "focus-within:border-foreground focus-within:bg-background focus-within:shadow-[0_0_0_3px_rgb(17_17_17/0.08)]",
          error &&
            "border-danger bg-danger-soft/40 hover:border-danger focus-within:border-danger focus-within:shadow-[0_0_0_3px_rgb(200_16_46/0.12)]"
        )}
      >
        {Icon && (
          <Icon
            aria-hidden
            className={cn(
              "ml-4 size-5 shrink-0 text-muted-foreground transition-colors group-focus-within:text-foreground",
              error && "text-danger group-focus-within:text-danger"
            )}
            strokeWidth={1.75}
          />
        )}
        <label
          htmlFor={inputId}
          className={cn("flex min-w-0 flex-1 cursor-text flex-col justify-center pr-3", Icon ? "pl-3" : "pl-4")}
        >
          <span className="text-xs text-muted-foreground">{label}</span>
          <input
            id={inputId}
            type={password && !visible ? "password" : props.type}
            aria-invalid={!!error}
            className="h-6 w-full bg-transparent text-base outline-none placeholder:text-muted-foreground/60"
            {...props}
          />
        </label>
        {password && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide password" : "Show password"}
            className="mr-2 flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
          >
            {visible ? <EyeOff className="size-[18px]" /> : <Eye className="size-[18px]" />}
          </button>
        )}
      </div>
      {error && <p className="mt-1.5 px-1 text-[13px] text-danger">{error}</p>}
    </div>
  )
}
