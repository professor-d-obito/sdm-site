import React from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
export { ALL_SEO_ROUTES, getCanonicalUrl, buildStructuredData, SITE_URL } from './data/seoRoutes'

export function render(url) {
  return renderToString(
    <React.StrictMode>
      <App initialPath={url} />
    </React.StrictMode>
  )
}
