import type { DaUser } from "./types"

/** Role line under the name. The backend has no designation in /me yet. */
export function roleLabel(user?: DaUser | null) {
  return user?.designation || "Delivery assistant"
}

/** "Tejgaon (D012)" when the depot name is known, else just the code. */
export function depotLabel(user?: DaUser | null) {
  if (!user) return undefined
  return user.depot_name ? `${user.depot_name} (${user.depot_code})` : user.depot_code
}

/**
 * First two words of the name for greetings. Many names start with a title
 * ("Md. Rahim Khan"), so the first word alone is often just the title.
 */
export function shortName(name?: string | null) {
  return name?.trim().split(/\s+/).slice(0, 2).join(" ") || undefined
}
