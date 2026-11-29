/**
 * Commands barrel export
 */

export { registerCommand, getCommand, getAllCommands, getAvailableCommands, hasCommand, clearRegistry, initializeCommands } from './registry'
export { helpCommand } from './help'
export { clearCommand } from './clear'
export { themeCommand, setThemeToggle } from './theme'

// Filesystem commands
export { lsCommand } from './ls'
export { cdCommand } from './cd'
export { pwdCommand } from './pwd'
export { treeCommand } from './tree'
export { catCommand } from './cat'

export type * from './types'
