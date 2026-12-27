import React, { useState, useEffect, useCallback } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import DualPathSection from './components/DualPathSection'
import ConsultingSection from './components/ConsultingSection'
import PricingSection from './components/PricingSection'
import FeatureShowcaseSection from './components/FeatureShowcaseSection'
import InfrastructureBentoSection from './components/InfrastructureBentoSection'
import CopilotSpotlightSection from './components/CopilotSpotlightSection'
import TestimonialsSection from './components/TestimonialsSection'
import FaqAndCtaSection from './components/FaqAndCtaSection'
import ServicePage from './components/ServicePage'
import ComparePage from './components/ComparePage'
import LegalPage from './components/LegalPage'
import Footer from './components/Footer'
import ConsoleModal from './components/ConsoleModal'
import { WHATSAPP_DISPLAY, getWhatsAppUrl } from './data/sdmData'
import {
  SERVICE_PAGES,
  COMPARISON_PAGES,
  LEGAL_PAGES,
  getRouteSeo,
  getCanonicalUrl,
  buildStructuredData,
} from './data/seoRoutes'

const VALID_THEMES = ['light', 'dark', 'system']

function normalizePath(rawPath) {
  if (!rawPath) return '/'
  const [pathOnly] = rawPath.split('#')
  const trimmed = pathOnly.replace(/\/+$/, '')
  return trimmed || '/'
}

function updateDocumentMeta(pathname) {
  const seo = getRouteSeo(pathname)
  document.title = seo.title

  const setMeta = (selector, attr, value) => {
    const el = document.querySelector(selector)
    if (el) el.setAttribute(attr, value)
  }

  const canonical = getCanonicalUrl(seo.path)
  setMeta('meta[name="description"]', 'content', seo.description)
  setMeta('link[rel="canonical"]', 'href', canonical)
  setMeta('meta[property="og:url"]', 'content', canonical)
  setMeta('meta[property="og:title"]', 'content', seo.title)
  setMeta('meta[property="og:description"]', 'content', seo.description)
  setMeta('meta[name="twitter:title"]', 'content', seo.title)
  setMeta('meta[name="twitter:description"]', 'content', seo.description)

  const jsonLd = document.getElementById('sdm-jsonld')
  if (jsonLd) {
    jsonLd.textContent = JSON.stringify(buildStructuredData(seo.path))
  }
}

export default function App({ initialPath = '/' }) {
  const [currentPath, setCurrentPath] = useState(() => normalizePath(initialPath))
  const [pricingMode, setPricingMode] = useState('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [theme, setTheme] = useState('light')

  // Sync saved theme after mount to avoid SSR/client hydration mismatch
  useEffect(() => {
    const saved = localStorage.getItem('sdm-theme')
    if (VALID_THEMES.includes(saved) && saved !== 'light') {
      setTheme(saved)
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    const media = window.matchMedia('(prefers-color-scheme: dark)')

    const applyTheme = () => {
      const useDark = theme === 'dark' || (theme === 'system' && media.matches)
      root.classList.toggle('theme-dark', useDark)
    }

    applyTheme()
    localStorage.setItem('sdm-theme', theme)

    media.addEventListener('change', applyTheme)
    return () => media.removeEventListener('change', applyTheme)
  }, [theme])

  useEffect(() => {
    const onPopState = () => {
      const next = normalizePath(window.location.pathname)
      setCurrentPath(next)
      updateDocumentMeta(next)
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback((href) => {
    if (!href || typeof href !== 'string') return
    if (href.startsWith('http://') || href.startsWith('https://')) {
      window.open(href, '_blank', 'noopener,noreferrer')
      return
    }

    const [pathPart, hashPart] = href.split('#')
    const targetPath = pathPart ? normalizePath(pathPart) : currentPath

    if (targetPath !== currentPath) {
      window.history.pushState({}, '', hashPart ? `${targetPath}#${hashPart}` : targetPath)
      setCurrentPath(targetPath)
      updateDocumentMeta(targetPath)
    } else if (hashPart) {
      window.history.replaceState({}, '', `${targetPath}#${hashPart}`)
    }

    if (hashPart) {
      setTimeout(() => {
        const el = document.getElementById(hashPart)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 40)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [currentPath])

  const servicePage = SERVICE_PAGES.find((p) => p.path === currentPath)
  const comparePage = COMPARISON_PAGES.find((p) => p.path === currentPath)
  const legalPage = LEGAL_PAGES.find((p) => p.path === currentPath)

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1D1E2C]">
      <Navbar
        onOpenConsole={() => setModalOpen(true)}
        theme={theme}
        onChangeTheme={setTheme}
        onNavigate={navigate}
      />

      <main className="flex-1">
        {servicePage ? (
          <ServicePage page={servicePage} onNavigate={navigate} />
        ) : comparePage ? (
          <ComparePage page={comparePage} onNavigate={navigate} />
        ) : legalPage ? (
          <LegalPage page={legalPage} onNavigate={navigate} />
        ) : (
          <>
            <HeroSection />
            <DualPathSection onSelectMode={setPricingMode} />
            <ConsultingSection onNavigate={navigate} />
            <PricingSection
              pricingMode={pricingMode}
              setPricingMode={setPricingMode}
              onNavigate={navigate}
            />
            <FeatureShowcaseSection />
            <InfrastructureBentoSection onNavigate={navigate} />
            <CopilotSpotlightSection />
            <TestimonialsSection />
            <FaqAndCtaSection />
          </>
        )}
      </main>

      <Footer onNavigate={navigate} />

      <ConsoleModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />

      {/* Floating Direct WhatsApp Order & Booking Button */}
      <a
        href={getWhatsAppUrl(
          'Hi Software Developer Machine (SDM), I want to book or order a service/plan.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Order or book on WhatsApp (${WHATSAPP_DISPLAY})`}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#1EB958] text-[#072112] font-bold text-xs sm:text-sm shadow-[0_12px_30px_rgba(37,211,102,0.38)] transition-all duration-300 hover:scale-105 hover:-translate-y-0.5"
      >
        <span className="relative flex h-2.5 w-2.5 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#072112] opacity-50" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#072112]" />
        </span>
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current shrink-0" aria-hidden="true">
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375a9.923 9.923 0 004.75 1.219c5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-.984-.328-1.703-.641-2.984-1.297-4.938-4.313-5.094-4.516-.141-.203-1.219-1.625-1.219-3.094s.766-2.188 1.047-2.484c.281-.297.609-.375.813-.375s.406 0 .578.016c.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.141.156-.297.313-.125.609.172.297.766 1.266 1.656 2.047 1.141 1.016 2.094 1.328 2.391 1.484.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.281.094 1.766.828 2.063.984.297.156.5.219.578.344.078.125.078.734-.172 1.438z" />
        </svg>
        <span className="hidden sm:inline">Book on WhatsApp</span>
      </a>
    </div>
  )
}
