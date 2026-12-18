import React, { useState } from 'react'
import { ChevronDown, ArrowRight, ShieldCheck } from 'lucide-react'
import { FAQ_ITEMS, getWhatsAppUrl } from '../data/sdmData'
import Reveal from './Reveal'

export default function FaqAndCtaSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="py-16 lg:py-22 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* FAQ Header */}
        <Reveal className="text-center space-y-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F4F5FF] border border-[#E2E5F1] text-xs font-bold uppercase tracking-wider text-[#673DE6]">
            Frequently Asked Questions
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#1D1E2C] tracking-tight">
            Everything you need to know
          </h2>
          <p className="text-sm sm:text-base text-[#54577A]">
            Clear answers about deployments, container support, domains, and custom IT services.
          </p>
        </Reveal>

        {/* 6-Item Accordion */}
        <div className="mt-10 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={item.q}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-[#673DE6] bg-[#F4F5FF]/45'
                    : 'border-[#E2E5F1] bg-white hover:border-[#673DE6]/40'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4.5 text-left cursor-pointer"
                >
                  <span className="font-heading text-sm sm:text-base font-bold text-[#1D1E2C]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#673DE6]' : 'text-[#54577A]'
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 text-xs sm:text-sm text-[#54577A] leading-relaxed animate-fade-slide">
                    {item.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Bottom Banner CTA */}
      <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 lg:mt-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#2F1C6A] via-[#4C2AC6] to-[#673DE6] px-6 py-12 sm:px-12 sm:py-16 text-center text-white shadow-[0_24px_60px_rgba(47,28,106,0.28)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-[#00B090]/25 blur-3xl animate-float-slow"
          />
          <div className="relative max-w-2xl mx-auto space-y-5">
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ready to launch your next big build?
            </h2>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              Spin up your first cloud machine in under 30 seconds with a free custom <code className="font-mono text-[#00E0B8]">.dev</code> domain and 24/7 WhatsApp support.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={getWhatsAppUrl(
                  'Hi Software Developer Machine (SDM), I am ready to get started and book a build/service.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-banner-btn inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-white text-[#2F1C6A] hover:bg-[#F4F5FF] font-bold text-sm sm:text-base shadow-lg transition-all"
              >
                <span>Get Started Now</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-white/90 font-medium">
                <ShieldCheck className="h-4 w-4 text-[#00E0B8]" />
                Direct WhatsApp onboarding
              </span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
