import React, { useState, useRef, useEffect } from 'react'
import {
  ChevronDown,
  Search,
  Menu,
  X,
  ArrowRight,
  Globe,
  Sparkles,
  Terminal,
  CheckCircle2,
  Sun,
  Moon,
  Monitor,
} from 'lucide-react'
import { NAV_MENUS, getWhatsAppUrl } from '../data/sdmData'

export function SdmLogo({ dark = false, onNavigate }) {
  return (
    <a
      href="/"
      onClick={(e) => {
        if (onNavigate && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
          e.preventDefault()
          onNavigate('/')
        }
      }}
      className="flex items-center gap-2.5 group focus:outline-none"
    >
      <div className="logo-badge relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-[#E2E5F1] shadow-xs transition-transform duration-200 group-hover:scale-105 p-1">
        <svg viewBox="0 0 120 120" className="h-full w-full" fill="none" aria-hidden="true">
          <path d="M60 12L104 37.4L60 62.8L16 37.4L60 12Z" fill="#673DE6" />
          <path d="M13 42.6L57 68V108L13 82.6V42.6Z" fill="#5A30DA" />
          <path d="M63 68L107 42.6V82.6L63 108V68Z" fill="#1D1E2C" />
          <path
            d="M72 67.5L83 71.2L72 86.2"
            stroke="#00B090"
            strokeWidth="5.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M84.5 85.5L95 79.5"
            stroke="#00B090"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle cx="96.5" cy="78.6" r="4.4" fill="#00B090" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-heading text-[15px] sm:text-[17px] font-bold tracking-tight ${
            dark ? 'text-white' : 'text-[#1D1E2C]'
          }`}
        >
          Software Developer Machine
        </span>
        <span
          className={`font-mono text-[10px] font-semibold tracking-widest uppercase mt-0.5 ${
            dark ? 'text-[#A59BFF]' : 'text-[#673DE6]'
          }`}
        >
          SDM CLOUD &amp; IT
        </span>
      </div>
    </a>
  )
}

export default function Navbar({ onOpenConsole, theme = 'light', onChangeTheme, onNavigate }) {
  const handleInternalLink = (e, href, external, afterClick) => {
    afterClick?.()
    if (!external && onNavigate && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault()
      onNavigate(href)
    }
  }
  const [activeMenu, setActiveMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState('Products')
  const [langOpen, setLangOpen] = useState(false)
  const [themeOpen, setThemeOpen] = useState(false)
  const [selectedLang, setSelectedLang] = useState('EN')
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [bannerVisible, setBannerVisible] = useState(true)

  const navRef = useRef(null)
  const languages = [
    { code: 'EN', label: 'English (Global)' },
    { code: 'IN', label: 'English (India)' },
    { code: 'DE', label: 'Deutsch' },
    { code: 'JP', label: '日本語' },
  ]
  const themes = [
    { id: 'light', label: 'Light', icon: Sun },
    { id: 'dark', label: 'Dark', icon: Moon },
    { id: 'system', label: 'System', icon: Monitor },
  ]
  const currentTheme = themes.find((t) => t.id === theme) || themes[0]
  const CurrentThemeIcon = currentTheme.icon

  useEffect(() => {
    function handleClickOutside(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveMenu(null)
        setLangOpen(false)
        setThemeOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const allSearchItems = Object.entries(NAV_MENUS).flatMap(([category, group]) =>
    group.items.map((item) => ({ ...item, category }))
  )

  const filteredSearch = searchQuery.trim()
    ? allSearchItems.filter(
        (item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : allSearchItems.slice(0, 6)

  return (
    <div ref={navRef} className="sticky top-0 z-50 w-full">
      {/* 1. Top Announcement Bar */}
      {bannerVisible && (
        <div className="bg-[#2F1C6A] text-white text-xs sm:text-sm py-2 px-4 relative">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 sm:gap-3 pr-6 text-center">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Sparkles className="h-3.5 w-3.5 text-[#00B090] shrink-0 hidden sm:inline" />
              <span>Free custom <code className="font-mono text-[#00B090] font-semibold">.dev</code> domain for 1 year included with annual plans</span>
            </span>
            <a
              href={getWhatsAppUrl(
                'Hi Software Developer Machine (SDM), I want to claim the free custom .dev domain offer with an annual plan.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#00E0B8] hover:text-white underline underline-offset-4 transition-colors shrink-0"
            >
              Claim offer →
            </a>
          </div>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-1 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Main Sticky Navbar */}
      <header className="bg-white/95 backdrop-blur-md border-b border-[#E2E5F1] shadow-[0_2px_12px_rgba(29,30,44,0.04)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[70px] flex items-center justify-between gap-4">
          {/* Left: Brand */}
          <SdmLogo onNavigate={onNavigate} />

          {/* Center: Mega-menu Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
            {Object.keys(NAV_MENUS).map((key) => {
              const isOpen = activeMenu === key
              return (
                <div
                  key={key}
                  className="relative"
                  onMouseEnter={() => setActiveMenu(key)}
                  onMouseLeave={() => setActiveMenu(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActiveMenu(isOpen ? null : key)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[14px] font-medium transition-colors cursor-pointer ${
                      isOpen
                        ? 'text-[#673DE6] bg-[#F4F5FF]'
                        : 'text-[#1D1E2C] hover:text-[#673DE6] hover:bg-[#F4F5FF]/70'
                    }`}
                  >
                    <span>{key}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#673DE6]' : 'text-[#54577A]'
                      }`}
                    />
                  </button>

                  {/* Mega-menu Dropdown */}
                  {isOpen && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[540px] animate-fade-slide">
                      <div className="bg-white rounded-2xl border border-[#E2E5F1] shadow-[0_20px_50px_rgba(29,30,44,0.12)] p-5">
                        <div className="flex items-center justify-between border-b border-[#E2E5F1] pb-3 mb-3">
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-[#673DE6]">
                              {key}
                            </p>
                            <p className="text-xs text-[#54577A] mt-0.5">
                              {NAV_MENUS[key].description}
                            </p>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2.5">
                          {NAV_MENUS[key].items.map((item) => (
                            <a
                              key={item.title}
                              href={item.href}
                              target={item.external ? '_blank' : undefined}
                              rel={item.external ? 'noopener noreferrer' : undefined}
                              onClick={(e) => handleInternalLink(e, item.href, item.external, () => setActiveMenu(null))}
                              className="group rounded-xl p-3 border border-transparent hover:border-[#E2E5F1] hover:bg-[#F4F5FF]/70 transition-all"
                            >
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-semibold text-[#1D1E2C] group-hover:text-[#673DE6] transition-colors">
                                  {item.title}
                                </span>
                                {item.badge && (
                                  <span
                                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                                      item.badge === 'Live'
                                        ? 'bg-[#00B090]/15 text-[#008C73]'
                                        : 'bg-[#00B090] text-white'
                                    }`}
                                  >
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-[#54577A] mt-1 leading-relaxed">
                                {item.desc}
                              </p>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Selector */}
            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => {
                  setThemeOpen(false)
                  setLangOpen(!langOpen)
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold text-[#1D1E2C] hover:bg-[#F4F5FF] border border-transparent hover:border-[#E2E5F1] transition-colors cursor-pointer"
                aria-label="Select Language"
              >
                <Globe className="h-4 w-4 text-[#54577A]" />
                <span>{selectedLang}</span>
                <ChevronDown className="h-3.5 w-3.5 text-[#54577A]" />
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl border border-[#E2E5F1] shadow-lg py-1.5 animate-fade-slide">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => {
                        setSelectedLang(lang.code)
                        setLangOpen(false)
                      }}
                      className="w-full px-3.5 py-2 text-left text-xs flex items-center justify-between hover:bg-[#F4F5FF] text-[#1D1E2C] cursor-pointer"
                    >
                      <span>{lang.label}</span>
                      {selectedLang === lang.code && (
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#673DE6]" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Theme Selector */}
            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => {
                  setLangOpen(false)
                  setThemeOpen(!themeOpen)
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold text-[#1D1E2C] hover:bg-[#F4F5FF] border border-transparent hover:border-[#E2E5F1] transition-colors cursor-pointer"
                aria-label="Select Theme"
              >
                <CurrentThemeIcon className="h-4 w-4 text-[#54577A]" />
                <span>{currentTheme.label}</span>
                <ChevronDown className="h-3.5 w-3.5 text-[#54577A]" />
              </button>
              {themeOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white rounded-xl border border-[#E2E5F1] shadow-lg py-1.5 animate-fade-slide">
                  {themes.map((item) => {
                    const ThemeIcon = item.icon
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onChangeTheme?.(item.id)
                          setThemeOpen(false)
                        }}
                        className="w-full px-3.5 py-2 text-left text-xs flex items-center justify-between hover:bg-[#F4F5FF] text-[#1D1E2C] cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-2">
                          <ThemeIcon className="h-3.5 w-3.5 text-[#54577A]" />
                          <span>{item.label}</span>
                        </span>
                        {theme === item.id && (
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#673DE6]" />
                        )}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Search Icon Button */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search SDM platform"
              className="inline-flex items-center justify-center h-9 w-9 rounded-lg text-[#54577A] hover:text-[#673DE6] hover:bg-[#F4F5FF] border border-transparent hover:border-[#E2E5F1] transition-colors cursor-pointer"
            >
              <Search className="h-4.5 w-4.5" />
            </button>

            {/* Outline Button: My Console */}
            <button
              type="button"
              onClick={onOpenConsole}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#1D1E2C]/20 hover:border-[#673DE6] text-sm font-semibold text-[#1D1E2C] hover:text-[#673DE6] hover:bg-[#F4F5FF] transition-all cursor-pointer"
            >
              <Terminal className="h-4 w-4 text-[#673DE6]" />
              <span>My Console</span>
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle mobile menu"
              className="lg:hidden inline-flex items-center justify-center h-9 w-9 rounded-lg border border-[#E2E5F1] text-[#1D1E2C] hover:bg-[#F4F5FF] cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E2E5F1] bg-white max-h-[80vh] overflow-y-auto px-4 py-4 animate-fade-slide">
            <div className="space-y-2">
              {Object.entries(NAV_MENUS).map(([key, group]) => {
                const expanded = mobileExpanded === key
                return (
                  <div key={key} className="rounded-xl border border-[#E2E5F1] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(expanded ? null : key)}
                      className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-[#1D1E2C] bg-[#F4F5FF]/50 cursor-pointer"
                    >
                      <span>{key}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          expanded ? 'rotate-180 text-[#673DE6]' : ''
                        }`}
                      />
                    </button>
                    {expanded && (
                      <div className="px-3 py-2 space-y-1 bg-white">
                        {group.items.map((item) => (
                          <a
                            key={item.title}
                            href={item.href}
                            target={item.external ? '_blank' : undefined}
                            rel={item.external ? 'noopener noreferrer' : undefined}
                            onClick={(e) => handleInternalLink(e, item.href, item.external, () => setMobileOpen(false))}
                            className="block rounded-lg px-3 py-2 hover:bg-[#F4F5FF]"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium text-[#1D1E2C]">
                                {item.title}
                              </span>
                              {item.badge && (
                                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#00B090] text-white">
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-[#54577A] mt-0.5">{item.desc}</p>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
            <div className="mt-4 pt-4 border-t border-[#E2E5F1] flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#54577A]">Theme</span>
              <div className="inline-flex p-1 rounded-lg bg-[#F4F5FF] border border-[#E2E5F1]">
                {themes.map((item) => {
                  const ThemeIcon = item.icon
                  const active = theme === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onChangeTheme?.(item.id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        active ? 'bg-[#673DE6] text-white' : 'text-[#54577A]'
                      }`}
                    >
                      <ThemeIcon className="h-3.5 w-3.5" />
                      <span>{item.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-[#E2E5F1] flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenConsole()
                }}
                className="flex-1 py-2.5 px-4 rounded-lg border border-[#673DE6] text-[#673DE6] font-semibold text-sm text-center cursor-pointer"
              >
                My Console
              </button>
              <a
                href="/#pricing"
                onClick={(e) => handleInternalLink(e, '/#pricing', false, () => setMobileOpen(false))}
                className="flex-1 py-2.5 px-4 rounded-lg bg-[#673DE6] text-white font-semibold text-sm text-center"
              >
                Start Building
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#1D1E2C]/60 backdrop-blur-xs flex items-start justify-center pt-20 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl bg-white rounded-2xl border border-[#E2E5F1] shadow-2xl overflow-hidden animate-fade-slide"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E2E5F1]">
              <Search className="h-5 w-5 text-[#673DE6]" />
              <input
                type="text"
                autoFocus
                maxLength={100}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, CLI commands, pricing, or docs..."
                className="flex-1 text-sm text-[#1D1E2C] placeholder-[#54577A] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-xs font-mono px-2 py-1 rounded bg-[#F4F5FF] text-[#54577A] hover:text-[#1D1E2C] cursor-pointer"
              >
                ESC
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-3 space-y-1">
              {filteredSearch.length === 0 ? (
                <p className="text-sm text-[#54577A] text-center py-6">
                  No matching features found for “{searchQuery}”.
                </p>
              ) : (
                filteredSearch.map((item) => (
                  <a
                    key={`${item.category}-${item.title}`}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    onClick={(e) => handleInternalLink(e, item.href, item.external, () => setSearchOpen(false))}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-[#F4F5FF] transition-colors group"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wide text-[#673DE6]">
                          {item.category}
                        </span>
                        <span className="text-sm font-semibold text-[#1D1E2C] group-hover:text-[#673DE6]">
                          {item.title}
                        </span>
                      </div>
                      <p className="text-xs text-[#54577A] mt-0.5">{item.desc}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#54577A] group-hover:text-[#673DE6]" />
                  </a>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
