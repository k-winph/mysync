import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import ErrorBoundary from './components/ErrorBoundary'
import { FeedbackProvider } from './components/ui/Feedback'
import { CelebrationProvider } from './components/Celebration'
// Self-hosted pixel font (used by the Pixel theme for numbers; bundled so it
// works offline). The default theme ignores it via the --font-num token.
import '@fontsource/silkscreen/400.css'
import '@fontsource/silkscreen/700.css'
// Self-hosted serif for the Paper / Ledger theme (bundled for offline use).
// Other themes ignore it via the --font-base / --font-num tokens.
import '@fontsource/roboto-slab/400.css'
import '@fontsource/roboto-slab/700.css'
import './index.css'

// `basename` must match `base` in vite.config.js so routing works on GitHub Pages.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter basename="/mysync/">
        <FeedbackProvider>
          <CelebrationProvider>
            <App />
          </CelebrationProvider>
        </FeedbackProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
)
