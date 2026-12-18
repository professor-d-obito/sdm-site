import React from 'react'
import { Star } from 'lucide-react'
import { TESTIMONIALS } from '../data/sdmData'
import Reveal from './Reveal'

const METRICS = [
  { value: '500,000+', label: 'Active developers & teams' },
  { value: '99.99%', label: 'Global edge uptime SLA' },
  { value: '<800ms', label: 'Cloud sandbox spin-up' },
  { value: '18 PoPs', label: 'Low-latency edge regions' },
]

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 lg:py-22 bg-[#F4F5FF]/70 border-b border-[#E2E5F1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-[#E2E5F1] text-xs font-bold uppercase tracking-wider text-[#673DE6]">
            Developer Proof
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#1D1E2C] tracking-tight">
            Trusted by 500,000+ builders and engineering teams
          </h2>
          <p className="text-sm sm:text-base text-[#54577A]">
            From weekend MVPs to multi-region SaaS platforms, teams rely on SDM for deployment speed and rock-solid uptime.
          </p>
        </Reveal>

        {/* Metrics Strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {METRICS.map((m, idx) => (
            <Reveal
              key={m.label}
              delay={idx * 70}
              className="rounded-2xl bg-white border border-[#E2E5F1] hover:border-[#673DE6]/50 p-5 text-center shadow-2xs transition-all duration-200 hover:-translate-y-1"
            >
              <p className="font-mono text-2xl sm:text-3xl font-extrabold text-[#673DE6]">
                {m.value}
              </p>
              <p className="text-xs sm:text-sm text-[#54577A] mt-1 font-medium">
                {m.label}
              </p>
            </Reveal>
          ))}
        </div>

        {/* 3 Testimonial Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <Reveal
              key={t.name}
              delay={idx * 90}
              as="article"
              className="rounded-2xl bg-white border border-[#E2E5F1] p-6 sm:p-7 flex flex-col justify-between shadow-[0_8px_28px_rgba(29,30,44,0.04)] hover:border-[#673DE6]/50 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(29,30,44,0.08)] transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-0.5 text-[#00B090]" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <span className="font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F4F5FF] text-[#673DE6]">
                    {t.metric}
                  </span>
                </div>

                <p className="text-sm text-[#1D1E2C] leading-relaxed">
                  {t.quote}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E2E5F1] flex items-center gap-3">
                <div
                  className={`h-11 w-11 rounded-full bg-gradient-to-br ${t.accent} text-white font-heading font-bold text-sm flex items-center justify-center shrink-0`}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#1D1E2C]">{t.name}</p>
                  <p className="text-xs text-[#54577A]">{t.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
