import DefaultTemplate from "./DefaultTemplate.astro"
import ProjectTemplate from "./ProjectTemplate.astro"
import NotFoundTemplate from "./NotFoundTemplate.astro"

export { DefaultTemplate, ProjectTemplate, NotFoundTemplate }

export type TemplateComponent = any

export const templateRegistry = {
  project: ProjectTemplate,
  home: DefaultTemplate,
  "not-found": NotFoundTemplate,
} as const

export function getTemplate(type: string) {
  return templateRegistry[type as keyof typeof templateRegistry] ?? DefaultTemplate
}