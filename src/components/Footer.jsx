import React from 'react'
import { FOOTER_COLUMNS, WHATSAPP_DISPLAY, getWhatsAppUrl } from '../data/sdmData'
import { SdmLogo } from './Navbar'

const PAYMENT_BADGES = ['UPI', 'Visa', 'Mastercard', 'RuPay', 'PayPal']

export default function Footer({ onNavigate }) {
  const handleLink = (e, href, external) => {
    if (!external && onNavigate && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault()
      onNavigate(href)
    }
  }
  return (
    <footer id="footer" className="bg-[#F4F5FF] border-t border-[#E2E5F1] text-[#1D1E2C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        {/* Top Row: Brand + 5-Column Sitemap */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#E2E5F1]">
          <div className="lg:col-span-4 space-y-4">
            <SdmLogo onNavigate={onNavigate} />
            <p className="text-xs sm:text-sm text-[#54577A] leading-relaxed max-w-xs">
              IT services, software consulting, website &amp; program development, full-stack development, cloud hosting, CRM, ERP, automation, and AIOS — built and supported 24/7.
            </p>
            <a
              href={getWhatsAppUrl(
                'Hi Software Developer Machine (SDM), I would like to book a service or place an order.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#25D366]/12 hover:bg-[#25D366]/20 border border-[#25D366]/35 text-xs font-semibold text-[#1D1E2C] transition-colors"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#25D366]" />
              <span>Customer Care &amp; WhatsApp Support:</span>
              <span className="font-mono font-bold">{WHATSAPP_DISPLAY}</span>
            </a>
            {/* Payment Method Badges */}
            <div className="pt-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#54577A] mb-2">
                Accepted Payments
              </p>
              <div className="flex flex-wrap gap-1.5">
                {PAYMENT_BADGES.map((method) => (
                  <span
                    key={method}
                    className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-md bg-white border border-[#E2E5F1] text-[#1D1E2C]"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 5-column organized sitemap */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="font-heading text-sm font-bold text-[#1D1E2C] mb-3.5">
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noopener noreferrer' : undefined}
                        onClick={(e) => handleLink(e, link.href, link.external)}
                        className="text-xs sm:text-[13px] text-[#54577A] hover:text-[#673DE6] transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#54577A]">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6">
            <span>© 2026 Software Developer Machine. All rights reserved.</span>
            <a
              href="/privacy-policy"
              onClick={(e) => handleLink(e, '/privacy-policy', false)}
              className="hover:text-[#673DE6] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms-of-service"
              onClick={(e) => handleLink(e, '/terms-of-service', false)}
              className="hover:text-[#673DE6] transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="/fair-usage-policy"
              onClick={(e) => handleLink(e, '/fair-usage-policy', false)}
              className="hover:text-[#673DE6] transition-colors"
            >
              Fair Usage Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
