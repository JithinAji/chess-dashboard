import { useEffect, useState } from 'react'
import { AnalysisBoardPage } from './components/chesscom/AnalysisBoardPage'
import { ChessComDashboard } from './components/chesscom/ChessComDashboard'
import { appHref, handleInternalLinkClick, parseRoute, usePathname } from './lib/router'

function App() {
  const pathname = usePathname()
  const route = parseRoute(pathname)
  const [chosenArchive, setChosenArchive] = useState<string | null>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    document.title =
      route.name === 'analysis'
        ? 'Analysis board — Chess Website'
        : route.name === 'not-found'
          ? 'Page not found — Chess Website'
          : 'Chess Website'
  }, [route.name])

  if (route.name === 'analysis') {
    return (
      <AnalysisBoardPage
        key={`${route.year}-${route.month}-${route.gameUuid}`}
        year={route.year}
        month={route.month}
        gameUuid={route.gameUuid}
      />
    )
  }

  if (route.name === 'not-found') {
    return (
      <main className="analysis-page">
        <h1 className="analysis-title">Page not found</h1>
        <p className="state-message">The page you requested does not exist.</p>
        <p>
          <a
            className="terminal-link"
            href={appHref('/')}
            onClick={(event) => handleInternalLinkClick(event, '/')}
          >
            ← Back to dashboard
          </a>
        </p>
      </main>
    )
  }

  return (
    <ChessComDashboard
      chosenArchive={chosenArchive}
      onChooseArchive={setChosenArchive}
    />
  )
}

export default App
