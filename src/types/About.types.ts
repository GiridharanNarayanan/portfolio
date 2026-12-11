/**
 * About Page Types
 * Defines structures for the about page and its career layers
 */

/**
 * Contact link item
 */
export interface ContactLink {
  /** Label for the link (e.g., 'Email', 'GitHub') */
  label: string
  /** URL or mailto link */
  url: string
  /** Icon name or emoji */
  icon?: string
}

/**
 * A product shown in a career layer. Without a logo it is listed as text only.
 */
export interface CareerProduct {
  name: string
  /** Path to the product icon under /public */
  logo?: string
}

/**
 * One layer of the career story, shown as an entry in `git log --career`
 */
export interface CareerLayer {
  /** e.g. 'Making developers productive' */
  title: string
  /** Start date in YYYY-MM format */
  start: string
  /** End date in YYYY-MM format, undefined for the current layer */
  end?: string
  /** Role during this layer, shown as a git tag */
  role: 'ic' | 'lead' | 'manager'
  products: CareerProduct[]
}

/**
 * Complete about page content structure
 */
export interface AboutContent {
  /** One-line introduction shown after the name */
  tagline: string
  /** Markdown-formatted personal introduction/bio */
  blurb: string
  /** Path to resume PDF (relative to /public) */
  resumeUrl: string
  /** Contact links for reaching out */
  contactLinks: ContactLink[]
  /** Career layers, newest first */
  careerLayers: CareerLayer[]
}
