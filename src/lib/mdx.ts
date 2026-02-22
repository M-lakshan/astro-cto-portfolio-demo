/**
 * MDX utilities for rendering markdown content
 */

export interface MDXComponentProps {
  components?: Record<string, any>;
}

/**
 * Default components for MDX rendering
 */
export const defaultMDXComponents = {
  // Typography components can be added here
  wrapper: ({ children }: { children?: any }) => children,
};
