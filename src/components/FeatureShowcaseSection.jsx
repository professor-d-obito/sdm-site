import React, { useState } from 'react'
import {
  CheckCircle2,
  Sparkles,
  GitPullRequest,
  Bot,
  Sliders,
  Database,
  Globe,
  Shield,
  Terminal,
} from 'lucide-react'
import { FEATURE_TABS } from '../data/sdmData'
import Reveal from './Reveal'

export default function FeatureShowcaseSection() {
  const [activeId, setActiveId] = useState('build')
  const current = FEATURE_TABS.find((t) => t.id === activeId) || FEATURE_TABS[0]

  return (
    <section id="features" className="py-16 lg:py-22 bg-[#F4F5FF] border-y border-[#E2E5F1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E2E5F1] text-xs font-bold uppercase tracking-wider text-[#673DE6]">
            Unified Developer Platform
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#1D1E2C] tracking-tight">
            Your entire stack, in one place
          </h2>
          <p className="text-sm sm:text-base text-[#54577A]">
            Stop stitching together five separate cloud vendors. Move from prompt to global edge scale in one cohesive workflow.
          </p>
        </Reveal>

        {/* 4 Interactive Tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {FEATURE_TABS.map((tab) => {
            const isActive = tab.id === activeId
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#673DE6] text-white shadow-[0_8px_20px_rgba(103,61,230,0.25)]'
                    : 'bg-white text-[#54577A] border border-[#E2E5F1] hover:border-[#673DE6] hover:text-[#673DE6]'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Rich Visual Product Card */}
        <div
          key={current.id}
          className="mt-10 bg-white rounded-2xl border border-[#E2E5F1] shadow-[0_18px_45px_rgba(29,30,44,0.06)] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fade-slide"
        >
          {/* Left Copy */}
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00B090]/12 text-[#008C73] text-xs font-bold uppercase tracking-wide">
              {current.badge}
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1D1E2C] leading-tight">
              {current.title}
            </h3>
            <p className="text-sm sm:text-base text-[#54577A] leading-relaxed">
              {current.description}
            </p>
            <ul className="space-y-3 pt-1">
              {current.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#1D1E2C]">
                  <CheckCircle2 className="h-5 w-5 text-[#00B090] shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Visual Product Mockup */}
          <div className="lg:col-span-7">
            {current.id === 'build' && (
              <div className="rounded-2xl bg-[#1D1E2C] p-5 border border-[#2F314A] text-white space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[#00E0B8]" />
                    <span className="text-xs font-semibold">Live Full-Stack Scaffolding</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#00E0B8]">4 files synced</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#13141F] border border-white/10 p-3.5 space-y-2">
                    <p className="text-[11px] font-mono text-[#A59BFF]">1. Frontend + UI</p>
                    <p className="text-xs text-white/90 font-mono">
                      src/pages/Dashboard.tsx<br />
                      src/components/MetricsChart.tsx
                    </p>
                    <span className="inline-block text-[10px] px-2 py-0.5 rounded bg-[#00B090]/20 text-[#00E0B8]">
                      Tailwind + Vite Ready
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#13141F] border border-white/10 p-3.5 space-y-2">
                    <p className="text-[11px] font-mono text-[#A59BFF]">2. API + Postgres Schema</p>
                    <p className="text-xs text-white/90 font-mono">
                      api/webhooks/stripe.ts<br />
                      prisma/schema.prisma
                    </p>
                    <span className="inline-block text-[10px] px-2 py-0.5 rounded bg-[#673DE6]/30 text-[#C4BCFF]">
                      Migrated to pg16
                    </span>
                  </div>
                </div>
                <div className="rounded-xl bg-[#13141F] border border-[#00B090]/30 p-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs">
                    <Database className="h-4 w-4 text-[#00E0B8]" />
                    <span>Live Preview Sandbox:</span>
                    <code className="font-mono text-[#00E0B8]">sbx-91f.sdm.dev</code>
                  </div>
                  <span className="font-mono text-[11px] text-white/70">Hot Reload On</span>
                </div>
              </div>
            )}

            {current.id === 'deploy' && (
              <div className="rounded-2xl bg-[#1D1E2C] p-5 border border-[#2F314A] text-white space-y-3.5">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <GitPullRequest className="h-4 w-4 text-[#00E0B8]" />
                    <span className="text-xs font-semibold">git push origin main</span>
                  </div>
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#00B090]/20 text-[#00E0B8]">
                    Commit #84a2c1
                  </span>
                </div>
                {[
                  { stage: 'Container Build (Docker Layer Cache)', time: '3.2s', status: 'Cached' },
                  { stage: 'Edge Cache Invalidation (18 PoPs)', time: '0.8s', status: 'Synced' },
                  { stage: 'Wildcard SSL & HTTP/3 Routing', time: '0.4s', status: 'Active' },
                ].map((item) => (
                  <div
                    key={item.stage}
                    className="flex items-center justify-between rounded-xl bg-[#13141F] border border-white/10 px-4 py-3"
                  >
                    <span className="text-xs sm:text-sm font-medium">{item.stage}</span>
                    <div className="flex items-center gap-2.5 font-mono text-xs">
                      <span className="text-[#9CA0C2]">{item.time}</span>
                      <span className="text-[#00E0B8] font-bold">{item.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {current.id === 'scale' && (
              <div className="rounded-2xl bg-[#1D1E2C] p-5 border border-[#2F314A] text-white space-y-3.5">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <Bot className="h-4 w-4 text-[#A59BFF]" />
                    <span className="text-xs font-semibold">Persistent AI Agent Cluster</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#00E0B8]">Auto-Scaling Active</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { name: 'support-triage-agent', load: '1,420 req/hr', mem: '512 MB' },
                    { name: 'invoice-ocr-worker', load: '890 jobs/hr', mem: '1.2 GB' },
                    { name: 'webhook-dispatcher', load: '4.8k events/hr', mem: '256 MB' },
                  ].map((worker) => (
                    <div
                      key={worker.name}
                      className="rounded-xl bg-[#13141F] border border-white/10 p-3.5 space-y-1.5"
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#00B090]" />
                        <span className="font-mono text-[11px] font-bold truncate">
                          {worker.name}
                        </span>
                      </div>
                      <p className="text-xs text-[#C4BCFF] font-mono">{worker.load}</p>
                      <p className="text-[11px] text-[#9CA0C2] font-mono">RAM: {worker.mem}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl bg-[#13141F] border border-white/10 p-3 flex items-center justify-between text-xs">
                  <span className="text-[#9CA0C2]">Cold start overhead:</span>
                  <span className="font-mono text-[#00E0B8] font-bold">0ms (warm snapshots)</span>
                </div>
              </div>
            )}

            {current.id === 'manage' && (
              <div className="rounded-2xl bg-[#1D1E2C] p-5 border border-[#2F314A] text-white space-y-3.5">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <Sliders className="h-4 w-4 text-[#00E0B8]" />
                    <span className="text-xs font-semibold">Control Plane &amp; Secrets Vault</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#A59BFF]">RBAC: Admin</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#13141F] border border-white/10 p-3.5 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      <Shield className="h-4 w-4 text-[#00B090]" /> Encrypted Env Sync
                    </div>
                    <p className="font-mono text-[11px] text-[#9CA0C2]">
                      DATABASE_URL=pg://••••••<br />
                      OPENAI_API_KEY=sk-••••••
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#13141F] border border-white/10 p-3.5 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      <Globe className="h-4 w-4 text-[#A59BFF]" /> Global Edge Regions
                    </div>
                    <p className="font-mono text-[11px] text-[#00E0B8]">
                      BOM • SIN • FRA • IAD • NRT
                    </p>
                  </div>
                </div>
                <div className="rounded-xl bg-[#13141F] border border-white/10 p-3 flex items-center justify-between text-xs font-mono">
                  <span className="flex items-center gap-2 text-[#9CA0C2]">
                    <Terminal className="h-3.5 w-3.5 text-[#673DE6]" /> sdm logs --tail prod
                  </span>
                  <span className="text-[#00E0B8]">0 errors (24h)</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
