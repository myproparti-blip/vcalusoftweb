'use client'

import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'

export function Footer() {

  return (
    <>
      <footer className="bg-gradient-to-b from-slate-950 to-slate-900 text-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          {/* Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            {/* Brand Column */}
            <div className="space-y-4">
              <div className="text-xl font-bold tracking-tight">
                <span className="text-blue-400">Valu</span>
                <span className="text-white">Soft</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Enterprise property valuation software for professionals worldwide.
              </p>
            </div>

            {/* Product Links */}
            <div>
              <h3 className="text-xs font-bold text-white mb-6 uppercase tracking-widest">Product</h3>
              <ul className="space-y-3">
                <li><a href="/features" className="text-slate-400 hover:text-white transition-colors text-sm">Features</a></li>
                <li><a href="/solutions" className="text-slate-400 hover:text-white transition-colors text-sm">Solutions</a></li>
                <li><a href="/pricing" className="text-slate-400 hover:text-white transition-colors text-sm">Pricing</a></li>
                <li><a href="/blog" className="text-slate-400 hover:text-white transition-colors text-sm">Blog</a></li>
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="text-xs font-bold text-white mb-6 uppercase tracking-widest">Company</h3>
              <ul className="space-y-3">
                <li><a href="/faq" className="text-slate-400 hover:text-white transition-colors text-sm">FAQ</a></li>
                <li><a href="/contact" className="text-slate-400 hover:text-white transition-colors text-sm">Contact Us</a></li>
                <li><a href="/terms" className="text-slate-400 hover:text-white transition-colors text-sm">Terms & Condition</a></li>
                <li><a href="/privacy" className="text-slate-400 hover:text-white transition-colors text-sm">Privacy Policy</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-xs font-bold text-white mb-6 uppercase tracking-widest">Contact</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Mail className="h-4 w-4 mt-0.5 text-blue-400 flex-shrink-0" />
                  <a href="mailto:support@valusoft.in" className="text-slate-400 hover:text-white transition-colors text-sm">
                    support@valusoft.in
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="h-4 w-4 mt-0.5 text-blue-400 flex-shrink-0" />
                  <a href="tel:+919327361477" className="text-slate-400 hover:text-white transition-colors text-sm">
                    +919327361477
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MessageCircle className="h-4 w-4 mt-0.5 text-blue-400 flex-shrink-0" />
                  <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors text-sm">
                    WhatsApp
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 mt-0.5 text-blue-400 flex-shrink-0" />
                  <span className="text-slate-400 text-sm">
                    India
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-slate-800 mb-8" />

          {/* Bottom Section - Professional Footer */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-400 text-sm font-medium">
              © Copyright Valu Soft 2024. All Rights Reserved.
            </p>
            <a href="/refund-policy" className="text-slate-400 hover:text-white transition-colors text-sm">
              Refund Policy
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
