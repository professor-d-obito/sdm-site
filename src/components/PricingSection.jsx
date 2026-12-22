import React, { useState } from 'react'
import { ArrowRight, Check, ChevronDown, ShieldCheck, Sparkles } from 'lucide-react'
import { PRICING_DATA, TECH_SPECS_ROWS, SOLUTIONS_SPECS_ROWS, getWhatsAppUrl } from '../data/sdmData'
import Reveal from './Reveal'

const PLAN_DETAIL_LINKS = {
  'starter-machine': { href: '/websites', label: 'Website details' },
  'developer-pro': { href: '/websites', label: 'Backend site details' },
  'crm-system': { href: '/crm', label: 'CRM details' },
  'erp-system': { href: '/erp', label: 'ERP details' },
  'workflow-automation': { href: '/automation', label: 'Automation details' },
  'aios-platform': { href: '/aios', label: 'AIOS details' },
}

function PlanGrid({ plans, groupKey, heading, subtitle, onNavigate }) {
  const handleLink = (e, href) => {
    if (onNavigate && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  return (
    <div className="mt-12">
      {heading && (
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#1D1E2C]">
              {heading}
            </h3>
            {subtitle && (
              <p className="text-xs sm:text-sm text-[#54577A] mt-1">{subtitle}</p>
            )}
          </div>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
        {plans.map((plan, idx) => {
          const isPopular = plan.highlighted
          const detailLink = PLAN_DETAIL_LINKS[plan.id]
          return (
            <Reveal
              key={`${groupKey}-${plan.id}`}
              delay={idx * 70}
              className={`relative flex flex-col rounded-2xl transition-all duration-300 ${
                isPopular
                  ? 'bg-white border-2 border-[#673DE6] shadow-[0_20px_50px_rgba(103,61,230,0.16)] xl:-translate-y-2 hover:xl:-translate-y-3'
                  : 'bg-white border border-[#E2E5F1] hover:border-[#673DE6]/50 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(29,30,44,0.08)]'
              }`}
            >
              {isPopular && (
                <div className="shimmer-badge bg-[#673DE6] text-white text-[11px] font-bold uppercase tracking-wider text-center py-2 px-4 rounded-t-[13px] flex items-center justify-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#00E0B8]" />
                  <span>{plan.topBanner}</span>
                </div>
              )}

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-heading text-lg font-bold text-[#1D1E2C]">
                    {plan.name}
                  </h4>
                  <span
                    className={`shrink-0 font-mono text-[11px] font-bold px-2.5 py-1 rounded-full ${
                      isPopular
                        ? 'bg-[#00B090] text-white'
                        : 'bg-[#00B090]/12 text-[#008C73]'
                    }`}
                  >
                    {plan.discount}
                  </span>
                </div>

                {isPopular && plan.specialBadge && (
                  <div className="mt-2">
                    <span className="inline-block font-mono text-[10px] font-bold tracking-wide uppercase px-2 py-0.5 rounded bg-[#F4F5FF] text-[#673DE6] border border-[#673DE6]/20">
                      {plan.specialBadge}
                    </span>
                  </div>
                )}

                <p className="text-xs sm:text-sm text-[#54577A] mt-2.5 min-h-[40px] leading-relaxed">
                  {plan.subtitle}
                </p>

                <div className="mt-5 pb-5 border-b border-[#E2E5F1]">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-xs text-[#54577A] line-through">
                      {plan.originalPrice}/mo
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="font-mono text-3xl sm:text-4xl font-extrabold text-[#1D1E2C] tracking-tight">
                      {plan.price}
                    </span>
                    <span className="font-mono text-sm text-[#54577A]">/mo</span>
                  </div>
                  {plan.oneTimePrice && (
                    <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F4F5FF] border border-[#E2E5F1] font-mono text-xs font-semibold text-[#673DE6]">
                      <span>Or {plan.oneTimePrice} one-time</span>
                    </div>
                  )}
                </div>

                <a
                  href={getWhatsAppUrl(
                    `Hi Software Developer Machine (SDM), I want to order the "${plan.name}" plan (${plan.price}/mo${
                      plan.oneTimePrice ? ` or ${plan.oneTimePrice} one-time` : ''
                    } - ${plan.discount}). Please share next steps.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-5 w-full block text-center py-3 px-4 rounded-lg text-sm font-semibold transition-all ${
                    isPopular
                      ? 'bg-[#673DE6] hover:bg-[#5025D1] text-white shadow-[0_8px_20px_rgba(103,61,230,0.28)]'
                      : 'bg-[#F4F5FF] hover:bg-[#673DE6] text-[#673DE6] hover:text-white border border-[#673DE6]/20'
                  }`}
                >
                  {plan.cta}
                </a>

                {plan.oneTimePrice && (
                  <a
                    href={getWhatsAppUrl(
                      `Hi Software Developer Machine (SDM), I want to order the "${plan.name}" plan as a one-time payment of ${plan.oneTimePrice}. Please share next steps.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 block text-center text-xs font-semibold text-[#673DE6] hover:underline"
                  >
                    Book One-Time ({plan.oneTimePrice}) →
                  </a>
                )}

                <ul className="mt-6 space-y-3 flex-1">
                  {plan.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#1D1E2C]">
                      <Check className="h-4 w-4 text-[#00B090] shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>

                {detailLink && (
                  <a
                    href={detailLink.href}
                    onClick={(e) => handleLink(e, detailLink.href)}
                    className="mt-5 pt-4 border-t border-[#E2E5F1] inline-flex items-center justify-center gap-1 text-xs font-bold text-[#673DE6] hover:text-[#5025D1]"
                  >
                    <span>Explore {detailLink.label}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </Reveal>
          )
        })}
      </div>
    </div>
  )
}

export default function PricingSection({ pricingMode, setPricingMode, onNavigate }) {
  const [specsOpen, setSpecsOpen] = useState(false)
  const showCloud = pricingMode === 'all' || pricingMode === 'cloud'
  const showVps = pricingMode === 'all' || pricingMode === 'vps'

  return (
    <section id="pricing" className="py-16 lg:py-22 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4F5FF] border border-[#E2E5F1] text-xs font-bold uppercase tracking-wider text-[#673DE6]">
            Transparent Compute &amp; Software Pricing
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#1D1E2C] tracking-tight">
            Choose the machine or software suite for your workload
          </h2>
          <p className="text-sm sm:text-base text-[#54577A]">
            Start small and scale seamlessly — every plan includes instant deployments, automated SSL, and 24/7 engineering support.
          </p>

          {/* Filter Switch (defaults to 'all' so every service & price is visible & crawlable) */}
          <div className="pt-3 flex justify-center">
            <div
              role="group"
              aria-label="Pricing category toggle"
              className="inline-flex flex-wrap justify-center gap-1 p-1.5 rounded-xl bg-[#F4F5FF] border border-[#E2E5F1] shadow-xs"
            >
              <button
                type="button"
                onClick={() => setPricingMode('all')}
                className={`px-4 sm:px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  pricingMode === 'all'
                    ? 'bg-[#673DE6] text-white shadow-sm'
                    : 'text-[#54577A] hover:text-[#1D1E2C]'
                }`}
              >
                All Plans
              </button>
              <button
                type="button"
                onClick={() => setPricingMode('cloud')}
                className={`px-4 sm:px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  pricingMode === 'cloud'
                    ? 'bg-[#673DE6] text-white shadow-sm'
                    : 'text-[#54577A] hover:text-[#1D1E2C]'
                }`}
              >
                Cloud App Hosting
              </button>
              <button
                type="button"
                onClick={() => setPricingMode('vps')}
                className={`px-4 sm:px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  pricingMode === 'vps'
                    ? 'bg-[#673DE6] text-white shadow-sm'
                    : 'text-[#54577A] hover:text-[#1D1E2C]'
                }`}
              >
                CRM, ERP, Automation &amp; AIOS
              </button>
            </div>
          </div>
        </Reveal>

        {showCloud && (
          <PlanGrid
            plans={PRICING_DATA.cloud}
            groupKey="cloud"
            heading={pricingMode === 'all' ? 'Websites & Cloud App Hosting' : null}
            subtitle="Custom frontend websites, backend cloud apps, and dedicated enterprise clusters."
            onNavigate={onNavigate}
          />
        )}

        {showVps && (
          <PlanGrid
            plans={PRICING_DATA.vps}
            groupKey="vps"
            heading={pricingMode === 'all' ? 'CRM, ERP, Workflow Automation & AIOS' : null}
            subtitle="Custom business software suites and AI Operating Systems tailored to your operations."
            onNavigate={onNavigate}
          />
        )}

        {/* Footer Note + Expandable Technical Specifications Accordion */}
        <div id="pricing-specs" className="mt-10 max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-center text-xs sm:text-sm text-[#54577A]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#1D1E2C]">
              <ShieldCheck className="h-4 w-4 text-[#00B090]" />
              All plans include automated SSL &amp; 24/7 WhatsApp support.
            </span>
            <button
              type="button"
              aria-expanded={specsOpen}
              onClick={() => setSpecsOpen(!specsOpen)}
              className="inline-flex items-center gap-1.5 font-semibold text-[#673DE6] hover:text-[#5025D1] underline underline-offset-4 cursor-pointer"
            >
              <span>View full technical specifications</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  specsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          {specsOpen && (
            <div className="mt-6 space-y-6 animate-fade-slide">
              {showCloud && (
                <div className="rounded-2xl border border-[#E2E5F1] bg-[#F4F5FF]/40 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[640px]">
                      <thead>
                        <tr className="bg-[#F4F5FF] border-b border-[#E2E5F1] text-xs font-bold uppercase tracking-wider text-[#1D1E2C]">
                          <th className="py-3.5 px-4">Cloud Hosting Spec</th>
                          <th className="py-3.5 px-4">Starter</th>
                          <th className="py-3.5 px-4">Developer Pro</th>
                          <th className="py-3.5 px-4 text-[#673DE6]">Scale Machine</th>
                          <th className="py-3.5 px-4">Enterprise</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2E5F1] text-xs sm:text-sm bg-white">
                        {TECH_SPECS_ROWS.map((row) => (
                          <tr key={row.metric} className="hover:bg-[#F4F5FF]/40">
                            <td className="py-3 px-4 font-semibold text-[#1D1E2C]">{row.metric}</td>
                            <td className="py-3 px-4 font-mono text-xs text-[#54577A]">{row.starter}</td>
                            <td className="py-3 px-4 font-mono text-xs text-[#54577A]">{row.pro}</td>
                            <td className="py-3 px-4 font-mono text-xs font-semibold text-[#673DE6]">
                              {row.scale}
                            </td>
                            <td className="py-3 px-4 font-mono text-xs text-[#54577A]">{row.enterprise}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {showVps && (
                <div className="rounded-2xl border border-[#E2E5F1] bg-[#F4F5FF]/40 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[640px]">
                      <thead>
                        <tr className="bg-[#F4F5FF] border-b border-[#E2E5F1] text-xs font-bold uppercase tracking-wider text-[#1D1E2C]">
                          <th className="py-3.5 px-4">Business Software Spec</th>
                          <th className="py-3.5 px-4">CRM</th>
                          <th className="py-3.5 px-4">ERP</th>
                          <th className="py-3.5 px-4">Automation</th>
                          <th className="py-3.5 px-4 text-[#673DE6]">AIOS</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2E5F1] text-xs sm:text-sm bg-white">
                        {SOLUTIONS_SPECS_ROWS.map((row) => (
                          <tr key={row.metric} className="hover:bg-[#F4F5FF]/40">
                            <td className="py-3 px-4 font-semibold text-[#1D1E2C]">{row.metric}</td>
                            <td className="py-3 px-4 font-mono text-xs text-[#54577A]">{row.crm}</td>
                            <td className="py-3 px-4 font-mono text-xs text-[#54577A]">{row.erp}</td>
                            <td className="py-3 px-4 font-mono text-xs text-[#54577A]">{row.automation}</td>
                            <td className="py-3 px-4 font-mono text-xs font-semibold text-[#673DE6]">
                              {row.aios}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
