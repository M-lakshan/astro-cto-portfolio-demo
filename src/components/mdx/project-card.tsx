import React from "react"
import { ArrowRight, Database, Code2, Wrench } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface ProjectCardProps {
  icon?: string
  title: string
  subtitle: string
  href: string
  variant?: string
  children: React.ReactNode
}

/**
 * ProjectCard component for manual project cards in MDX
 * Note: For dynamic project grids, use DynamicProjectGrid which automatically
 * uses the 'excerpt' field from project metadata
 */

const iconMap = {
  Database,
  Code2,
  Wrench,
} as const

export const getVariantClasses = (variant:string,) => {
  const color = (variant?.includes("char")) ? `${variant}a` : variant;

  return {
    card: `group hover:border-${color}/50 transition-all duration-300`,
    iconBg: `bg-${color}/10 group-hover:bg-${color}/20`,
    iconColor: `text-${color}`,
    button: `text-${color} hover:bg-${color}/10 hover:text-${color}`
  };
}

export function ProjectCard({
  icon,
  title,
  subtitle,
  href,
  variant = "primary",
  children,
}: ProjectCardProps) {
  const IconComponent = icon ? iconMap[icon as keyof typeof iconMap] : null
  const classes = getVariantClasses(variant);

  return (
    <Card className={classes.card}>
      <CardHeader className="pb-3 md:pb-6">
        {IconComponent && (
          <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center mb-3 md:mb-4 transition-colors ${classes.iconBg}`}>
            <IconComponent className={`w-5 h-5 md:w-6 md:h-6 ${classes.iconColor}`} />
          </div>
        )}
        <CardTitle className="text-lg md:text-xl">{title}</CardTitle>
        <CardDescription className="text-sm md:text-base">{subtitle}</CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="text-sm text-muted-foreground mb-3 md:mb-4 leading-relaxed prose prose-sm max-w-none">
          {children}
        </div>
        <a href={href}>
          <Button
            variant="ghost"
            className={`group/btn py-3 px-2 min-h-[44px] font-normal text-sm cursor-pointer ${classes.button}`}
          >
            Learn about {title}
            <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </a>
      </CardContent>
    </Card>
  )
}
