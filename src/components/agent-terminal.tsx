import { useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { Check, ChevronRight, FilePen, ListChecks, Loader, RotateCcw, TrendingUp, type LucideIcon } from "lucide-react"

type Line = { kind: "info" | "plan" | "edit" | "ok" | "result"; text: string }

const ICONS: Record<Line["kind"], LucideIcon> = {
  info: Loader,
  plan: ListChecks,
  edit: FilePen,
  ok: Check,
  result: TrendingUp,
}

const TONE: Record<Line["kind"], string> = {
  info: "text-muted-foreground",
  plan: "text-foreground",
  edit: "text-sky-600 dark:text-sky-300",
  ok: "text-brand-strong",
  result: "text-brand-strong font-semibold",
}

const TYPE_MS = 28
const LINE_MS = 520

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

/**
 * Demonstration of an agent-assisted dev session. Every line stays in the DOM
 * (screen readers get the full session); animation only reveals them.
 */
export function AgentTerminal() {
  const { t, i18n } = useTranslation()
  const prompt = t("terminal.prompt")
  const lines = t("terminal.lines", { returnObjects: true }) as Line[]

  const [typed, setTyped] = useState(0)
  const [shown, setShown] = useState(0)
  const [run, setRun] = useState(0)
  const timers = useRef<number[]>([])

  useEffect(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    if (prefersReducedMotion()) {
      setTyped(prompt.length)
      setShown(lines.length)
      return
    }
    setTyped(0)
    setShown(0)
    const start = 400
    for (let i = 1; i <= prompt.length; i++) {
      timers.current.push(window.setTimeout(() => setTyped(i), start + i * TYPE_MS))
    }
    const afterPrompt = start + prompt.length * TYPE_MS + 350
    lines.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => setShown(i + 1), afterPrompt + i * LINE_MS))
    })
    return () => timers.current.forEach(clearTimeout)
    // re-run on language change or replay
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run, i18n.resolvedLanguage])

  const done = shown >= lines.length

  return (
    <figure
      className="w-full max-w-xl rounded-xl border border-border bg-card text-card-foreground shadow-[0_24px_48px_-24px_rgb(0_0_0/0.45)] overflow-hidden m-0"
      aria-label={t("terminal.aria")}
    >
      {/* Title bar */}
      <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/60 px-4 h-10">
        <span className="font-mono text-xs text-muted-foreground truncate">{t("terminal.title")}</span>
        <span className="shrink-0 rounded-full border border-border px-2 py-0.5 text-[0.7rem] font-semibold text-muted-foreground">
          {t("terminal.label")}
        </span>
      </div>

      {/* Session: fixed min-height so the reveal never shifts the layout */}
      <div className="font-mono text-[0.8rem] md:text-sm leading-relaxed p-4 md:p-5 min-h-[19rem] md:min-h-[20rem]">
        <p className="m-0 flex gap-2 text-foreground">
          <ChevronRight className="w-4 h-4 mt-[0.2em] shrink-0 text-brand-strong" aria-hidden="true" />
          <span>
            <span className="sr-only">{prompt}</span>
            <span aria-hidden="true">
              {prompt.slice(0, typed)}
              {typed < prompt.length && <span className="caret ml-0.5" />}
            </span>
          </span>
        </p>

        <ul className="mt-3 space-y-1.5 list-none p-0" aria-live="off">
          {lines.map((line, i) => {
            const Icon = ICONS[line.kind]
            const visible = i < shown
            return (
              <li
                key={i}
                className={`flex gap-2 transition-[opacity,transform] duration-300 ease-out ${TONE[line.kind]} ${
                  visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
                } ${line.kind === "result" ? "mt-3 pt-3 border-t border-border" : ""}`}
              >
                <Icon className="w-4 h-4 mt-[0.2em] shrink-0" aria-hidden="true" />
                <span>{line.text}</span>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="flex justify-end border-t border-border px-3 py-1.5">
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          disabled={!done}
          className="inline-flex items-center gap-1.5 min-h-11 px-3 rounded-md text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-40 disabled:pointer-events-none transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          {t("terminal.replay")}
        </button>
      </div>
    </figure>
  )
}
