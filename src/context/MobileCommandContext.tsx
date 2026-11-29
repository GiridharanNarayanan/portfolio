/**
 * Mobile Command Context
 * Provides command execution capability to nested components
 */

import { createContext, useContext, type ReactNode } from 'react'
import { getDirectoryGeneration } from './directoryGeneration'

interface MobileCommandContextValue {
  /** Whether items should render as large touch targets (phones, tablets) */
  touchMode: boolean
  /** Execute a command */
  executeCommand: (command: string) => void
  /** Current generation number (increments on directory change) */
  generation: number
}

const MobileCommandContext = createContext<MobileCommandContextValue | null>(null)

export interface MobileCommandProviderProps {
  children: ReactNode
  touchMode: boolean
  onCommandExecute: (command: string) => void
}

/**
 * Provider for mobile command execution
 * Generation is managed by the cd command via directoryGeneration module
 */
export function MobileCommandProvider({
  children,
  touchMode,
  onCommandExecute,
}: MobileCommandProviderProps) {
  return (
    <MobileCommandContext.Provider
      value={{
        touchMode,
        executeCommand: onCommandExecute,
        generation: getDirectoryGeneration(),
      }}
    >
      {children}
    </MobileCommandContext.Provider>
  )
}

/**
 * Hook to access mobile command context
 */
export function useMobileCommand(): MobileCommandContextValue {
  const context = useContext(MobileCommandContext)
  if (!context) {
    // Return a no-op context if not inside a provider
    return {
      touchMode: false,
      executeCommand: () => {},
      generation: 0,
    }
  }
  return context
}
