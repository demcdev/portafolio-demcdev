import { FileDown, Github, Linkedin, Mail } from "lucide-react"
import { useTranslation } from "react-i18next"

const LINKEDIN_URL = "https://www.linkedin.com/in/demcdev/"
const GITHUB_URL = "https://github.com/DemcCode"
const EMAIL = "demcdev@gmail.com"
const CV_URL = "/files/CV_DiegoMora_FrontendDeveloper.pdf"

const linkClass =
  "inline-flex items-center gap-2 rounded-md border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground hover:border-[#2ec766] hover:text-[#2ec766] transition-colors"

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer id="contact" className="py-10 md:py-16 bg-muted/30 border-t border-border reveal">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-4xl font-bold text-foreground">{t("footer.ctaTitle")}</h2>
          <p className="mt-2 text-muted-foreground text-sm md:text-base">{t("footer.ctaSubtitle")}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <Linkedin className="w-4 h-4" />
            LinkedIn
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <Github className="w-4 h-4" />
            GitHub
          </a>
          <a href={`mailto:${EMAIL}`} className={linkClass}>
            <Mail className="w-4 h-4" />
            {t("footer.email")}
          </a>
          <a href={CV_URL} download className={linkClass}>
            <FileDown className="w-4 h-4" />
            {t("footer.resume")}
          </a>
        </div>

        <div className="pt-4 border-t border-border flex justify-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Diego Mora.</p>
        </div>
      </div>
    </footer>
  )
}
