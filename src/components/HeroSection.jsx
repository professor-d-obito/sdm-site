import React, { useState } from 'react'
import {
  ShieldCheck,
  Terminal,
  Sparkles,
  Rocket,
  Cpu,
  Workflow,
  Check,
  ExternalLink,
  Lock,
  ArrowRight,
  GitBranch,
  Activity,
} from 'lucide-react'
import { SOCIAL_LOGOS } from '../data/sdmData'

const WORKFLOW_TABS = [
  { id: 'build', label: 'Build', icon: Sparkles },
  { id: 'deploy', label: 'Deploy', icon: Rocket },
  { id: 'scale', label: 'Scale', icon: Cpu },
  { id: 'automate', label: 'Automate', icon: Workflow },
]

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState('build')

  return (
    <section
      id="hero-workflow"
      className="relative overflow-hidden bg-gradient-to-b from-[#F4F5FF] via-white to-white pt-10 pb-14 lg:pt-16 lg:pb-18 border-b border-[#E2E5F1]"
    >
      {/* Subtle animated geometric background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[440px] rounded-full bg-[#673DE6]/12 blur-3xl animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 h-[360px] w-[360px] rounded-full bg-[#00B090]/12 blur-3xl animate-float-reverse"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <div
              style={{ animationDelay: '40ms' }}
              className="animate-hero-in inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#673DE6]/10 border border-[#673DE6]/20 text-[#673DE6] text-xs font-bold tracking-wide uppercase"
            >
              <span className="h-2 w-2 rounded-full bg-[#00B090] animate-pulse" />
              AI-Powered Developer Cloud
            </div>

            <h1
              style={{ animationDelay: '120ms' }}
              className="animate-hero-in font-heading text-4xl sm:text-5xl lg:text-[50px] font-extrabold tracking-tight text-[#1D1E2C] leading-[1.08]"
            >
              Software Developer Machine —{' '}
              <span className="text-[#673DE6]">Websites, CRM, ERP, Automation &amp; AIOS.</span>
            </h1>

            <p
              style={{ animationDelay: '200ms' }}
              className="animate-hero-in text-base sm:text-lg text-[#54577A] leading-relaxed max-w-xl"
            >
              End-to-end IT services, 1-on-1 consulting, custom website &amp; program development, and full-stack development — alongside cloud hosting, CRM, ERP, workflow automation, and AIOS with 24/7 support.
            </p>

            <div
              style={{ animationDelay: '280ms' }}
              className="animate-hero-in flex flex-wrap items-center gap-3.5 pt-1"
            >
              <a
                href="#pricing"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#673DE6] hover:bg-[#5025D1] text-white font-semibold text-sm sm:text-base shadow-[0_10px_25px_rgba(103,61,230,0.28)] hover:shadow-[0_14px_30px_rgba(80,37,209,0.38)] hover:-translate-y-0.5 transition-all"
              >
                <span>Start Building</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <button
                type="button"
                onClick={() => setActiveTab('deploy')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-white border border-[#E2E5F1] hover:border-[#673DE6] text-[#1D1E2C] hover:text-[#673DE6] font-semibold text-sm sm:text-base hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Terminal className="h-4 w-4 text-[#673DE6]" />
                <span>Explore CLI</span>
              </button>
            </div>

            <div
              style={{ animationDelay: '350ms' }}
              className="animate-hero-in flex items-center gap-2.5 text-xs sm:text-sm text-[#54577A] pt-1"
            >
              <ShieldCheck className="h-4.5 w-4.5 text-[#00B090] shrink-0" />
              <span>Instant environment spin-up • 24/7 WhatsApp engineer support</span>
            </div>
          </div>

          {/* Right Column (Interactive Showcase Card) */}
          <div style={{ animationDelay: '200ms' }} className="lg:col-span-6 animate-hero-in">
            <div className="bg-[#1D1E2C] rounded-2xl border border-[#2E3047] shadow-[0_24px_60px_rgba(29,30,44,0.22)] p-3 sm:p-4 transition-transform duration-300 hover:-translate-y-1">
              {/* 4-tab switcher pill bar */}
              <div
                role="tablist"
                aria-label="SDM Workflow Modes"
                className="grid grid-cols-4 gap-1.5 bg-[#13141F] p-1.5 rounded-xl border border-white/10 mb-3"
              >
                {WORKFLOW_TABS.map((tab) => {
                  const Icon = tab.icon
                  const isActive = activeTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#673DE6] text-white shadow-sm'
                          : 'text-[#9CA0C2] hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span>{tab.label}</span>
                    </button>
                  )
                })}
              </div>

              {/* Dynamic Interactive UI Mockup Window */}
              <div className="rounded-xl bg-[#11121B] border border-white/10 overflow-hidden min-h-[330px] flex flex-col">
                {/* Window Chrome */}
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#181926] border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                  </div>
                  <span className="font-mono text-[11px] text-[#9CA0C2]">
                    {activeTab === 'build' && 'sdm-studio — AI Prompt-to-Code'}
                    {activeTab === 'deploy' && 'bash — sdm deploy --prod'}
                    {activeTab === 'scale' && 'telemetry — cluster-prod-01'}
                    {activeTab === 'automate' && 'agents — workflow-dag.yaml'}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#00B090] bg-[#00B090]/15 px-2 py-0.5 rounded-full">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00B090]" />
                    ONLINE
                  </span>
                </div>

                {/* Tab Content */}
                <div className="p-4 flex-1 flex flex-col justify-between animate-fade-slide" key={activeTab}>
                  {activeTab === 'build' && (
                    <div className="space-y-3">
                      <div className="rounded-lg bg-[#1C1E2E] border border-[#673DE6]/40 p-3">
                        <div className="flex items-center justify-between text-[11px] text-[#A59BFF] mb-1">
                          <span className="font-semibold flex items-center gap-1.5">
                            <Sparkles className="h-3.5 w-3.5" /> Prompt
                          </span>
                          <span className="font-mono text-[#00B090]">Generated in 2.4s</span>
                        </div>
                        <p className="text-xs text-white/90">
                          “Create a SaaS billing API with Stripe webhooks, Postgres ledger, and rate-limited `/v1/usage` endpoint.”
                        </p>
                      </div>

                      <div className="rounded-lg bg-[#0B0C12] border border-white/10 p-3 font-mono text-[11px] leading-relaxed overflow-x-auto">
                        <div className="text-[#6E7399] mb-1">// src/routes/usage.ts (auto-scaffolded)</div>
                        <div>
                          <span className="text-[#C792EA]">export async function</span>{' '}
                          <span className="text-[#82AAFF]">recordUsage</span>
                          <span className="text-white">(req: SDMRequest) {'{'}</span>
                        </div>
                        <div className="pl-4 text-[#C3E88D]">
                          const tenant = await sdm.auth.verify(req.headers);
                        </div>
                        <div className="pl-4 text-[#89DDFF]">
                          await db.insert(ledger).values({'{'} orgId: tenant.id, tokens: req.units {'}'});
                        </div>
                        <div className="pl-4 text-[#F78C6C]">
                          return Response.json({'{'} status: &apos;recorded&apos;, region: &apos;bom1&apos; {'}'});
                        </div>
                        <div className="text-white">
                          {'}'}
                          <span className="inline-block w-1.5 h-3.5 bg-[#00E0B8] ml-1 align-middle animate-blink" />
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-[#9CA0C2] pt-1">
                        <span className="flex items-center gap-1.5">
                          <Check className="h-3.5 w-3.5 text-[#00B090]" /> Schema migrated (3 tables)
                        </span>
                        <span className="text-[#00E0B8] font-mono">sandbox-ready: 420ms</span>
                      </div>
                    </div>
                  )}

                  {activeTab === 'deploy' && (
                    <div className="space-y-3">
                      <div className="rounded-lg bg-[#0B0C12] border border-white/10 p-3 font-mono text-[11px] space-y-1.5 leading-relaxed">
                        <div className="text-[#00E0B8]">
                          $ sdm deploy --prod
                          <span className="inline-block w-1.5 h-3.5 bg-[#00E0B8] ml-1 align-middle animate-blink" />
                        </div>
                        <div className="text-[#9CA0C2]">▸ Linking repo <span className="text-white">acme/saas-api</span> (branch: main)</div>
                        <div className="text-[#9CA0C2]">▸ Building multi-stage OCI image... <span className="text-[#00B090]">cached (4.1s)</span></div>
                        <div className="text-[#9CA0C2]">▸ Provisioning TLS 1.3 edge certificate... <span className="text-[#00B090]">verified</span></div>
                        <div className="text-[#9CA0C2]">▸ Syncing 18 Anycast edge PoPs... <span className="text-[#00B090]">done (1.2s)</span></div>
                        <div className="text-white font-semibold pt-1">
                          ✓ Live in production in 6.8s!
                        </div>
                      </div>

                      <div className="rounded-xl bg-[#181A28] border border-[#00B090]/40 p-3 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="h-8 w-8 rounded-lg bg-[#00B090]/15 flex items-center justify-center shrink-0">
                            <Lock className="h-4 w-4 text-[#00B090]" />
                          </div>
                          <div className="truncate">
                            <p className="text-[11px] text-[#9CA0C2]">Production SSL Endpoint</p>
                            <p className="font-mono text-xs text-white truncate">
                              https://api.acme-build.dev
                            </p>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#00B090] text-[#0B1715] font-bold text-[11px] shrink-0">
                          200 OK <ExternalLink className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  )}

                  {activeTab === 'scale' && (
                    <div className="space-y-3">
                      <div className="grid grid-cols-3 gap-2.5">
                        <div className="rounded-lg bg-[#181A28] border border-white/10 p-2.5">
                          <p className="text-[10px] text-[#9CA0C2] uppercase">CPU Usage</p>
                          <p className="font-mono text-base font-bold text-white mt-0.5">24.8%</p>
                          <div className="h-1.5 bg-white/10 rounded-full mt-2 overflow-hidden">
                            <div className="h-full w-1/4 bg-[#00B090] rounded-full" />
                          </div>
                        </div>
                        <div className="rounded-lg bg-[#181A28] border border-white/10 p-2.5">
                          <p className="text-[10px] text-[#9CA0C2] uppercase">ECC RAM</p>
                          <p className="font-mono text-base font-bold text-white mt-0.5">3.2 / 8 GB</p>
                          <div className="h-1.5 bg-white/10 rounded-full mt-2 overflow-hidden">
                            <div className="h-full w-2/5 bg-[#673DE6] rounded-full" />
                          </div>
                        </div>
                        <div className="rounded-lg bg-[#181A28] border border-white/10 p-2.5">
                          <p className="text-[10px] text-[#9CA0C2] uppercase">Edge Throughput</p>
                          <p className="font-mono text-base font-bold text-[#00E0B8] mt-0.5">84.2k/s</p>
                          <div className="h-1.5 bg-white/10 rounded-full mt-2 overflow-hidden">
                            <div className="h-full w-3/4 bg-[#00B090] rounded-full" />
                          </div>
                        </div>
                      </div>

                      <div className="rounded-lg bg-[#181A28] border border-white/10 p-3">
                        <div className="flex items-center justify-between text-[11px] mb-2">
                          <span className="text-white font-semibold flex items-center gap-1.5">
                            <Activity className="h-3.5 w-3.5 text-[#00B090]" /> Auto-Scaler Replicas
                          </span>
                          <span className="font-mono text-[#00E0B8]">4 → 12 pods active</span>
                        </div>
                        <div className="flex items-end gap-1.5 h-14">
                          {[35, 42, 38, 55, 68, 82, 95, 76, 88, 92, 65, 72].map((h, i) => (
                            <div
                              key={i}
                              style={{ height: `${h}%`, animationDelay: `${i * 45}ms` }}
                              className={`flex-1 rounded-t animate-bar-grow ${
                                h > 80 ? 'bg-[#00B090]' : 'bg-[#673DE6]'
                              }`}
                            />
                          ))}
                        </div>
                        <div className="flex justify-between text-[10px] font-mono text-[#9CA0C2] mt-2">
                          <span>p99 latency: 14ms</span>
                          <span>0 dropped requests</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'automate' && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-[11px] text-[#9CA0C2]">
                        <span className="font-semibold text-white flex items-center gap-1.5">
                          <GitBranch className="h-3.5 w-3.5 text-[#A59BFF]" /> Autonomous Agent Pipeline
                        </span>
                        <span className="font-mono text-[#00B090]">3 workers active</span>
                      </div>

                      <div className="space-y-2">
                        {[
                          { node: 'Webhook Trigger', detail: 'POST /github/pr-opened', status: 'Matched' },
                          { node: 'QA & Security Agent', detail: 'Ran 142 tests + SAST scan', status: 'Passed' },
                          { node: 'Preview Provisioner', detail: 'pr-214.acme-build.dev', status: 'Live' },
                        ].map((step, idx) => (
                          <div
                            key={step.node}
                            className="flex items-center justify-between rounded-lg bg-[#181A28] border border-white/10 p-2.5"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="h-6 w-6 rounded-md bg-[#673DE6]/30 text-[#C4BCFF] font-mono text-xs flex items-center justify-center font-bold">
                                {idx + 1}
                              </span>
                              <div>
                                <p className="text-xs font-semibold text-white">{step.node}</p>
                                <p className="font-mono text-[10px] text-[#9CA0C2]">{step.detail}</p>
                              </div>
                            </div>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#00B090]/15 text-[#00E0B8]">
                              {step.status}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="text-[11px] font-mono text-[#9CA0C2] flex items-center justify-between pt-1">
                        <span>Queue depth: 0 pending</span>
                        <span className="text-[#A59BFF]">Avg completion: 3.1s</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Proof Logo Strip */}
        <div className="mt-12 pt-8 border-t border-[#E2E5F1]">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-[#54577A] mb-5">
            Recognized by leading engineering publications &amp; developer communities
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {SOCIAL_LOGOS.map((item, idx) => (
              <div
                key={item.name}
                style={{ animationDelay: `${360 + idx * 55}ms` }}
                className="animate-hero-in flex flex-col items-center justify-center py-3 px-4 rounded-xl bg-[#F4F5FF]/70 border border-[#E2E5F1]/80 hover:border-[#673DE6]/50 hover:-translate-y-0.5 text-center transition-all duration-200"
              >
                <span className="font-heading text-sm font-bold text-[#1D1E2C]/75 tracking-tight">
                  {item.name}
                </span>
                <span className="font-mono text-[9px] font-semibold tracking-wider text-[#54577A] mt-0.5">
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
