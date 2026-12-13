import { ExternalLink, Github } from "lucide-react"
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

type Project = {
  key: string
  title: string
  link?: string
  github?: string
  image: string
  tags: Tag[]
}

const VTEX_STACK = [TAGS.REACT, TAGS.TYPESCRIPT, TAGS.GRAPHQL, TAGS.VTEX]

const PROJECTS: Project[] = [
  {
    key: "juanValdez",
    title: "Tienda Juan Valdez",
    link: "https://www.tiendajuanvaldez.com/",
    image: "/projects/app-juan-valdez.webp",
    tags: VTEX_STACK,
  },
  {
    key: "marioHernandez",
    title: "Tienda Mario Hernández",
    link: "https://www.mariohernandez.com.co/",
    image: "/projects/app-mario-hernandez.webp",
    tags: VTEX_STACK,
  },
  {
    key: "trendy",
    title: "Tienda Trendy",
    link: "https://www.maquillajetrendyshop.com/",
    image: "/projects/app-trendy.webp",
    tags: VTEX_STACK,
  },
  {
    key: "keralty",
    title: "Keralty · Colsanitas",
    link: "https://www.colsanitasecommerce.com/",
    image: "/projects/app-keralty.webp",
    tags: VTEX_STACK,
  },
  {
    key: "uniandes",
    title: "Tienda Uniandes",
    link: "https://tienda.uniandes.edu.co/",
    image: "/projects/app-uniandes.webp",
    tags: VTEX_STACK,
  },
  {
    key: "mattelsa",
    title: "Tienda Mattelsa",
    link: "https://www.mattelsa.net/",
    image: "/projects/app-mattelsa.webp",
    tags: VTEX_STACK,
  },
  {
    key: "vine",
    title: "Tienda Vine",
    link: "https://www.vineonline.co.nz/",
    image: "/projects/app-vine.webp",
    tags: VTEX_STACK,
  },
  {
    key: "supermall",
    title: "Tienda Supermall",
    link: "https://www.supermall.pe/",
    image: "/projects/app-supermall.webp",
    tags: VTEX_STACK,
  },
  {
    key: "roomi",
    title: "Colchones Roomi",
    link: "https://roomishop.mx/",
    image: "/projects/app-roomi.webp",
    tags: [TAGS.HTML, TAGS.CSS, TAGS.JAVASCRIPT, TAGS.SHOPIFY],
  },
  {
    key: "bancolombia",
    title: "Bancolombia Personas",
    link: "https://www.bancolombia.com/personas",
    image: "/projects/app-bancolombia-personas.webp",
    tags: [TAGS.ANGULAR, TAGS.TYPESCRIPT, TAGS.SASS, TAGS.HTML],
  },
  {
    key: "mercadoLibre",
    title: "Clon Mercado Libre",
    link: "https://clon-mercado-libre.netlify.app/",
    github: "https://github.com/DemcCode/clon-mercadolibre",
    image: "/projects/app-mercado-libre.webp",
    tags: [TAGS.REACT, TAGS.TYPESCRIPT, TAGS.TAILWIND],
  },
  {
    key: "citasGo",
    title: "Citas Go",
    link: "https://citasgo-apfg.vercel.app/",
    image: "/projects/app-citas-go.webp",
    tags: [TAGS.NEXT, TAGS.RN, TAGS.TYPESCRIPT],
  },
]

const linkClass =
  "inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 rounded-xl px-4 min-h-11 text-sm font-bold transition-all w-fit"

export function Projects() {
  const { t } = useTranslation()

  return (
    <section id="work" className="py-8 md:py-16 bg-muted/30">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-center mb-10 reveal">
          <div>
            <h2 className="section-title text-center">
              {t("projects.title")}
            </h2>
            <p className="mt-4 text-muted-foreground text-base md:text-lg text-center">
              {t("projects.subtitle")}
            </p>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, index) => (
            <div
              key={project.key}
              className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 bg-background hover-lift reveal aspect-4/4"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />

              {/* Overlay - always visible on mobile, on hover/focus on desktop */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 md:p-6">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-1">
                  {project.title}
                </h3>
                <p className="text-gray-200 text-xs md:text-sm font-medium mb-4">
                  {t(`projects.items.${project.key}`)}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag.name}
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-tag text-white"
                    >
                      <img src={tag.icon} alt="" className="w-3.5 h-3.5" />
                      {tag.name}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      <ExternalLink className="w-4 h-4" />
                      {t("projects.preview")}
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      <Github className="w-4 h-4" />
                      {t("projects.code")}
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
