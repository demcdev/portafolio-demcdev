import { useRef, useState, type KeyboardEvent } from "react"
import { useTranslation } from "react-i18next"
import { ChevronRight } from "lucide-react"

type Step = { title: string; text: string; command: string; tools: string[] }

export function AiWorkflow() {
  const { t } = useTranslation()
  const steps = t("workflow.steps", { returnObjects: true }) as Step[]
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  // Roving focus for the tablist (arrows, Home, End)
  const onKey = (e: KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowDown: active + 1,
      ArrowRight: active + 1,
      ArrowUp: active - 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: steps.length - 1,
    }
    if (!(e.key in keys)) return
    e.preventDefault()
    const next = (keys[e.key] + steps.length) % steps.length
    setActive(next)
    tabs.current[next]?.focus()
  }

  const step = steps[active]

  return (
    <section id="workflow" className="py-12 md:py-24 border-b border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 md:mb-14">
          <h2 className="section-title">{t("workflow.title")}</h2>
          <p className="mt-4 mb-0 text-base md:text-lg text-muted-foreground">{t("workflow.subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[17rem_1fr] gap-4 md:gap-8">
          {/* Steps */}
          <div
            role="tablist"
            aria-label={t("workflow.tablist")}
            aria-orientation="vertical"
            onKeyDown={onKey}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-1 gap-2 md:gap-0 md:border-l md:border-border"
          >
            {steps.map((s, i) => {
              const selected = i === active
              return (
                <button
                  key={s.title}
                  ref={(el) => {
                    tabs.current[i] = el
                  }}
                  role="tab"
                  id={`wf-tab-${i}`}
                  aria-selected={selected}
                  aria-controls="wf-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`relative flex items-center gap-3 min-h-12 px-3 md:pl-5 text-left text-sm md:text-base font-semibold rounded-md md:rounded-none border md:border-0 transition-colors ${
                    selected
                      ? "border-brand/50 bg-brand/10 text-foreground md:bg-transparent"
                      : "border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {/* active marker on the rail (desktop) */}
                  <span
                    aria-hidden="true"
                    className={`hidden md:block absolute -left-px top-2 bottom-2 w-px transition-colors ${
                      selected ? "bg-brand" : "bg-transparent"
                    }`}
                  />
                  <span
                    className={`font-mono text-xs tabular-nums ${selected ? "text-brand-strong" : "text-muted-foreground"}`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.title}
                </button>
              )
            })}
          </div>

          {/* Panel */}
          <div
            role="tabpanel"
            id="wf-panel"
            aria-labelledby={`wf-tab-${active}`}
            className="rounded-xl border border-border bg-card p-5 md:p-8 min-h-[16rem]"
          >
            <div key={active} className="animate-reveal-up">
              <h3 className="m-0 text-2xl md:text-3xl font-bold">{step.title}</h3>
              <p className="mt-3 mb-0 text-base md:text-lg text-muted-foreground max-w-[60ch]">{step.text}</p>

              <p className="mt-6 mb-0 flex items-start gap-2 rounded-md bg-muted px-3 py-2.5 font-mono text-xs md:text-sm text-foreground">
                <ChevronRight className="w-4 h-4 mt-[0.15em] shrink-0 text-brand-strong" aria-hidden="true" />
                <code>{step.command}</code>
              </p>

              <p className="mt-6 mb-2 text-xs font-semibold text-muted-foreground">{t("workflow.toolsLabel")}</p>
              <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
                {step.tools.map((tool) => (
                  <li key={tool} className="rounded-md border border-border px-2.5 py-1 text-sm font-medium">
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
