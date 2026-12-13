import { useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import {
  BookOpen,
  Bot,
  Check,
  CircleCheckBig,
  FilePen,
  Gauge,
  ListChecks,
  RotateCcw,
  Search,
  ShieldCheck,
  SquareCheck,
  User,
  UserCheck,
  type LucideIcon,
} from "lucide-react"

type Kind = "info" | "plan" | "edit" | "ok" | "quality" | "docs" | "review"
type Line = { who: "me" | "agent"; step: string; kind: Kind; text: string; actor?: string }

const STEP_ICON: Record<Kind, LucideIcon> = {
  info: Search,
  plan: ListChecks,
  edit: FilePen,
  ok: Check,
  quality: ShieldCheck,
  docs: BookOpen,
  review: UserCheck,
}

const TYPE_MS = 26
const LINE_MS = 550

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

/**
 * Example agent-assisted task, written so a non-technical visitor can follow it:
 * each step says who acts (me or the agent), what the step is, and what happened.
 * Every line stays in the DOM for screen readers; animation only reveals them.
 */
export function AgentTerminal() {
  const { t, i18n } = useTranslation()
  const prompt = t("terminal.prompt")
  const lines = t("terminal.lines", { returnObjects: true }) as Line[]
  const total = lines.length + 1 // + final "done" row

  const [typed, setTyped] = useState(0)
  const [shown, setShown] = useState(0)
  const [run, setRun] = useState(0)
  const timers = useRef<number[]>([])

  useEffect(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    if (prefersReducedMotion()) {
      setTyped(prompt.length)
      setShown(total)
      return
    }
    setTyped(0)
    setShown(0)
    const start = 500
    for (let i = 1; i <= prompt.length; i++) {
      timers.current.push(window.setTimeout(() => setTyped(i), start + i * TYPE_MS))
    }
    const afterPrompt = start + prompt.length * TYPE_MS + 400
    for (let i = 0; i < total; i++) {
      timers.current.push(window.setTimeout(() => setShown(i + 1), afterPrompt + i * LINE_MS))
    }
    return () => timers.current.forEach(clearTimeout)
    // re-run on language change or replay
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run, i18n.resolvedLanguage])

  const done = shown >= total
  const progress = Math.min(shown, lines.length)

  const Actor = ({ who, label }: { who: Line["who"]; label?: string }) => {
    const Icon = who === "me" ? User : Bot
    return (
      <span
        className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide ${
          who === "me" ? "bg-sky-500/15 text-sky-700 dark:text-sky-300" : "bg-brand/15 text-brand-strong"
        }`}
      >
        <Icon className="w-3 h-3" aria-hidden="true" />
        {label ?? (who === "me" ? t("terminal.me") : t("terminal.agent"))}
      </span>
    )
  }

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

      <div className="p-4 md:p-5">
        <figcaption className="text-xs md:text-sm text-muted-foreground mb-4">{t("terminal.intro")}</figcaption>

        {/* Request */}
        <div className="rounded-lg border border-border bg-background px-3 py-2.5">
          <div className="flex items-center justify-between gap-2">
            <Actor who="me" />
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
              <SquareCheck className="w-3.5 h-3.5" aria-hidden="true" />
              {t("terminal.source")}
            </span>
          </div>
          <p className="m-0 mt-1.5 font-mono text-[0.8rem] md:text-sm text-foreground min-h-[2.6em]">
            <span className="sr-only">{prompt}</span>
            <span aria-hidden="true">
              {prompt.slice(0, typed)}
              {typed < prompt.length && <span className="caret ml-0.5" />}
            </span>
          </p>
        </div>

        {/* Steps: fixed layout, rows fade in, so the reveal never shifts the page */}
        <ol className="relative list-none p-0 m-0 mt-4 space-y-2.5">
          {lines.map((line, i) => {
            const Icon = STEP_ICON[line.kind]
            const visible = i < shown
            return (
              <li
                key={i}
                className={`grid grid-cols-[1.75rem_1fr] gap-3 transition-[opacity,transform] duration-300 ease-out ${
                  visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
                }`}
              >
                <span
                  className={`mt-0.5 flex size-7 items-center justify-center rounded-full border ${
                    line.who === "me"
                      ? "border-sky-500/40 text-sky-700 dark:text-sky-300"
                      : "border-brand/40 text-brand-strong"
                  }`}
                  aria-hidden="true"
                >
                  <Icon className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold">{line.step}</span>
                    <Actor who={line.who} label={line.actor} />
                  </div>
                  <p className="m-0 mt-0.5 text-[0.8rem] md:text-sm text-muted-foreground leading-snug">{line.text}</p>
                </div>
              </li>
            )
          })}
        </ol>

        {/* Outcome */}
        <p
          className={`m-0 mt-4 flex items-center gap-2 rounded-lg bg-brand/10 px-3 py-2.5 text-sm font-semibold text-brand-strong transition-opacity duration-300 ${
            shown >= total ? "opacity-100" : "opacity-0"
          }`}
        >
          <CircleCheckBig className="w-4 h-4 shrink-0" aria-hidden="true" />
          {t("terminal.done")}
        </p>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border pl-4 pr-3 py-1.5">
        {/* Progress: how far the example has run */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground" aria-hidden="true">
          <Gauge className="w-3.5 h-3.5" />
          <span className="tabular-nums">
            {progress}/{lines.length}
          </span>
          <span className="h-1 w-20 rounded-full bg-muted overflow-hidden">
            <span
              className="block h-full bg-brand transition-[width] duration-500 ease-out"
              style={{ width: `${(progress / lines.length) * 100}%` }}
            />
          </span>
        </div>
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
