import { useState } from "react"
import { Menu, X, Languages, Moon, Sun, Search, Command } from "lucide-react"
import { useTranslation } from "react-i18next"
import { openPalette, toggleTheme, useTheme } from "@/lib/theme"

const iconBtn =
  "inline-flex items-center justify-center size-11 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isMac] = useState(() => /Mac|iPhone|iPad/.test(navigator.platform))
  const { t, i18n } = useTranslation()
  const theme = useTheme()

  const navLinks = [
    { href: "#about", label: t("header.about") },
    { href: "#workflow", label: t("header.workflow") },
    { href: "#stack", label: t("header.stack") },
    { href: "#work", label: t("header.work") },
    { href: "#experience", label: t("header.experience") },
    { href: "#contact", label: t("header.contact") },
  ]

  const toggleLanguage = () => i18n.changeLanguage(i18n.language === "en" ? "es" : "en")
  const langLabel = i18n.language === "en" ? "Cambiar a Español" : "Switch to English"
  const themeLabel = theme === "dark" ? t("header.themeToLight") : t("header.themeToDark")

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16">
          <a href="#" aria-label="Diego Mora" className="flex items-center justify-center size-11 -ml-1.5 shrink-0">
            <span className="w-8 h-8 rounded-lg flex items-center justify-center border-4 border-brand/40">
              <img src="/logo-dm.png" alt="" className="object-contain" />
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex items-center min-h-11 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={openPalette}
              aria-label={t("header.openPalette")}
              aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"}
              className="hidden md:inline-flex items-center gap-2 h-11 pl-3 pr-2 mr-1 rounded-md border border-border text-sm text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span className="hidden xl:inline">{t("header.search")}</span>
              <kbd className="inline-flex items-center gap-0.5 font-mono text-[0.7rem] border border-border rounded px-1.5 py-0.5">
                {isMac ? <Command className="w-3 h-3" aria-hidden="true" /> : "Ctrl"} K
              </kbd>
            </button>
            <button type="button" onClick={openPalette} aria-label={t("header.openPalette")} className={`${iconBtn} md:hidden`}>
              <Search className="w-5 h-5" />
            </button>
            <button type="button" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel} className={iconBtn}>
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button type="button" onClick={toggleLanguage} aria-label={langLabel} title={langLabel} className={iconBtn}>
              <Languages className="w-5 h-5" />
            </button>
            <button
              type="button"
              className={`${iconBtn} lg:hidden -mr-2.5`}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={t("header.toggleMenu")}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <nav className="lg:hidden py-2 border-t border-border">
            <div className="flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="flex items-center min-h-11 text-base text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
