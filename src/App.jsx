import React, { useState, useEffect } from 'react'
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
import Footer from './components/Footer'
import ConsoleModal from './components/ConsoleModal'
import { WHATSAPP_DISPLAY, getWhatsAppUrl } from './data/sdmData'

const VALID_THEMES = ['light', 'dark', 'system']

export default function App() {
  const [pricingMode, setPricingMode] = useState('cloud')
  const [modalOpen, setModalOpen] = useState(false)
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('sdm-theme')
      return VALID_THEMES.includes(saved) ? saved : 'light'
    }
    return 'light'
  })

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

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1D1E2C]">
      <Navbar
        onOpenConsole={() => setModalOpen(true)}
        theme={theme}
        onChangeTheme={setTheme}
      />

      <main className="flex-1">
        <HeroSection />
        <DualPathSection onSelectMode={setPricingMode} />
        <ConsultingSection />
        <PricingSection
          pricingMode={pricingMode}
          setPricingMode={setPricingMode}
        />
        <FeatureShowcaseSection />
        <InfrastructureBentoSection />
        <CopilotSpotlightSection />
        <TestimonialsSection />
        <FaqAndCtaSection />
      </main>

      <Footer />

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
