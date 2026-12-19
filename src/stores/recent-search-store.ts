import { create } from "zustand"
import { persist } from "zustand/middleware"

const MAX_RECENT = 6

interface RecentSearchState {
  searches: string[]
  add: (query: string) => void
  clear: () => void
}

/** Last customer searches on this device, newest first (Figma "Recent searches"). */
export const useRecentSearchStore = create<RecentSearchState>()(
  persist(
    (set) => ({
      searches: [],
      add: (query) => {
        const q = query.trim()
        if (!q) return
        set((s) => ({
          searches: [q, ...s.searches.filter((x) => x.toLowerCase() !== q.toLowerCase())].slice(
            0,
            MAX_RECENT
          ),
        }))
      },
      clear: () => set({ searches: [] }),
    }),
    { name: "odms-app-recent-searches" }
  )
)
