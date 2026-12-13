import { useTranslation } from "react-i18next"
import { AI_TOOLS } from "@/lib/ai-tools"
import type { LucideIcon } from "lucide-react"

type Item = { name: string; icon: LucideIcon | string; invertDark?: boolean; invertLight?: boolean }

const t_ = (name: string, file: string, invertDark = false): Item => ({ name, icon: `/tech/${file}.svg`, invertDark })

const GROUPS: { key: string; items: Item[]; wide?: boolean; accent?: boolean }[] = [
  {
    key: "frontend",
    wide: true,
    items: [
      t_("React", "React"),
      t_("Next.js", "NextJS", true),
      t_("TypeScript", "TypeScript"),
      t_("JavaScript", "JavaScript"),
      t_("Tailwind", "Tailwind"),
      t_("HTML", "HTML"),
      t_("CSS", "CSS"),
      t_("Sass", "Sass"),
      t_("Angular", "Angular"),
      t_("React Native", "React"),
      { ...t_("Astro", "Astromd"), invertLight: true },
      t_("GitHub", "GitHub", true),
    ],
  },
  { key: "ecommerce", items: [t_("VTEX IO", "Vtex"), t_("FastStore", "Vtex"), t_("Shopify", "Shopify"), t_("GraphQL", "GraphQL")] },
  { key: "ai", accent: true, wide: true, items: [] },
  { key: "backend", items: [t_("Node.js", "NodeJS"), t_("Express", "Express", true), t_("MongoDB", "MongoDB")] },
]

export function TechStack() {
  const { t } = useTranslation()

  const aiItems: Item[] = AI_TOOLS.map(({ key, icon }) => ({
    name: t(`stack.ai.${key}`),
    icon,
    invertDark: key === "cursor",
  }))

  return (
    <section id="stack" className="py-12 md:py-24 border-b border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 md:mb-14">
          <h2 className="section-title">{t("stack.title")}</h2>
          <p className="mt-4 mb-0 text-muted-foreground text-base md:text-lg">{t("stack.subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {GROUPS.map((g) => {
            const items = g.key === "ai" ? aiItems : g.items
            return (
              <section
                key={g.key}
                aria-labelledby={`stack-${g.key}`}
                className={`rounded-xl border p-5 md:p-6 ${g.wide ? "md:col-span-2" : ""} ${
                  g.accent ? "border-brand/40 bg-brand/[0.06] " : "border-border bg-card"
                }`}
              >
                <div className="flex items-baseline justify-between gap-3 mb-4">
                  <h3 id={`stack-${g.key}`} className="m-0 text-lg md:text-xl font-bold">
                    {t(`stackGroups.${g.key}`)}
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">{items.length}</span>
                </div>
                <ul className={`list-none p-0 m-0 grid gap-2 grid-cols-2 sm:grid-cols-3 ${g.wide ? (g.accent ? "lg:grid-cols-3" : "lg:grid-cols-4") : "md:grid-cols-1"}`}>
                  {items.map(({ name, icon: Icon, invertDark, invertLight }) => (
                    <li key={name} className="flex items-center gap-2.5 min-h-11 rounded-md border border-border bg-background px-3 text-sm font-medium">
                      {typeof Icon === "string" ? (
                        <img src={Icon} alt="" loading="lazy" className={`w-5 h-5 shrink-0 ${invertDark ? "dark:invert" : ""} ${invertLight ? "invert dark:invert-0" : ""}`} />
                      ) : (
                        <Icon className="w-5 h-5 shrink-0 text-brand-strong" aria-hidden="true" />
                      )}
                      <span className="truncate">{name}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )
          })}
        </div>
      </div>
    </section>
  )
}
