import React from 'react'
import { Compass, Globe, Workflow, Building2, ArrowRight, MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '../data/sdmData'
import Reveal from './Reveal'

const CONSULTING_ITEMS = [
  {
    title: 'Website & App Consulting',
    desc: 'UI/UX planning, frontend/backend architecture, and launch strategy tailored to your business.',
    icon: Globe,
  },
  {
    title: 'Automation & AIOS Consulting',
    desc: 'Workflow mapping, API/webhook automation planning, and custom AI Operating System design.',
    icon: Workflow,
  },
  {
    title: 'CRM & ERP Consulting',
    desc: 'Sales pipeline design, inventory, billing, HR, and multi-branch system scoping for your team.',
    icon: Building2,
  },
  {
    title: 'Technical Architecture Consulting',
    desc: '1-on-1 engineering guidance, security reviews, performance tuning, and scaling roadmaps.',
    icon: Compass,
  },
]

export default function ConsultingSection({ onNavigate }) {
  const handleDetail = (e) => {
    if (onNavigate && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault()
      onNavigate('/consulting')
    }
  }
  return (
    <section
      id="consulting"
      className="py-14 lg:py-16 bg-[#F4F5FF]/70 border-y border-[#E2E5F1]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#1D1E2C] tracking-tight">
              Consulting
            </h2>
            <p className="text-sm sm:text-base text-[#54577A] leading-relaxed">
              Get direct 1-on-1 consultation for your website, automation, CRM, ERP, or AIOS project before you build.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="/consulting"
              onClick={handleDetail}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-white border border-[#E2E5F1] hover:border-[#673DE6] text-[#1D1E2C] hover:text-[#673DE6] text-sm font-semibold transition-all"
            >
              <span>View Consulting Details</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={getWhatsAppUrl(
                'Hi Software Developer Machine (SDM), I want to book a consultation.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#673DE6] hover:bg-[#5025D1] text-white text-sm font-semibold shadow-[0_10px_25px_rgba(103,61,230,0.24)] hover:-translate-y-0.5 transition-all"
            >
              <MessageCircle className="h-4 w-4 text-[#00E0B8]" />
              <span>Book Consultation</span>
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CONSULTING_ITEMS.map((item, idx) => {
            const Icon = item.icon
            return (
              <Reveal
                key={item.title}
                delay={idx * 70}
                className="group rounded-2xl bg-white border border-[#E2E5F1] hover:border-[#673DE6] p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_36px_rgba(29,30,44,0.08)]"
              >
                <div>
                  <div className="h-11 w-11 rounded-xl bg-[#F4F5FF] group-hover:bg-[#673DE6] text-[#673DE6] group-hover:text-white flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 mb-4">
                    <Icon className="h-5.5 w-5.5" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#1D1E2C] group-hover:text-[#673DE6] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#54577A] mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <a
                  href={getWhatsAppUrl(
                    `Hi Software Developer Machine (SDM), I want a consultation for "${item.title}".`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#673DE6]"
                >
                  <span>Consult on WhatsApp</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
