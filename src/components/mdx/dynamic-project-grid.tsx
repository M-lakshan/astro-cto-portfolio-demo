import { ArrowRight, Database, Code2, Wrench } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getAllContentForLocale, getConfig, type CMSContent } from "@leadcms/sdk"
import { getVariantClasses } from "./project-card";

interface ProjectMetadata extends CMSContent {
  badge?: string
  badgeVariant?: string
  externalLink?: string
  githubLink?: string
  category?: string
  tags?: string[]
  excerpt?: string
}

interface DynamicProjectGridProps {
  title?: string
  maxProjects?: number
  userUid?: string | null
}

const iconMap = {
  Database,
  Code2,
  Wrench,
} as const

// Map project categories/types to icons
const getProjectIcon = (project: ProjectMetadata) => {
  const category = project.category?.toLowerCase() || ""
  const title = project.title?.toLowerCase() || ""
  
  if (category.includes("excel") || title.includes("excel")) return "Wrench"
  if (category.includes("cms") || category.includes("platform") || title.includes("cms")) return "Code2"
  if (category.includes("cmms") || title.includes("tagpoint")) return "Database"
  
  // Default based on tags or fallback
  return "Code2"
}

export function DynamicProjectGrid({ title = "Featured Projects", maxProjects = 3, userUid }: DynamicProjectGridProps) {
  const sdkConfig = getConfig()
  const locale = sdkConfig.defaultLanguage
  
  // Get all project content directly (optimized v3.0 approach)
  // Draft handling is automatic based on NODE_ENV and userUid
  const allProjects: ProjectMetadata[] = getAllContentForLocale(locale, ["project"], userUid) as ProjectMetadata[]
  
  // Sort projects by publishedAt (newest first) and then take the limit
  const projects = allProjects
    .toSorted((a, b) => {
      const dateA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0
      const dateB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0
      return dateB - dateA // Newest first
    })
    .slice(0, maxProjects)
  
  // Prepare projects for display
  const displayProjects = projects.map((project: ProjectMetadata) => ({
    ...project,
    icon: getProjectIcon(project),
    variant: (project.badgeVariant as "primary" | "chart-2" | "chart-4") || "primary"
  }))

  return (
    <section id="projects" className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-16">
      {title && (
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6 md:mb-8">{title}</h2>
      )}
      <div className="grid md:grid-cols-3 gap-4 md:gap-6">
        {displayProjects.map((project: ProjectMetadata & { icon: string; variant: string }) => {
          const IconComponent = iconMap[project.icon as keyof typeof iconMap]
          const classes = getVariantClasses(project.variant);
          
          return (
            <Card key={project.slug} className={`${classes.card} flex flex-col h-full`}>
              <CardHeader className="pb-2 md:pb-3">
                {IconComponent && (
                  <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center mb-3 md:mb-4 transition-colors ${classes.iconBg}`}>
                    <IconComponent className={`w-5 h-5 md:w-6 md:h-6 ${classes.iconColor}`} />
                  </div>
                )}
                <CardTitle className="text-lg md:text-xl">
                  {project.title?.replace(/\s*-.*$/, '') || project.title}
                </CardTitle>
                <CardDescription className="text-sm md:text-base mt-1">
                  {project.badge || project.category || 'Project'}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0 flex flex-col flex-1">
                <div className="text-sm text-muted-foreground mb-4 leading-relaxed prose prose-sm max-w-none flex-1">
                  {project.excerpt || project.description}
                </div>
                <div className="mt-auto space-y-3">
                  {/* External links */}
                  {(project.externalLink || project.githubLink) && (
                    <div className="flex gap-2 flex-wrap">
                      {project.externalLink && (
                        <a href={project.externalLink} target="_blank" rel="noopener noreferrer">
                          <Button variant="outline" className="cursor-pointer">
                            Visit Site
                          </Button>
                        </a>
                      )}
                      {project.githubLink && (
                        <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                          <Button variant="outline" className="cursor-pointer">
                            GitHub
                          </Button>
                        </a>
                      )}
                    </div>
                  )}
                  
                  {/* Learn more link */}
                  <a href={`/${project.slug}`}>
                    <Button
                      variant="ghost"
                      className={`group/btn py-3 px-2 min-h-[44px] font-normal text-sm cursor-pointer ${classes.button}`}
                    >
                      Learn about {project.title?.replace(/\s*-.*$/, '') || project.title}
                      <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </section>
  )
}