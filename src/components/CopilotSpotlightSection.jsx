import React, { useState } from 'react'
import { Bot, Sparkles, Send, CheckCircle2, Terminal } from 'lucide-react'
import { COPILOT_PROMPTS } from '../data/sdmData'
import Reveal from './Reveal'

export default function CopilotSpotlightSection() {
  const [selectedId, setSelectedId] = useState(COPILOT_PROMPTS[0].id)
  const [customInput, setCustomInput] = useState('')
  const [customResponse, setCustomResponse] = useState(null)

  const activeScenario =
    COPILOT_PROMPTS.find((p) => p.id === selectedId) || COPILOT_PROMPTS[0]

  const handleCustomSubmit = (e) => {
    e.preventDefault()
    const cleanPrompt = customInput.trim().slice(0, 250)
    if (!cleanPrompt) return
    setCustomResponse({
      prompt: cleanPrompt,
      steps: [
        `Analyzing cluster telemetry and config for “${cleanPrompt}”...`,
        'Checked container runtime, DNS records, and active Postgres connection pool.',
        'Generated safe automated remediation plan with zero downtime.',
      ],
      result:
        'Ready to apply! SDM Copilot verified the configuration diff against staging before rollout.',
      command: 'sdm copilot apply --verify',
    })
    setCustomInput('')
  }

  const displayed = customResponse || activeScenario

  return (
    <section
      id="copilot"
      className="py-16 lg:py-22 bg-gradient-to-br from-[#1D1E2C] via-[#221E42] to-[#2F1C6A] text-white relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-10 h-80 w-80 rounded-full bg-[#673DE6]/25 blur-3xl animate-float-slow"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Spotlight Copy */}
          <Reveal className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#00B090]/20 border border-[#00B090]/40 text-[#00E0B8] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5" />
              Included free on every machine
            </span>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-tight">
              Ask, relax, shipped.
            </h2>

            <p className="text-sm sm:text-base text-[#D3D6EE] leading-relaxed">
              SDM Copilot Agent is built into your dashboard. Debug build logs, optimize slow SQL queries, configure DNS, and scale containers just by asking. Resolves 85% of DevOps issues automatically.
            </p>

            <div className="pt-2 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#A59BFF]">
                Try a live prompt simulation:
              </p>
              <div className="flex flex-wrap gap-2">
                {COPILOT_PROMPTS.map((item) => {
                  const isSelected = !customResponse && selectedId === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setCustomResponse(null)
                        setSelectedId(item.id)
                      }}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#673DE6] border-[#8C68F5] text-white shadow-sm'
                          : 'bg-white/5 border-white/15 text-[#D3D6EE] hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      “{item.prompt}”
                    </button>
                  )
                })}
              </div>
            </div>
          </Reveal>

          {/* Right Interactive Mini-Demo */}
          <Reveal delay={120} className="lg:col-span-7">
            <div className="rounded-2xl bg-[#12131D] border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.38)] overflow-hidden">
              {/* Header */}
              <div className="px-5 py-3.5 bg-[#181A28] border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-lg bg-[#673DE6] flex items-center justify-center">
                    <Bot className="h-4.5 w-4.5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">SDM Copilot Agent</p>
                    <p className="font-mono text-[10px] text-[#00E0B8]">
                      Connected to prod-cluster-01
                    </p>
                  </div>
                </div>
                <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-white/5 text-[#B6B9D6]">
                  85% auto-resolved
                </span>
              </div>

              {/* Chat Simulation Body */}
              <div className="p-5 space-y-4 animate-fade-slide" key={displayed.prompt}>
                {/* User message */}
                <div className="flex justify-end">
                  <div className="max-w-md rounded-2xl rounded-tr-xs bg-[#673DE6] px-4 py-2.5 text-xs sm:text-sm font-medium text-white shadow-sm">
                    {displayed.prompt}
                  </div>
                </div>

                {/* Copilot Agent response */}
                <div className="rounded-2xl rounded-tl-xs bg-[#1A1C2C] border border-white/10 p-4 space-y-3">
                  <div className="space-y-2">
                    {displayed.steps.map((step) => (
                      <div key={step} className="flex items-start gap-2 text-xs text-[#C7CAE4]">
                        <CheckCircle2 className="h-4 w-4 text-[#00B090] shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl bg-[#0D0E16] border border-[#00B090]/35 p-3">
                    <p className="text-xs sm:text-[13px] font-medium text-[#00E0B8]">
                      {displayed.result}
                    </p>
                    <div className="mt-2 flex items-center gap-2 font-mono text-[11px] text-white/80">
                      <Terminal className="h-3.5 w-3.5 text-[#A59BFF]" />
                      <span>$ {displayed.command}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Custom Prompt Input */}
              <form
                onSubmit={handleCustomSubmit}
                className="px-4 py-3 bg-[#181A28] border-t border-white/10 flex items-center gap-2.5"
              >
                <input
                  type="text"
                  maxLength={250}
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  placeholder="Ask SDM Copilot anything (e.g. Scale Redis replicas to 3)..."
                  className="flex-1 bg-[#11121B] border border-white/10 focus:border-[#673DE6] rounded-lg px-3.5 py-2 text-xs sm:text-sm text-white placeholder-[#7A7E9E] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#673DE6] hover:bg-[#5025D1] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0"
                >
                  <span>Ask</span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
