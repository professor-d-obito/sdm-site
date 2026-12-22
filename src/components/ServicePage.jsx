import React from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronDown, MessageCircle, ShieldCheck } from 'lucide-react'
import { SERVICE_PAGES } from '../data/seoRoutes'
import { WHATSAPP_DISPLAY, getWhatsAppUrl } from '../data/sdmData'

export default function ServicePage({ page, onNavigate }) {
  const relatedPages = SERVICE_PAGES.filter((p) => page.related?.includes(p.path))

  const handleLinkClick = (e, path) => {
    if (onNavigate && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault()
      onNavigate(path)
    }
  }

  return (
    <div className="bg-white">
      {/* Breadcrumb & Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F5FF] via-white to-white pt-10 pb-14 lg:pt-14 lg:pb-20 border-b border-[#E2E5F1]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-[400px] w-[400px] rounded-full bg-[#673DE6]/12 blur-3xl"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#54577A]">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLinkClick(e, '/')}
                  className="hover:text-[#673DE6] transition-colors inline-flex items-center gap-1"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Home
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[#1D1E2C] font-semibold" aria-current="page">
                {page.navLabel}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#673DE6]/10 border border-[#673DE6]/20 text-[#673DE6] text-xs font-bold tracking-wide uppercase">
                <span className="h-2 w-2 rounded-full bg-[#00B090]" />
                {page.badge}
              </span>

              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1D1E2C] leading-[1.1]">
                {page.h1}
              </h1>

              <p className="text-base sm:text-lg text-[#54577A] leading-relaxed max-w-2xl">
                {page.lead}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href={getWhatsAppUrl(page.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#673DE6] hover:bg-[#5025D1] text-white font-semibold text-sm sm:text-base shadow-[0_10px_25px_rgba(103,61,230,0.28)] transition-all"
                >
                  <MessageCircle className="h-4.5 w-4.5 text-[#00E0B8]" />
                  <span>{page.ctaLabel}</span>
                </a>
                <a
                  href="/#pricing"
                  onClick={(e) => handleLinkClick(e, '/#pricing')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-white border border-[#E2E5F1] hover:border-[#673DE6] text-[#1D1E2C] hover:text-[#673DE6] font-semibold text-sm sm:text-base transition-all"
                >
                  <span>Compare All Plans</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#54577A] pt-1">
                <ShieldCheck className="h-4 w-4 text-[#00B090] shrink-0" />
                <span>Direct WhatsApp onboarding ({WHATSAPP_DISPLAY}) • 24/7 engineering support</span>
              </div>
            </div>

            {/* Pricing Highlight Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white border-2 border-[#673DE6]/30 shadow-[0_20px_50px_rgba(103,61,230,0.12)] p-7 sm:p-8 space-y-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#673DE6]">
                  Starting Investment
                </p>
                <div className="flex items-baseline gap-2.5 flex-wrap">
                  <span className="font-heading text-4xl sm:text-5xl font-extrabold text-[#1D1E2C]">
                    {page.startingPrice}
                  </span>
                  {page.priceUnit && (
                    <span className="text-base font-medium text-[#54577A]">{page.priceUnit}</span>
                  )}
                  {page.originalPrice && (
                    <span className="text-sm line-through text-[#54577A]/70">{page.originalPrice}</span>
                  )}
                </div>
                {page.oneTimePrice && (
                  <p className="text-sm font-medium text-[#008C73] bg-[#00B090]/10 border border-[#00B090]/25 rounded-xl px-3.5 py-2 inline-block">
                    Or {page.oneTimePrice} one-time project option
                  </p>
                )}

                <div className="pt-2 border-t border-[#E2E5F1]">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#54577A] mb-3">
                    What&apos;s Included
                  </p>
                  <ul className="space-y-2.5">
                    {page.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#1D1E2C]">
                        <Check className="h-4.5 w-4.5 text-[#00B090] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#1D1E2C] tracking-tight">
              Key capabilities &amp; business outcomes
            </h2>
            <p className="text-sm sm:text-base text-[#54577A] mt-2">
              Every build is tailored directly with our engineering team — zero bloated templates.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {page.features.map((feat) => (
              <div
                key={feat.title}
                className="rounded-2xl bg-[#F4F5FF]/55 border border-[#E2E5F1] p-6 sm:p-7 space-y-2"
              >
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[#1D1E2C]">
                  {feat.title}
                </h3>
                <p className="text-sm text-[#54577A] leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service FAQ */}
      {page.faqs?.length > 0 && (
        <section className="py-14 lg:py-16 bg-[#F4F5FF]/50 border-y border-[#E2E5F1]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1D1E2C] tracking-tight text-center mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {page.faqs.map((item) => (
                <details
                  key={item.q}
                  open
                  className="group rounded-2xl bg-white border border-[#E2E5F1] px-5 sm:px-6 py-4"
                >
                  <summary className="list-none flex items-center justify-between gap-4 cursor-pointer font-heading text-sm sm:text-base font-bold text-[#1D1E2C]">
                    <span>{item.q}</span>
                    <ChevronDown className="h-4.5 w-4.5 text-[#673DE6] shrink-0 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="pt-3 text-xs sm:text-sm text-[#54577A] leading-relaxed">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Services */}
      {relatedPages.length > 0 && (
        <section className="py-14 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#1D1E2C] mb-6">
              Explore related SDM solutions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedPages.map((rel) => (
                <a
                  key={rel.path}
                  href={rel.path}
                  onClick={(e) => handleLinkClick(e, rel.path)}
                  className="group rounded-2xl bg-white border border-[#E2E5F1] hover:border-[#673DE6] p-5 transition-all hover:-translate-y-1 hover:shadow-md flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#673DE6]">
                      {rel.badge}
                    </span>
                    <h3 className="font-heading text-base font-bold text-[#1D1E2C] mt-1.5 group-hover:text-[#673DE6] transition-colors">
                      {rel.navLabel}
                    </h3>
                    <p className="text-xs text-[#54577A] mt-1.5 leading-relaxed">
                      From {rel.startingPrice}
                      {rel.priceUnit}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#673DE6]">
                    Learn more <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
