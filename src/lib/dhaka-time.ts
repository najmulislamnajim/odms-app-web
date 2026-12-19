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

/** e.g. "08:42" (24-hour). */
export function formatDhakaTime(date = new Date()) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone: TIME_ZONE,
  }).format(date)
}
