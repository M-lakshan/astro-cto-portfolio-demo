import { HeroSection } from "./hero-section"
import { ProjectCard } from "./project-card"
import { ProjectGrid } from "./project-grid"
import { DynamicProjectGrid } from "./dynamic-project-grid"
import { ContactSection } from "./contact-section"
import { Button } from "./button"
import { NotFoundSection } from "./not-found-section"

export function useMDXComponents(components: Record<string, any> = {}) {
  const { userUid, ...otherComponents } = components
  
  return {
    // Custom MDX components with userUid context
    HeroSection,
    ProjectCard,
    ProjectGrid,
    DynamicProjectGrid: (props: any) => <DynamicProjectGrid {...props} userUid={userUid} />,
    ContactSection,
    Button,
    NotFoundSection,
    // Allow overrides
    ...otherComponents,
  }
}
