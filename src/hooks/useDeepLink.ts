/**
 * useDeepLink Hook
 * Parses URL paths to enable shareable links to specific content
 * 
 * Only files get URLs; directories and other commands keep the URL at /.
 *
 * Supported URL patterns:
 * - /writings/heads-up → cat writings/heads-up.md
 * - /projects/my-project → cat projects/my-project.md
 * - /whoami → cat whoami.md
 */

import { useMemo } from 'react'
import type { CommandResult, CommandContext } from '../types/Command.types'
import { resolvePath } from '../utils/filesystem'

/** Paths that are not files: opening them lands on the home screen */
const NON_FILE_PATHS = new Set(['writings', 'projects', 'help'])

const NO_DEEP_LINK: DeepLinkResult = {
  hasDeepLink: false,
  command: null,
  contentType: null,
  slug: null,
}

export interface DeepLinkResult {
  /** Whether a deep link was detected */
  hasDeepLink: boolean
  /** The command to execute (e.g., "cat writings/sample-post") */
  command: string | null
  /** The content type (writings or projects) */
  contentType: 'writings' | 'projects' | null
  /** The content slug */
  slug: string | null
}

/**
 * Parse the current URL path for deep links
 * Also checks for ?deeplink= query param (used by OG static pages)
 */
export function parseDeepLink(pathname: string): DeepLinkResult {
  // Check for deeplink query parameter (from OG static page redirects)
  // Only check on root path to avoid false positives
  if (pathname === '/' || pathname === '') {
    const urlParams = new URLSearchParams(window.location.search)
    const deeplinkParam = urlParams.get('deeplink')
    if (deeplinkParam) {
      // Clean the URL by removing the query param and navigate to the deep link path
      const cleanPath = decodeURIComponent(deeplinkParam)
      // Preserve preview param through the redirect
      const previewParam = urlParams.get('preview')
      const suffix = previewParam ? `?preview=${previewParam}` : ''
      window.history.replaceState({}, '', cleanPath + suffix)
      // Parse the deep link path (recursive call with the actual path)
      return parseDeepLink(cleanPath)
    }
    // No deeplink param on root - not a deep link
    return { hasDeepLink: false, command: null, contentType: null, slug: null }
  }

  // Remove leading slash and any trailing slashes
  const path = pathname.replace(/^\/+|\/+$/g, '')
  
  // Directory listings (and old /help links) are not shareable: go home
  if (!path || NON_FILE_PATHS.has(path)) {
    return NO_DEEP_LINK
  }

  // Match patterns: writings/slug or projects/slug → cat writings/slug.md
  const contentMatch = path.match(/^(writings|projects)\/(.+)$/)
  if (contentMatch) {
    const [, contentType, slug] = contentMatch
    return {
      hasDeepLink: true,
      command: `cat ${contentType}/${slug}.md`,
      contentType: contentType as 'writings' | 'projects',
      slug,
    }
  }

  // Single file paths like whoami → cat whoami.md
  // This handles any other path as a potential file
  return {
    hasDeepLink: true,
    command: `cat ${path}.md`,
    contentType: null,
    slug: path,
  }
}

/**
 * Hook to get deep link info from current URL
 */
export function useDeepLink(): DeepLinkResult {
  return useMemo(() => {
    return parseDeepLink(window.location.pathname)
  }, [])
}

/**
 * Clear the deep link from URL without reload
 * Called after the command has been executed
 */
export function clearDeepLinkFromUrl(): void {
  if (window.location.pathname !== '/') {
    window.history.replaceState({}, '', '/')
  }
}

/**
 * Update the URL based on command result and context
 * This enables shareable URLs as users navigate
 * 
 * @param input - The command that was executed
 * @param result - The result of the command execution
 * @param context - The terminal context AFTER command execution (includes updated currentPath)
 */
export function updateUrlFromCommand(
  input: string, 
  result: CommandResult, 
  context: CommandContext
): void {
  // Don't update URL for failed commands
  if (!result.success) {
    return
  }

  // Only opening a file gets its own URL; everything else (ls, cd, help, ...) is "/"
  let newPath = '/'

  // cat and its aliases (read, open, view)
  const catMatch = input.trim().toLowerCase().match(/^(?:cat|read|open|view)\s+(\S+?)(?:\.md)?$/)
  if (catMatch) {
    // Resolve relative paths (e.g. "heads-up" inside writings, "../whoami") against the cwd
    const resolved = resolvePath(context.currentPath, catMatch[1]).replace(/^~\/?/, '')
    const fileName = resolved.split('/').pop() ?? ''
    // Hidden files (the easter egg) stay unlinkable
    if (resolved && !fileName.startsWith('.')) {
      newPath = `/${resolved}`
    }
  }

  // Only update if path changed
  if (window.location.pathname !== newPath) {
    window.history.pushState({}, '', newPath)
  }
}

/**
 * Get command from URL path for browser back/forward navigation
 */
export function getCommandFromPath(pathname: string): string | null {
  const result = parseDeepLink(pathname)
  return result.hasDeepLink ? result.command : null
}
