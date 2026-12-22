import React from 'react'
import { Globe, Workflow, Building2, BrainCircuit, ArrowRight } from 'lucide-react'
import { getWhatsAppUrl } from '../data/sdmData'
import Reveal from './Reveal'

const BENTO_CARDS = [
  {
    title: 'Websites & Web Apps',
    desc: 'Custom responsive websites, SaaS portals, and high-converting business sites engineered for speed and SEO.',
    tag: 'Custom Web',
    href: '/websites',
    icon: Globe,
  },
  {
    title: 'Workflow Automation',
    desc: 'End-to-end process automation connecting APIs, webhooks, lead capture, invoicing, and background bots.',
    tag: '24/7 Workflows',
    href: '/automation',
    icon: Workflow,
  },
  {
    title: 'CRM & ERP Systems',
    desc: 'Tailored customer pipelines, inventory, billing, HR, and multi-branch operations unified in one platform.',
    tag: 'Business Suites',
    href: '/crm',
    icon: Building2,
  },
  {
    title: 'AIOS (AI Operating Systems)',
    desc: 'Intelligent AI Operating Systems combining multi-agent orchestration, private knowledge bases, and copilots.',
    tag: 'Multi-Agent AI',
    href: '/aios',
    icon: BrainCircuit,
  },
]

export default function InfrastructureBentoSection({ onNavigate }) {
  const handleLink = (e, href) => {
    if (onNavigate && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault()
      onNavigate(href)
    }
  }
  return (
    <section id="infrastructure" className="py-16 lg:py-22 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F4F5FF] border border-[#E2E5F1] text-xs font-bold uppercase tracking-wider text-[#673DE6]">
            Core Software &amp; AI Pillars
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#1D1E2C] tracking-tight">
            Set up the essentials to ship fast
          </h2>
          <p className="text-sm sm:text-base text-[#54577A]">
            Websites, Workflow Automation, CRM &amp; ERP, and AIOS — built and wired together to power your entire business.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BENTO_CARDS.map((card, idx) => {
            const Icon = card.icon
            return (
              <Reveal
                key={card.title}
                delay={idx * 80}
                className="group rounded-2xl bg-[#F4F5FF]/55 hover:bg-white border border-[#E2E5F1] hover:border-[#673DE6]/60 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_34px_rgba(29,30,44,0.08)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="h-12 w-12 rounded-xl bg-white border border-[#E2E5F1] group-hover:bg-[#673DE6] group-hover:border-[#673DE6] text-[#673DE6] group-hover:text-white flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-xs">
                      <Icon className="h-5.5 w-5.5" />
                    </div>
                    <span className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#00B090]/12 text-[#008C73]">
                      {card.tag}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#1D1E2C]">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#54577A] mt-2 leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2">
                  <a
                    href={card.href}
                    onClick={(e) => handleLink(e, card.href)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#673DE6] hover:text-[#5025D1]"
                  >
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                  <a
                    href={getWhatsAppUrl(
                      `Hi Software Developer Machine (SDM), I want to book / order "${card.title}" (${card.tag}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#008C73] hover:underline"
                  >
                    Book →
                  </a>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
