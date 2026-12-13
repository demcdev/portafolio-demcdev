import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react"
import { useTranslation } from "react-i18next"
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Download,
  FolderOpen,
  Github,
  Home,
  Languages,
  Layers,
  Linkedin,
  Mail,
  Search,
  SunMoon,
  User,
  Workflow,
  type LucideIcon,
} from "lucide-react"
import { OPEN_PALETTE_EVENT, toggleTheme } from "@/lib/theme"

type Command = { id: string; label: string; group: "nav" | "actions"; icon: LucideIcon; run: () => void; external?: boolean }

const go = (hash: string) => () => {
  const el = hash === "#" ? document.body : document.querySelector(hash)
  el?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
  history.replaceState(null, "", hash === "#" ? location.pathname : hash)
}

const openUrl = (url: string) => () => window.open(url, "_blank", "noopener,noreferrer")

export function CommandPalette() {
  const { t, i18n } = useTranslation()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState("")
  const [active, setActive] = useState(0)

  const commands = useMemo<Command[]>(
    () => [
      { id: "top", label: t("palette.top"), group: "nav", icon: Home, run: go("#") },
      { id: "about", label: t("header.about"), group: "nav", icon: User, run: go("#about") },
      { id: "workflow", label: t("header.workflow"), group: "nav", icon: Workflow, run: go("#workflow") },
      { id: "stack", label: t("header.stack"), group: "nav", icon: Layers, run: go("#stack") },
      { id: "work", label: t("header.work"), group: "nav", icon: FolderOpen, run: go("#work") },
      { id: "experience", label: t("header.experience"), group: "nav", icon: Briefcase, run: go("#experience") },
      { id: "contact", label: t("header.contact"), group: "nav", icon: Code2, run: go("#contact") },
      {
        id: "cv",
        label: t("palette.downloadCv"),
        group: "actions",
        icon: Download,
        run: () => {
          const a = document.createElement("a")
          a.href = "/files/CV_DiegoMora_FrontendDeveloper.pdf"
          a.download = ""
          a.click()
        },
      },
      { id: "email", label: t("palette.email"), group: "actions", icon: Mail, run: () => (location.href = "mailto:demcdev@gmail.com") },
      { id: "linkedin", label: t("palette.linkedin"), group: "actions", icon: Linkedin, external: true, run: openUrl("https://www.linkedin.com/in/demcdev/") },
      { id: "github", label: t("palette.github"), group: "actions", icon: Github, external: true, run: openUrl("https://github.com/DemcCode") },
      { id: "theme", label: t("palette.theme"), group: "actions", icon: SunMoon, run: toggleTheme },
      {
        id: "lang",
        label: t("palette.language"),
        group: "actions",
        icon: Languages,
        run: () => i18n.changeLanguage(i18n.language === "en" ? "es" : "en"),
      },
    ],
    [t, i18n],
  )

  const normalize = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
  const results = useMemo(() => {
    const q = normalize(query.trim())
    return q ? commands.filter((c) => normalize(c.label).includes(q)) : commands
  }, [commands, query])

  const open = () => {
    const d = dialogRef.current
    if (!d || d.open) return
    setQuery("")
    setActive(0)
    d.showModal()
    requestAnimationFrame(() => inputRef.current?.focus())
  }
  const close = () => dialogRef.current?.close()

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        if (dialogRef.current?.open) close()
        else open()
      }
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener(OPEN_PALETTE_EVENT, open)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener(OPEN_PALETTE_EVENT, open)
    }
  }, [])

  const execute = (c: Command | undefined) => {
    if (!c) return
    close()
    c.run()
  }

  const onInputKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setActive((a) => (a + 1) % Math.max(results.length, 1))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setActive((a) => (a - 1 + results.length) % Math.max(results.length, 1))
    } else if (e.key === "Enter") {
      e.preventDefault()
      execute(results[active])
    }
  }

  useEffect(() => {
    document.getElementById(`cmd-${results[active]?.id}`)?.scrollIntoView({ block: "nearest" })
  }, [active, results])

  const groups: Command["group"][] = ["nav", "actions"]

  return (
    <dialog
      ref={dialogRef}
      aria-label={t("palette.title")}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
      className="mx-auto mt-[12vh] w-[calc(100%-2rem)] max-w-xl rounded-xl border border-border bg-popover text-popover-foreground p-0 shadow-[0_32px_64px_-24px_rgb(0_0_0/0.5)] backdrop:bg-transparent"
    >
      <div className="animate-palette-in">
        <div className="flex items-center gap-3 px-4 border-b border-border">
          <Search className="w-5 h-5 text-muted-foreground shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActive(0)
            }}
            onKeyDown={onInputKey}
            placeholder={t("palette.placeholder")}
            aria-label={t("palette.placeholder")}
            role="combobox"
            aria-expanded="true"
            aria-controls="cmd-list"
            aria-activedescendant={results[active] ? `cmd-${results[active].id}` : undefined}
            className="flex-1 h-14 bg-transparent text-base outline-none placeholder:text-muted-foreground"
          />
          <kbd className="hidden sm:inline-flex font-mono text-[0.7rem] text-muted-foreground border border-border rounded px-1.5 py-0.5">Esc</kbd>
        </div>

        <ul id="cmd-list" role="listbox" className="max-h-[min(60vh,24rem)] overflow-y-auto p-2 list-none m-0">
          {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted-foreground">{t("palette.empty")}</li>}
          {groups.map((g) => {
            const items = results.filter((c) => c.group === g)
            if (!items.length) return null
            return (
              <li key={g} role="presentation">
                <p className="m-0 px-3 pt-2 pb-1 text-xs font-semibold text-muted-foreground">
                  {g === "nav" ? t("palette.groupNav") : t("palette.groupActions")}
                </p>
                <ul role="group" className="list-none p-0 m-0">
                  {items.map((c) => {
                    const idx = results.indexOf(c)
                    const selected = idx === active
                    const Icon = c.icon
                    return (
                      <li
                        key={c.id}
                        id={`cmd-${c.id}`}
                        role="option"
                        aria-selected={selected}
                        onMouseMove={() => setActive(idx)}
                        onClick={() => execute(c)}
                        className={`flex items-center gap-3 min-h-11 px-3 rounded-md cursor-pointer text-sm ${
                          selected ? "bg-brand/15 text-foreground" : "text-muted-foreground"
                        }`}
                      >
                        <Icon className={`w-4 h-4 shrink-0 ${selected ? "text-brand-strong" : ""}`} aria-hidden="true" />
                        <span className="flex-1">{c.label}</span>
                        {c.external && <ArrowUpRight className="w-4 h-4" aria-hidden="true" />}
                      </li>
                    )
                  })}
                </ul>
              </li>
            )
          })}
        </ul>

        <p className="m-0 px-4 py-2.5 border-t border-border text-xs text-muted-foreground">{t("palette.hint")}</p>
      </div>
    </dialog>
  )
}
