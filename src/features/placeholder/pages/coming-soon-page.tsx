import { Construction } from "lucide-react"

/** Tabs whose APIs are not wired up in this test app yet. */
export function ComingSoonPage({ title }: { title: string }) {
  return (
    <div className="flex flex-1 flex-col px-5 pt-8">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <div className="flex flex-1 flex-col items-center justify-center gap-3 pb-16 text-center text-muted-foreground">
        <Construction className="size-10" strokeWidth={1.5} />
        <p className="max-w-[260px] text-sm">This screen will be added when its APIs are ready to test.</p>
      </div>
    </div>
  )
}
