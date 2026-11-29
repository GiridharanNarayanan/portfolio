/**
 * Motd Component
 * "Message of the day" shown above the first prompt on a normal visit, so
 * first-time visitors learn who this is and where to start without typing.
 */

import type { ReactNode } from 'react'
import { useMarkdownContent } from '../../../hooks/useMarkdownContent'
import { useMobileCommand } from '../../../context/MobileCommandContext'
import { cn } from '../../../utils/cn'

function MotdLink({ command, children }: { command: string; children: ReactNode }) {
  const { touchMode, executeCommand } = useMobileCommand()
  return (
    <button
      type="button"
      onClick={() => executeCommand(command)}
      // Keep focus in the command input on desktop
      onMouseDown={(e) => e.preventDefault()}
      title={command}
      className={cn(
        'font-mono bg-transparent p-0 text-left text-terminal-accent',
        'underline underline-offset-4 decoration-1 decoration-terminal-accent/40',
        'hover:decoration-terminal-accent cursor-pointer',
        touchMode && 'touch-manipulation py-1'
      )}
    >
      {children}
    </button>
  )
}

export function Motd() {
  const { items } = useMarkdownContent('writings')
  const latest = items[0]

  return (
    <div className="font-mono space-y-1 mb-4" data-testid="motd">
      <p className="text-terminal-text">
        Hi, I'm Giri. Engineering leader who builds.
      </p>
      <p className="text-terminal-muted">
        Start with <MotdLink command="cat ~/whoami.md">whoami.md</MotdLink>
        {latest && (
          <>
            {', or read my latest: '}
            <MotdLink command={`cat ~/writings/${latest.slug}.md`}>{latest.title}</MotdLink>
          </>
        )}
      </p>
    </div>
  )
}
