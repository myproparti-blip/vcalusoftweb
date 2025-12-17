'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useRouter } from 'next/navigation'

export function CTASection() {
  const router = useRouter()
  const features = [
    '14-day free trial',
    'No credit card required',
    'Full feature access',
    'Priority onboarding',
  ]

  return (
    <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 py-20 sm:py-24 lg:py-32 relative overflow-hidden">
      {/* Decorative elements - Subtle */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-5" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-5" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-10">
          {/* Heading - Enterprise Authority */}
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight">
            Ready to Transform Your Valuation Business?
          </h2>
          
          {/* Subheading */}
          <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Join thousands of property valuation professionals using Valu Soft to save time, reduce errors, and scale their business.
          </p>

          {/* Features Grid - Professional Display */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-10">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center justify-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-400 flex-shrink-0" />
                <span className="text-sm text-blue-100 font-medium">{feature}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons - Enterprise Styling */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button 
              onClick={() => window.open('https://valusoftpro.vercel.app/dashboard', '_blank')}
              className="bg-white text-blue-600 hover:bg-slate-100 px-8 py-3 text-base font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 inline-flex items-center justify-center gap-2"
            >
              Start Free Trial
              <ArrowRight className="w-4 h-4" />
            </button>
            <button 
              onClick={() => router.push('/contact?subject=demo')}
              className="border-2 border-white text-white bg-transparent hover:bg-white/10 px-8 py-3 text-base font-semibold rounded-lg transition-all duration-200"
            >
              Schedule Demo
            </button>
          </div>

          {/* Disclaimer */}
          <p className="text-sm text-blue-200 font-medium">
            No credit card required. Full access to all features.
          </p>
        </div>
      </div>
    </section>
  )
}
