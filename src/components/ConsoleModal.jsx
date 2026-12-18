import React, { useState } from 'react'
import { X, Terminal, MessageCircle } from 'lucide-react'
import { WHATSAPP_DISPLAY, getWhatsAppUrl } from '../data/sdmData'

export default function ConsoleModal({ isOpen, onClose }) {
  const [name, setName] = useState('')
  const [requirement, setRequirement] = useState('')

  if (!isOpen) return null

  const handleWhatsAppOrder = (e) => {
    e.preventDefault()
    const cleanName = name.trim().slice(0, 80)
    const cleanRequirement = requirement.trim().slice(0, 500)
    if (!cleanName || !cleanRequirement) return
    const message = `Hi Software Developer Machine (SDM), my name is ${cleanName}. Requirement: ${cleanRequirement}`
    window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1D1E2C]/65 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white rounded-2xl border border-[#E2E5F1] shadow-2xl overflow-hidden animate-fade-slide"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#2F1C6A] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Terminal className="h-5 w-5 text-[#00E0B8]" />
            <div>
              <h3 className="font-heading text-base font-bold">
                Order &amp; Console Booking
              </h3>
              <p className="text-[11px] text-white/75">
                Direct WhatsApp Desk: {WHATSAPP_DISPLAY}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-white/75 hover:text-white p-1 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleWhatsAppOrder} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1D1E2C] mb-1.5">
              Your Name
            </label>
            <input
              type="text"
              required
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E5F1] focus:border-[#673DE6] text-sm text-[#1D1E2C] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1D1E2C] mb-1.5">
              Service or Plan to Book / Order
            </label>
            <textarea
              rows={3}
              required
              maxLength={500}
              value={requirement}
              onChange={(e) => setRequirement(e.target.value)}
              placeholder="e.g., Website, Automation, AIOS, CRM, ERP, IT Consultation, or Scale Machine plan..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E5F1] focus:border-[#673DE6] text-sm text-[#1D1E2C] focus:outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-[#25D366] hover:bg-[#1EB958] text-[#0A2616] font-bold text-sm shadow-sm transition-colors cursor-pointer"
          >
            <MessageCircle className="h-4.5 w-4.5" />
            <span>Continue Straight to WhatsApp</span>
          </button>

          <p className="text-center text-[11px] text-[#54577A]">
            Opens WhatsApp directly to <span className="font-mono font-semibold">{WHATSAPP_DISPLAY}</span>
          </p>
        </form>
      </div>
    </div>
  )
}
