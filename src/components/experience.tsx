import { Code2 } from "lucide-react"
import { useTranslation } from "react-i18next"

export function Experience() {
  const { t } = useTranslation()

  const experiences = t("experience.items", { returnObjects: true }) as Array<{
    title: string
    company: string
    period: string
    description: string
  }>

  return (
    <section id="experience" className="py-8 md:py-16 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="section-title mb-4">
            {t("experience.title")}
          </h2>
          <div className="w-12 h-0.5 bg-brand" />
        </div>

        <div className="space-y-10">
          {experiences.map((exp, index) => (
            <div key={index} className="relative reveal">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center flex-shrink-0">
                    <Code2 className="w-5 h-5 text-brand-strong" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold text-brand-strong leading-tight">
                      {exp.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mt-1">{exp.company}</p>
                  </div>
                </div>
                <div className="sm:text-right">
                  <span className="text-xs text-muted-foreground border border-border px-3 py-1 rounded-full inline-block">
                    {exp.period}
                  </span>
                </div>
              </div>

              <div className="mt-4 ml-0 sm:ml-14">
                <ExperienceBody text={exp.description} />
              </div>
            </div>
          ))}
        </div>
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
