import React from 'react'
import { ArrowLeft } from 'lucide-react'

export default function LegalPage({ page, onNavigate }) {
  const handleHome = (e) => {
    if (onNavigate && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault()
      onNavigate('/')
    }
  }

  return (
    <section className="py-12 lg:py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-xs font-medium text-[#54577A]">
            <li>
              <a
                href="/"
                onClick={handleHome}
                className="hover:text-[#673DE6] transition-colors inline-flex items-center gap-1"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Home
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-[#1D1E2C] font-semibold" aria-current="page">
              {page.h1}
            </li>
          </ol>
        </nav>

        <header className="pb-8 border-b border-[#E2E5F1] space-y-2">
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#1D1E2C] tracking-tight">
            {page.h1}
          </h1>
          <p className="text-xs sm:text-sm text-[#54577A]">
            Last updated: {page.updated} • Software Developer Machine (www.sdmachine.site)
          </p>
        </header>

        <div className="pt-8 space-y-8">
          {page.sections.map((section) => (
            <article key={section.heading} className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-bold text-[#1D1E2C]">
                {section.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#54577A] leading-relaxed">
                {section.body}
              </p>
              {section.bullets?.length > 0 && (
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-[#54577A]">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
