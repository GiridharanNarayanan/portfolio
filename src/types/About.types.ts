/**
 * About Page Types
 * Defines structures for career timeline and about content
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
 * Career entry for the timeline
 * Represents a job or education position
 */
export interface CareerEntry {
  /** Organization/company name */
  organization: string
  /** Job title or degree */
  role: string
  /** Start date in YYYY-MM format */
  startDate: string
  /** End date in YYYY-MM format, undefined for current positions */
  endDate?: string
  /** Location (city, state/country) */
  location: string
  /** Brief description of the role */
  description: string
  /** Exactly 3 key highlights/achievements */
  highlights: [string, string, string]
  /** Tags for categorizing the role (e.g., 'Developer Productivity') */
  tags?: string[]
  /** Path to organization logo image */
  logo: string
  /** Type of entry for styling differentiation */
  type: 'work' | 'education'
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
  /** Detailed career timeline entries (no longer rendered on the about page) */
  careerTimeline: CareerEntry[]
}
