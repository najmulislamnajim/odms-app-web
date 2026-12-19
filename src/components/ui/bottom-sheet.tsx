import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"

interface BottomSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: React.ReactNode
  children?: React.ReactNode
}

/** Panel that slides up from the bottom, as wide as the app column (Figma: Log out of ODMS?). */
export function BottomSheet({ open, onOpenChange, title, description, children }: BottomSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        showCloseButton={false}
        className="mx-auto max-w-[430px] gap-0 rounded-t-2xl border-0 bg-background px-5 pt-6 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
      >
        <SheetHeader className="gap-2 p-0 pb-5">
          <SheetTitle className="text-xl font-semibold">{title}</SheetTitle>
          {description && (
            <SheetDescription className="text-[15px] leading-relaxed">{description}</SheetDescription>
          )}
        </SheetHeader>
        {children}
      </SheetContent>
    </Sheet>
  )
}
