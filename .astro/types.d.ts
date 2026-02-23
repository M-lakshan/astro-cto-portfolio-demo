/// <reference types="astro/client" />
/// <reference path="content.d.ts" />

declare module "*.astro" {
  const Component: any
  export default Component
}