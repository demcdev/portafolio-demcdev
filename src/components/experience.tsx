import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { useTranslation } from "react-i18next"

export function Experience() {
  const { t } = useTranslation()
  const [openIdx, setOpenIdx] = useState<Set<number>>(() => new Set([0]))

  const experiences = t("experience.items", { returnObjects: true }) as Array<{
    title: string
    company: string
    period: string
    description: string
  }>

  const toggle = (i: number) =>
    setOpenIdx((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })

  return (
    <section id="experience" className="py-12 md:py-24 border-b border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <h2 className="section-title mb-10 md:mb-14">{t("experience.title")}</h2>

        <ol className="relative list-none p-0 m-0 border-l border-border ml-2 md:ml-3">
          {experiences.map((exp, index) => {
            const isOpen = openIdx.has(index)
            const current = index === 0
            return (
              <li key={index} className="relative pl-6 md:pl-10 pb-8 last:pb-0">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[7px] top-4 size-3.5 rounded-full border-2 ${
                    current ? "border-brand bg-brand" : "border-border bg-background"
                  }`}
                />
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`exp-${index}`}
                  onClick={() => toggle(index)}
                  className="group w-full text-left flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-6 rounded-lg py-2 min-h-11"
                >
                  <span>
                    <span className="block font-display text-lg md:text-xl font-bold leading-snug group-hover:text-brand-strong transition-colors">
                      {exp.title}
                    </span>
                    <span className="block text-sm text-muted-foreground mt-1">{exp.company}</span>
                  </span>
                  <span className="flex items-center gap-3 shrink-0">
                    <span className="text-xs font-semibold text-muted-foreground tabular-nums">{exp.period}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                    <span className="sr-only">{isOpen ? t("experienceUi.collapse") : t("experienceUi.expand")}</span>
                  </span>
                </button>

                <div
                  id={`exp-${index}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  inert={!isOpen}
                >
                  <div className="overflow-hidden">
                    <div className="pt-3">
                      <ExperienceBody text={exp.description} />
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

// Description format: intro paragraph, "● " bullets, then stack lines ("Label: a · b").
function ExperienceBody({ text }: { text: string }) {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean)
  const bullets = lines.filter((l) => l.startsWith("●"))
  const firstBullet = lines.findIndex((l) => l.startsWith("●"))
  const intro = firstBullet === -1 ? lines : lines.slice(0, firstBullet)
  const tail = firstBullet === -1 ? [] : lines.slice(firstBullet).filter((l) => !l.startsWith("●"))

  return (
    <div className="text-muted-foreground text-sm md:text-[0.95rem] leading-relaxed max-w-[64ch]">
      {intro.map((l, i) => (
        <p key={i} className="mb-3">{l}</p>
      ))}
      {bullets.length > 0 && (
        <ul className="space-y-2 mb-4">
          {bullets.map((b, i) => {
            const content = b.replace(/^●\s*/, "")
            const idx = content.indexOf(":")
            return (
              <li key={i} className="relative pl-5 before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-brand">
                {idx > 0 && idx < 40 ? (
                  <>
                    <span className="font-semibold text-foreground">{content.slice(0, idx + 1)}</span>
                    {content.slice(idx + 1)}
                  </>
                ) : (
                  content
                )}
              </li>
            )
          })}
        </ul>
      )}
      {tail.map((l, i) => {
        const idx = l.indexOf(":")
        return (
          <p key={i} className="mb-1 text-xs md:text-sm">
            {idx > 0 ? (
              <>
                <span className="font-semibold text-foreground">{l.slice(0, idx + 1)}</span>
                {l.slice(idx + 1)}
              </>
            ) : (
              l
            )}
          </p>
        )
      })}
    </div>
  )
}
