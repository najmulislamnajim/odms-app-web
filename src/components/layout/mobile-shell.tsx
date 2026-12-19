import { cn } from "@/lib/utils"

/**
 * Phone-sized column. On a phone it fills the screen; on a laptop it sits in the
 * middle of a grey page, so screens look like the mobile app they test.
 */
export function MobileShell({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "relative mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-background sm:shadow-[0_0_0_1px_rgb(0_0_0/0.04),0_12px_40px_rgb(0_0_0/0.08)]",
        className
      )}
      {...props}
    />
  )
}
