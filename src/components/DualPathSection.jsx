import React from 'react'
import { ArrowRight, Layers, Server } from 'lucide-react'
import Reveal from './Reveal'

export default function DualPathSection({ onSelectMode }) {
  return (
    <section id="dual-paths" className="py-12 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Light Theme */}
          <Reveal delay={0}>
            <a
              href="#pricing"
              onClick={() => onSelectMode('cloud')}
              className="group relative h-full rounded-2xl bg-[#F4F5FF] border border-[#E2E5F1] hover:border-[#673DE6] p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(103,61,230,0.12)]"
            >
              <div className="space-y-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-[#E2E5F1] text-[#673DE6] shadow-xs transition-transform duration-300 group-hover:scale-110">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#1D1E2C] group-hover:text-[#673DE6] transition-colors">
                    Plans and pricing — Build and scale your software
                  </h2>
                  <p className="text-sm sm:text-base text-[#54577A] mt-2 leading-relaxed">
                    Explore plans to launch apps, host databases, and automate workflows.
                  </p>
                </div>
              </div>

              <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#673DE6]">
                <span>Explore Cloud App Plans</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
              </div>
            </a>
          </Reveal>

          {/* Card 2: Dark Theme (#1D1E2C) */}
          <Reveal delay={120}>
            <a
              href="#pricing"
              onClick={() => onSelectMode('vps')}
              className="group relative h-full rounded-2xl bg-[#1D1E2C] border border-[#2F314A] hover:border-[#673DE6] p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(29,30,44,0.25)]"
            >
              <div className="space-y-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#2F1C6A] border border-[#673DE6]/40 text-[#00E0B8] transition-transform duration-300 group-hover:scale-110">
                  <Server className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-white group-hover:text-[#C4BCFF] transition-colors">
                    For engineering &amp; business teams — Ship CRM, ERP &amp; AIOS
                  </h2>
                  <p className="text-sm sm:text-base text-[#B6B9D6] mt-2 leading-relaxed">
                    Launch custom CRM, Enterprise Resource Planning (ERP), workflow automation, and AI Operating Systems.
                  </p>
                </div>
              </div>

              <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#00E0B8]">
                <span>Explore CRM, ERP, Automation &amp; AIOS</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
