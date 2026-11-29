import { useState, useMemo } from 'react'
import { ThemeProvider } from './components/atoms/ThemeProvider'
import { ErrorBoundary } from './components/atoms/ErrorBoundary'
import { StartupScreen } from './components/organisms/StartupScreen'
import { Terminal } from './components/organisms/Terminal'
import { parseDeepLink } from './hooks/useDeepLink'

const SPLASH_SEEN_KEY = 'portfolio-splash-seen'

function hasSeenSplash(): boolean {
  try {
    return localStorage.getItem(SPLASH_SEEN_KEY) === 'true'
  } catch {
    return false // storage blocked (e.g. some private modes)
  }
}

function markSplashSeen(): void {
  try {
    localStorage.setItem(SPLASH_SEEN_KEY, 'true')
  } catch {
    // ignore: the splash will just show again next visit
  }
}

function App() {
  // Check for deep link on initial load
  const deepLink = useMemo(() => parseDeepLink(window.location.pathname), [])

  // Skip startup screen for deep links and for visitors who have already dismissed it.
  // It can still be shown on demand via the header (restart).
  const [isStarted, setIsStarted] = useState(() => deepLink.hasDeepLink || hasSeenSplash())

  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        {!isStarted && (
          <StartupScreen
            onActivate={() => {
              markSplashSeen()
              setIsStarted(true)
            }}
          />
        )}
        {isStarted && (
          <Terminal 
            initialCommand={deepLink.hasDeepLink ? deepLink.command : null} 
            onRestart={() => {
              // Reset URL to root when restarting
              window.history.pushState({}, '', '/')
              setIsStarted(false)
            }}
          />
        )}
      </ThemeProvider>
    </ErrorBoundary>
  )
}

export default App