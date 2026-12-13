import { useTranslation } from "react-i18next"
import { Download, Mail } from "lucide-react"
import { AgentTerminal } from "./agent-terminal"
import { AI_TOOLS } from "@/lib/ai-tools"

const btn =
  "inline-flex items-center justify-center gap-2 rounded-md border-2 px-6 h-12 text-base font-semibold transition-colors w-full sm:w-auto"

export function Hero() {
  const { t } = useTranslation()

  return (
    <section className="relative pt-10 pb-12 md:pt-20 md:pb-24 border-b border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,34rem)] items-center gap-10 lg:gap-14">
          <div>
            <div className="flex items-center gap-4 md:gap-5 mb-6">
              <img
                src="/diegomora-avatar.webp"
                alt="Diego Mora"
                width={96}
                height={96}
                fetchPriority="high"
                className="size-20 md:size-24 shrink-0 rounded-full object-cover ring-2 ring-brand/60 ring-offset-4 ring-offset-background"
              />
              <div>
                <p className="m-0 text-lg md:text-xl font-semibold">{t("hero.greeting")}</p>
                <p className="m-0 mt-1 inline-flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="size-2 rounded-full bg-brand" aria-hidden="true" />
                  {t("hero.available")}
                </p>
              </div>
            </div>

            <h1 className="m-0 text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-[-0.035em] leading-[0.95]">
              {t("hero.role")}
            </h1>
            <p className="mt-5 mb-0 text-lg md:text-xl text-muted-foreground font-medium max-w-[34ch]">
              {t("hero.tagline")}
            </p>

            <p className="mt-6 mb-0 text-sm md:text-base font-semibold">{t("hero.ai")}</p>
            <ul className="mt-3 flex flex-wrap gap-2 list-none p-0">
              {AI_TOOLS.map(({ key, icon: Icon }) => (
                <li
                  key={key}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1 text-xs md:text-sm font-medium"
                >
                  {typeof Icon === "string" ? (
                    <img src={Icon} alt="" className={`w-4 h-4 ${key === "cursor" ? "dark:invert" : ""}`} />
                  ) : (
                    <Icon className="w-4 h-4 text-brand-strong" aria-hidden="true" />
                  )}
                  {t(`stack.ai.${key}`)}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="mailto:demcdev@gmail.com"
                className={`${btn} border-brand-strong bg-brand-strong text-on-brand hover:bg-brand-strong/90`}
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
                {t("header.contact")}
              </a>
              <a
                href="/files/CV_DiegoMora_FrontendDeveloper.pdf"
                download
                className={`${btn} group/cv border-border bg-background hover:border-brand-strong hover:text-brand-strong`}
              >
                <Download className="w-5 h-5 transition-transform group-hover/cv:translate-y-0.5" aria-hidden="true" />
                {t("hero.myResume")}
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <AgentTerminal />
          </div>
        </div>
      </div>
    </section>
  )
}
