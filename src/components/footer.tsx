import { Bot, FileDown, Github, Linkedin, Mail, Plug } from "lucide-react"
import { useTranslation } from "react-i18next"

const LINKEDIN_URL = "https://www.linkedin.com/in/demcdev/"
const GITHUB_URL = "https://github.com/DemcCode"
const EMAIL = "demcdev@gmail.com"
const CV_URL = "/files/CV_DiegoMora_FrontendDeveloper.pdf"

const baseBtn =
  "inline-flex items-center justify-center gap-2 rounded-md px-5 min-h-11 text-sm md:text-base font-semibold transition-colors"
const primaryBtn = `${baseBtn} bg-brand-strong text-white hover:bg-brand-strong/90`
const strongBtn = `${baseBtn} border-2 border-foreground/80 bg-background text-foreground hover:border-brand-strong hover:bg-brand/10 hover:text-brand-strong`
const ghostBtn = `${baseBtn} border border-border bg-background text-foreground hover:border-brand-strong hover:text-brand-strong`

const chip =
  "inline-flex items-center gap-2 rounded-full border border-border/70 bg-background px-3 py-1.5 text-sm font-medium text-foreground"

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer id="contact" className="py-10 md:py-16 bg-muted/30 border-t border-border reveal">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto rounded-3xl border border-brand/25 bg-brand/5 px-5 py-8 md:px-12 md:py-12 text-center">
          <h2 className="section-title">{t("footer.ctaTitle")}</h2>
          <p className="mt-4 mb-0 text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
            {t("footer.ctaSubtitle")}
          </p>

          <div className="mt-6" aria-label={t("footer.aiLabel")} role="group">
            <ul className="flex flex-wrap justify-center gap-2">
              <li className={chip}>
                <img src="/tech/Claude.svg" alt="" className="w-4 h-4" />
                Claude Code
              </li>
              <li className={chip}>
                <img src="/tech/Cursor.svg" alt="" className="w-4 h-4" />
                Cursor
              </li>
              <li className={chip}>
                <Bot className="w-4 h-4 text-brand-strong" aria-hidden="true" />
                {t("footer.agents")}
              </li>
              <li className={chip}>
                <Plug className="w-4 h-4 text-brand-strong" aria-hidden="true" />
                {t("footer.mcp")}
              </li>
            </ul>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap justify-center gap-3">
            <a href={`mailto:${EMAIL}`} className={primaryBtn}>
              <Mail className="w-4 h-4" aria-hidden="true" />
              {t("footer.email")}
            </a>
            <a href={CV_URL} download className={strongBtn}>
              <FileDown className="w-4 h-4" aria-hidden="true" />
              {t("footer.resume")}
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={ghostBtn}>
              <Linkedin className="w-4 h-4" aria-hidden="true" />
              LinkedIn
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={ghostBtn}>
              <Github className="w-4 h-4" aria-hidden="true" />
              GitHub
            </a>
          </div>
        </div>

        <div className="mt-10 pt-4 border-t border-border flex justify-center text-sm text-muted-foreground">
          <p className="mb-0">&copy; {new Date().getFullYear()} Diego Mora.</p>
        </div>
      </div>
    </footer>
  )
}
