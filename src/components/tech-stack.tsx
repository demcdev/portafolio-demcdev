import { useTranslation } from "react-i18next"
import { Bot, Plug, Puzzle, type LucideIcon } from "lucide-react"

const AI_TOOLS: { key: string; icon: LucideIcon | string }[] = [
  { key: "claudeCode", icon: "/tech/Claude.svg" },
  { key: "cursor", icon: "/tech/Cursor.svg" },
  { key: "agents", icon: Bot },
  { key: "mcp", icon: Plug },
  { key: "plugins", icon: Puzzle },
]

const technologies = [
  { name: "React", icon: "/tech/React.svg" },
  { name: "Next.js", icon: "/tech/NextJS.svg" },
  { name: "TypeScript", icon: "/tech/TypeScript.svg" },
  { name: "JavaScript", icon: "/tech/JavaScript.svg" },
  { name: "Tailwind", icon: "/tech/Tailwind.svg" },
  { name: "HTML", icon: "/tech/HTML.svg" },
  { name: "CSS", icon: "/tech/CSS.svg" },
  { name: "Sass", icon: "/tech/Sass.svg" },
  { name: "Angular", icon: "/tech/Angular.svg" },
  { name: "Astro", icon: "/tech/Astromd.svg" },
  { name: "Node.js", icon: "/tech/NodeJS.svg" },
  { name: "Express", icon: "/tech/Express.svg" },
  { name: "MongoDB", icon: "/tech/MongoDB.svg" },
  { name: "GraphQL", icon: "/tech/GraphQL.svg" },
  { name: "Shopify", icon: "/tech/Shopify.svg" },
  { name: "Vtex", icon: "/tech/Vtex.svg" },
  { name: "GitHub", icon: "/tech/GitHub.svg" },
]

export function TechStack() {
  const { t } = useTranslation()

  return (
    <section id="stack" className="py-8 md:py-16 bg-muted/30">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="section-title">
            {t("stack.title")}
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
            {t("stack.subtitle")}
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2 md:gap-4">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="group bg-card hover:bg-card/80 rounded-xl md:rounded-3xl p-2 md:p-4 border border-border/50 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center justify-center gap-2 md:gap-3 reveal"
            >
              <div className="w-8 h-8 md:w-10 md:h-10 relative flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                <img
                  src={tech.icon}
                  alt={tech.name}
                  className="w-full h-full object-contain filter group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors text-center leading-tight">
                {tech.name}
              </span>
            </div>
          ))}
        </div>

        {/* AI tools */}
        <div className="mt-12 md:mt-16 rounded-3xl border border-brand/25 bg-brand/5 p-5 md:p-8 reveal">
          <div className="text-center md:text-left mb-6">
            <h3 className="text-xl md:text-2xl font-bold text-foreground">{t("stack.aiTitle")}</h3>
            <p className="mt-2 mb-0 text-sm md:text-base text-muted-foreground">{t("stack.aiSubtitle")}</p>
          </div>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 md:gap-4">
            {AI_TOOLS.map(({ key, icon: Icon }) => (
              <li
                key={key}
                className="flex items-center gap-3 rounded-2xl bg-card border border-border/60 px-3 py-3 md:px-4 md:py-4 shadow-sm"
              >
                <span
                  className={`flex items-center justify-center size-9 md:size-10 shrink-0 rounded-xl ${
                    typeof Icon === "string" ? "bg-background border border-border/70" : "bg-brand/15 text-brand-strong"
                  }`}
                >
                  {typeof Icon === "string" ? (
                    <img src={Icon} alt="" className="w-5 h-5" />
                  ) : (
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  )}
                </span>
                <span className="text-sm md:text-[0.95rem] font-semibold text-foreground leading-tight">
                  {t(`stack.ai.${key}`)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
