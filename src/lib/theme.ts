import { useSyncExternalStore } from "react"

type Theme = "dark" | "light"

const listeners = new Set<() => void>()
const read = (): Theme => (document.documentElement.classList.contains("dark") ? "dark" : "light")

export function setTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark")
  try {
    localStorage.setItem("theme", theme)
  } catch {
    /* storage unavailable: theme still applies for this visit */
  }
  listeners.forEach((l) => l())
}

export function toggleTheme() {
  setTheme(read() === "dark" ? "light" : "dark")
}

export function useTheme(): Theme {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    read,
    () => "dark",
  )
}

/** Opens the command palette from anywhere (header button, shortcuts). */
export const OPEN_PALETTE_EVENT = "open-command-palette"
export const openPalette = () => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))
