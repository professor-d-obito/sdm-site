import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const ssrDir = path.join(rootDir, '.ssr-tmp')
const templatePath = path.join(distDir, 'index.html')

function escapeHtmlAttr(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function escapeHtmlText(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function injectSeoMeta(html, route, canonical, jsonLdObject) {
  const safeTitle = escapeHtmlText(route.title)
  const safeTitleAttr = escapeHtmlAttr(route.title)
  const safeDescAttr = escapeHtmlAttr(route.description)
  const safeCanonical = escapeHtmlAttr(canonical)
  const safeJsonLd = JSON.stringify(jsonLdObject).replaceAll('<', '\\u003c')

  let out = html
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${safeDescAttr}" />`
  )
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${safeCanonical}" />`
  )
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${safeCanonical}" />`
  )
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${safeTitleAttr}" />`
  )
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${safeDescAttr}" />`
  )
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${safeTitleAttr}" />`
  )
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${safeDescAttr}" />`
  )
  out = out.replace(
    /<script type="application\/ld\+json" id="sdm-jsonld">[\s\S]*?<\/script>/,
    `<script type="application/ld+json" id="sdm-jsonld">${safeJsonLd}</script>`
  )
  return out
}

function buildSitemapXml(routes, getCanonicalUrl, lastmod) {
  const urls = routes
    .map((route) => {
      const loc = escapeHtmlText(getCanonicalUrl(route.path))
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${route.changefreq}</changefreq>\n    <priority>${route.priority}</priority>\n  </url>`
    })
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

async function run() {
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing ${templatePath}. Run "vite build" first.`)
  }
  const serverEntryPath = path.join(ssrDir, 'entry-server.js')
  if (!fs.existsSync(serverEntryPath)) {
    throw new Error(`Missing ${serverEntryPath}. Run "vite build --ssr src/entry-server.jsx --outDir .ssr-tmp" first.`)
  }

  const template = fs.readFileSync(templatePath, 'utf-8')
  const { render, ALL_SEO_ROUTES, getCanonicalUrl, buildStructuredData } = await import(
    pathToFileURL(serverEntryPath).href
  )

  const generated = []
  for (const route of ALL_SEO_ROUTES) {
    const appHtml = render(route.path)
    const canonical = getCanonicalUrl(route.path)
    const jsonLd = buildStructuredData(route.path)

    let pageHtml = template.replace('<!--app-html-->', appHtml)
    pageHtml = injectSeoMeta(pageHtml, route, canonical, jsonLd)

    if (route.path === '/') {
      fs.writeFileSync(path.join(distDir, 'index.html'), pageHtml, 'utf-8')
      generated.push('dist/index.html')
    } else {
      const slug = route.path.replace(/^\/+/, '').replace(/\/+$/, '')
      const outFile = path.join(distDir, `${slug}.html`)
      fs.mkdirSync(path.dirname(outFile), { recursive: true })
      fs.writeFileSync(outFile, pageHtml, 'utf-8')
      generated.push(`dist/${slug}.html`)
    }
  }

  const today = new Date().toISOString().slice(0, 10)
  const sitemapXml = buildSitemapXml(ALL_SEO_ROUTES, getCanonicalUrl, today)
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8')
  fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), sitemapXml, 'utf-8')

  fs.rmSync(ssrDir, { recursive: true, force: true })

  console.log(`Prerendered ${generated.length} routes:`)
  for (const file of generated) console.log(`  - ${file}`)
  console.log(`Updated sitemap.xml with ${ALL_SEO_ROUTES.length} URLs (lastmod: ${today}).`)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
