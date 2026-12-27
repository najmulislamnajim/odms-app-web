// DAs work in Bangladesh, so greetings and dates use Dhaka time, whatever the laptop's zone.
const TIME_ZONE = "Asia/Dhaka"

/** Hour of the day (0-23) in Dhaka. */
function dhakaHour(date: Date) {
  return Number(
    new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone: TIME_ZONE }).format(date)
  )
}

/** "Good morning" / "Good afternoon" / "Good evening". */
export function greeting(date = new Date()) {
  const hour = dhakaHour(date)
  if (hour < 12) return "Good morning"
  if (hour < 17) return "Good afternoon"
  return "Good evening"
}

/** e.g. "Saturday, 19 December". */
export function formatDhakaDate(date = new Date()) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: TIME_ZONE,
  }).format(date)
}

const timeFormat = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
  timeZone: TIME_ZONE,
})

const TIME_PARTS = new Set(["hour", "minute", "second", "literal"])

/** e.g. { time: "8:42:05", period: "AM" }, so a screen can show AM/PM smaller than the time. */
export function dhakaTimeParts(date = new Date()) {
  const parts = timeFormat.formatToParts(date)
  const time = parts
    .filter((part) => TIME_PARTS.has(part.type))
    .map((part) => part.value)
    .join("")
    .trim()
  const period = (parts.find((part) => part.type === "dayPeriod")?.value ?? "").toUpperCase()
  return { time, period }
}

/** e.g. "8:42:05 AM" (12-hour). */
export function formatDhakaTime(date = new Date()) {
  const { time, period } = dhakaTimeParts(date)
  return `${time} ${period}`
}
