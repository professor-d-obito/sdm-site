import React from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronDown, MessageCircle, Minus, ShieldCheck } from 'lucide-react'
import { WHATSAPP_DISPLAY, getWhatsAppUrl } from '../data/sdmData'

export default function ComparePage({ page, onNavigate }) {
  const handleLink = (e, href) => {
    if (onNavigate && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F5FF] via-white to-white pt-10 pb-14 lg:pt-14 lg:pb-18 border-b border-[#E2E5F1]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-[380px] w-[380px] rounded-full bg-[#673DE6]/12 blur-3xl"
        />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <nav aria-label="Breadcrumb" className="flex justify-center">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#54577A]">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLink(e, '/')}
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

          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#673DE6]/10 border border-[#673DE6]/20 text-[#673DE6] text-xs font-bold tracking-wide uppercase">
            <span className="h-2 w-2 rounded-full bg-[#00B090]" />
            {page.badge}
          </span>

          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1D1E2C] leading-[1.1]">
            {page.h1}
          </h1>

          <p className="text-base sm:text-lg text-[#54577A] leading-relaxed max-w-3xl mx-auto">
            {page.lead}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <a
              href="/#pricing"
              onClick={(e) => handleLink(e, '/#pricing')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#673DE6] hover:bg-[#5025D1] text-white font-semibold text-sm sm:text-base shadow-[0_10px_25px_rgba(103,61,230,0.28)] transition-all"
            >
              <span>Compare SDM Plans (from ₹460/mo)</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={getWhatsAppUrl(
                `Hi Software Developer Machine (SDM), I am comparing SDM vs ${page.competitor} and want help migrating.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-white border border-[#E2E5F1] hover:border-[#673DE6] text-[#1D1E2C] hover:text-[#673DE6] font-semibold text-sm sm:text-base transition-all"
            >
              <MessageCircle className="h-4.5 w-4.5 text-[#00B090]" />
              <span>Ask About Free Migration</span>
            </a>
          </div>
        </div>
      </section>

      {/* Side-by-Side Comparison Table */}
      <section className="py-14 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#1D1E2C] tracking-tight">
              Feature-by-feature comparison
            </h2>
            <p className="text-sm sm:text-base text-[#54577A] mt-2">
              How SDM stacks up against {page.competitor} for real production workloads.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E2E5F1] overflow-hidden shadow-[0_12px_36px_rgba(29,30,44,0.06)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="bg-[#F4F5FF] border-b border-[#E2E5F1] text-xs font-bold uppercase tracking-wider text-[#1D1E2C]">
                    <th className="py-4 px-5">Capability</th>
                    <th className="py-4 px-5 text-[#673DE6]">Software Developer Machine (SDM)</th>
                    <th className="py-4 px-5 text-[#54577A]">{page.competitor}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E5F1] text-sm bg-white">
                  {page.rows.map((row) => (
                    <tr key={row.feature} className="hover:bg-[#F4F5FF]/35">
                      <td className="py-4 px-5 font-semibold text-[#1D1E2C]">{row.feature}</td>
                      <td className="py-4 px-5 text-[#1D1E2C]">
                        <span className="inline-flex items-start gap-2">
                          <CheckCircle2 className="h-4.5 w-4.5 text-[#00B090] shrink-0 mt-0.5" />
                          <span>{row.sdm}</span>
                        </span>
                      </td>
                      <td className="py-4 px-5 text-[#54577A]">
                        <span className="inline-flex items-start gap-2">
                          <Minus className="h-4.5 w-4.5 text-[#54577A]/60 shrink-0 mt-0.5" />
                          <span>{row.competitor}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {page.footnote && (
            <p className="text-xs text-[#54577A] mt-3 text-center">{page.footnote}</p>
          )}
        </div>
      </section>

      {/* Why Teams Switch */}
      <section className="py-14 lg:py-18 bg-[#F4F5FF]/55 border-y border-[#E2E5F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#1D1E2C] tracking-tight">
              Why developers &amp; agencies switch to SDM
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {page.reasons.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white border border-[#E2E5F1] p-6 sm:p-7 space-y-2"
              >
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[#1D1E2C]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#54577A] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      {page.faqs?.length > 0 && (
        <section className="py-14 lg:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1D1E2C] tracking-tight text-center mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {page.faqs.map((item) => (
                <details
                  key={item.q}
                  open
                  className="group rounded-2xl bg-[#F4F5FF]/40 border border-[#E2E5F1] px-5 sm:px-6 py-4"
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
            <div className="mt-10 text-center">
              <p className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#54577A]">
                <ShieldCheck className="h-4 w-4 text-[#00B090]" />
                <span>Need migration help? Message SDM directly on WhatsApp ({WHATSAPP_DISPLAY}).</span>
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
