import { useEffect, useRef, useState } from "react"
import { ArrowRight, ExternalLink, Github, X } from "lucide-react"
import { useTranslation } from "react-i18next"

type Tag = { name: string; icon: string }

const TAGS = {
  HTML: { name: "HTML", icon: "/tech/HTML.svg" },
  CSS: { name: "CSS", icon: "/tech/CSS.svg" },
  TAILWIND: { name: "Tailwind", icon: "/tech/Tailwind.svg" },
  JAVASCRIPT: { name: "JavaScript", icon: "/tech/JavaScript.svg" },
  TYPESCRIPT: { name: "TypeScript", icon: "/tech/TypeScript.svg" },
  REACT: { name: "React.js", icon: "/tech/React.svg" },
  ANGULAR: { name: "Angular", icon: "/tech/Angular.svg" },
  GRAPHQL: { name: "GraphQL", icon: "/tech/GraphQL.svg" },
  VTEX: { name: "Vtex IO", icon: "/tech/Vtex.svg" },
  SHOPIFY: { name: "Shopify", icon: "/tech/Shopify.svg" },
  SASS: { name: "Sass", icon: "/tech/Sass.svg" },
  NEXT: { name: "Next.js", icon: "/tech/NextJS.svg" },
  RN: { name: "React Native", icon: "/tech/React.svg" },
} satisfies Record<string, Tag>

type Category = "vtex" | "shopify" | "banking" | "personal"

type Project = {
  key: string
  title: string
  link?: string
  github?: string
  image: string
  tags: Tag[]
  category: Category
}

const VTEX_STACK = [TAGS.REACT, TAGS.TYPESCRIPT, TAGS.GRAPHQL, TAGS.VTEX]

const PROJECTS: Project[] = [
  {
    key: "juanValdez",
    title: "Tienda Juan Valdez",
    link: "https://www.tiendajuanvaldez.com/",
    image: "/projects/app-juan-valdez.webp",
    tags: VTEX_STACK,
    category: "vtex",
  },
  {
    key: "marioHernandez",
    title: "Tienda Mario Hernández",
    link: "https://www.mariohernandez.com.co/",
    image: "/projects/app-mario-hernandez.webp",
    tags: VTEX_STACK,
    category: "vtex",
  },
  {
    key: "trendy",
    title: "Tienda Trendy",
    link: "https://www.maquillajetrendyshop.com/",
    image: "/projects/app-trendy.webp",
    tags: VTEX_STACK,
    category: "vtex",
  },
  {
    key: "keralty",
    title: "Keralty · Colsanitas",
    link: "https://www.colsanitasecommerce.com/",
    image: "/projects/app-keralty.webp",
    tags: VTEX_STACK,
    category: "vtex",
  },
  {
    key: "uniandes",
    title: "Tienda Uniandes",
    link: "https://tienda.uniandes.edu.co/",
    image: "/projects/app-uniandes.webp",
    tags: VTEX_STACK,
    category: "vtex",
  },
  {
    key: "mattelsa",
    title: "Tienda Mattelsa",
    link: "https://www.mattelsa.net/",
    image: "/projects/app-mattelsa.webp",
    tags: VTEX_STACK,
    category: "vtex",
  },
  {
    key: "vine",
    title: "Tienda Vine",
    link: "https://www.vineonline.co.nz/",
    image: "/projects/app-vine.webp",
    tags: VTEX_STACK,
    category: "vtex",
  },
  {
    key: "supermall",
    title: "Tienda Supermall",
    link: "https://www.supermall.pe/",
    image: "/projects/app-supermall.webp",
    tags: VTEX_STACK,
    category: "vtex",
  },
  {
    key: "roomi",
    title: "Colchones Roomi",
    link: "https://roomishop.mx/",
    image: "/projects/app-roomi.webp",
    tags: [TAGS.HTML, TAGS.CSS, TAGS.JAVASCRIPT, TAGS.SHOPIFY],
    category: "shopify",
  },
  {
    key: "bancolombia",
    title: "Bancolombia Personas",
    link: "https://www.bancolombia.com/personas",
    image: "/projects/app-bancolombia-personas.webp",
    tags: [TAGS.ANGULAR, TAGS.TYPESCRIPT, TAGS.SASS, TAGS.HTML],
    category: "banking",
  },
  {
    key: "mercadoLibre",
    title: "Clon Mercado Libre",
    link: "https://clon-mercado-libre.netlify.app/",
    github: "https://github.com/DemcCode/clon-mercadolibre",
    image: "/projects/app-mercado-libre.webp",
    tags: [TAGS.REACT, TAGS.TYPESCRIPT, TAGS.TAILWIND],
    category: "personal",
  },
  {
    key: "citasGo",
    title: "Citas Go",
    link: "https://citasgo-apfg.vercel.app/",
    image: "/projects/app-citas-go.webp",
    tags: [TAGS.NEXT, TAGS.RN, TAGS.TYPESCRIPT],
    category: "personal",
  },
]

const FILTERS = ["all", "vtex", "shopify", "banking", "personal"] as const
type Filter = (typeof FILTERS)[number]

const TYPE_KEY: Record<Category, string> = {
  vtex: "typeProduction",
  shopify: "typeProduction",
  banking: "typeBanking",
  personal: "typePersonal",
}

const linkBtn =
  "inline-flex items-center justify-center gap-2 rounded-md border-2 px-4 min-h-11 text-sm font-semibold transition-colors"

export function Projects() {
  const { t, i18n } = useTranslation()
  const [filter, setFilter] = useState<Filter>("all")
  const [open, setOpen] = useState<Project | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const lastTrigger = useRef<HTMLElement | null>(null)

  const visible = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter)
  const has = (key: string) => i18n.exists(key)

  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  const show = (p: Project, el: HTMLElement) => {
    lastTrigger.current = el
    setOpen(p)
  }
  const close = () => {
    setOpen(null)
    lastTrigger.current?.focus()
  }

  return (
    <section id="work" className="py-12 md:py-24 border-b border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 mb-8 md:mb-10">
          <div className="max-w-2xl">
            <h2 className="section-title">{t("projects.title")}</h2>
            <p className="mt-4 mb-0 text-muted-foreground text-base md:text-lg">{t("projects.subtitle")}</p>
          </div>

          <div role="group" aria-label={t("projectsUi.filterLabel")} className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const count = f === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.category === f).length
              const selected = f === filter
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(f)}
                  className={`inline-flex items-center gap-2 min-h-11 rounded-md border px-3 text-sm font-semibold transition-colors ${
                    selected
                      ? "border-brand-strong bg-brand-strong text-on-brand"
                      : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/40"
                  }`}
                >
                  {t(`projectsUi.filters.${f}`)}
                  <span className={`text-xs tabular-nums ${selected ? "opacity-80" : "opacity-70"}`}>{count}</span>
                </button>
              )
            })}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {t("projectsUi.count", { count: visible.length })}
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 list-none p-0 m-0">
          {visible.map((project) => {
            const resultKey = `projectResults.${project.key}`
            return (
              <li key={project.key} className="group">
                <button
                  type="button"
                  onClick={(e) => show(project, e.currentTarget)}
                  aria-haspopup="dialog"
                  className="w-full h-full text-left flex flex-col rounded-xl border border-border bg-card overflow-hidden transition-[border-color,transform] duration-300 hover:border-brand/60 hover:-translate-y-1 focus-visible:-translate-y-1"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                    <img
                      src={project.image}
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    {has(resultKey) && (
                      <span className="absolute left-3 top-3 rounded-md bg-brand-strong text-on-brand px-2 py-1 text-xs font-bold tabular-nums">
                        {t(resultKey)}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col flex-1 p-4 md:p-5">
                    <h3 className="m-0 text-lg md:text-xl font-bold">{project.title}</h3>
                    <p className="mt-1.5 mb-4 text-sm text-muted-foreground">{t(`projects.items.${project.key}`)}</p>
                    <div className="mt-auto flex items-end justify-between gap-3">
                      <span className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span key={tag.name} className="inline-flex items-center gap-1 rounded border border-border px-1.5 py-0.5 text-[0.7rem] font-semibold">
                            <img src={tag.icon} alt="" className={`w-3 h-3 ${tag.name === "Next.js" ? "dark:invert" : ""}`} />
                            {tag.name}
                          </span>
                        ))}
                      </span>
                      <span className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-brand-strong">
                        {t("projectsUi.details")}
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Detail drawer */}
      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={(e) => {
          if (e.target === e.currentTarget) close()
        }}
        aria-labelledby="project-drawer-title"
        className="m-0 ml-auto h-dvh max-h-dvh w-full max-w-lg bg-background text-foreground border-l border-border p-0 backdrop:bg-transparent"
      >
        {open && (
          <div className="animate-drawer-in flex flex-col h-full">
            <div className="flex items-center justify-between gap-3 px-5 h-16 border-b border-border shrink-0">
              <h3 id="project-drawer-title" className="m-0 text-xl font-bold truncate">{open.title}</h3>
              <button
                type="button"
                onClick={close}
                aria-label={t("projectsUi.close")}
                className="inline-flex items-center justify-center size-11 -mr-2 rounded-md hover:bg-muted"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-y-auto p-5 space-y-6">
              <img src={open.image} alt={open.title} className="w-full aspect-[16/10] object-cover object-top rounded-lg border border-border" />

              <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-4 m-0 text-sm">
                <dt className="font-semibold text-muted-foreground">{t("projectsUi.type")}</dt>
                <dd className="m-0">{t(`projectsUi.${TYPE_KEY[open.category]}`)}</dd>

                <dt className="font-semibold text-muted-foreground">{t("projectsUi.contribution")}</dt>
                <dd className="m-0 leading-relaxed">
                  {has(`projectDetails.${open.key}`) ? t(`projectDetails.${open.key}`) : t(`projects.items.${open.key}`)}
                </dd>

                {has(`projectResults.${open.key}`) && (
                  <>
                    <dt className="font-semibold text-muted-foreground">{t("projectsUi.result")}</dt>
                    <dd className="m-0 font-display text-2xl font-extrabold text-brand-strong tabular-nums">
                      {t(`projectResults.${open.key}`)}
                    </dd>
                  </>
                )}

                <dt className="font-semibold text-muted-foreground">{t("projectsUi.stack")}</dt>
                <dd className="m-0 flex flex-wrap gap-1.5">
                  {open.tags.map((tag) => (
                    <span key={tag.name} className="inline-flex items-center gap-1.5 rounded-md border border-border px-2 py-1 text-xs font-semibold">
                      <img src={tag.icon} alt="" className={`w-3.5 h-3.5 ${tag.name === "Next.js" ? "dark:invert" : ""}`} />
                      {tag.name}
                    </span>
                  ))}
                </dd>
              </dl>

              <div className="flex flex-wrap gap-2 pt-2">
                {open.link && (
                  <a href={open.link} target="_blank" rel="noopener noreferrer" className={`${linkBtn} border-brand-strong bg-brand-strong text-on-brand hover:bg-brand-strong/90`}>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    {t("projects.preview")}
                  </a>
                )}
                {open.github && (
                  <a href={open.github} target="_blank" rel="noopener noreferrer" className={`${linkBtn} border-border hover:border-brand-strong hover:text-brand-strong`}>
                    <Github className="w-4 h-4" aria-hidden="true" />
                    {t("projects.code")}
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
