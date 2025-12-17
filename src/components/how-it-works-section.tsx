'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function HowItWorksSection() {
  const steps = [
    {
      number: '01',
      title: 'Collect Data',
      description: 'Field engineers use our mobile app to collect property details from the site with smart data entry shortcuts.',
      icon: '📱',
    },
    {
      number: '02',
      title: 'Process Reports',
      description: 'Makers and checkers prepare comprehensive valuations in the office with automated format customization.',
      icon: '📊',
    },
    {
      number: '03',
      title: 'Deliver Results',
      description: 'Generate client-ready reports automatically converted to their required formats with full compliance.',
      icon: '✅',
    },
  ]

  return (
    <section className="bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header - Professional & Structured */}
        <div className="text-center mb-20 space-y-6">
          <div className="inline-flex items-center space-x-3">
            <div className="h-0.5 w-10 bg-slate-300" />
            <span className="heading-xs text-blue-600">Workflow</span>
            <div className="h-0.5 w-10 bg-slate-300" />
          </div>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-950 leading-tight">
            How It Works
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A streamlined workflow from data collection to final report delivery.
          </p>
        </div>

        {/* Steps Grid - Enterprise Elevation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              {/* Step Card */}
              <div className="bg-white rounded-lg p-10 h-full border border-slate-200 hover:border-slate-300 hover:shadow-card-lg transition-all duration-200 group-hover:-translate-y-1">
                {/* Step Number */}
                <div className="text-6xl font-bold text-slate-100 mb-6 leading-none">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="text-5xl mb-8 leading-none">
                  {step.icon}
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-slate-950 mb-4">
                  {step.title}
                </h3>
                <p className="text-base text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Arrow connector */}
              {index < steps.length - 1 && (
                <div className="hidden md:flex absolute top-1/2 -right-5 z-10 items-center justify-center -translate-y-1/2">
                  <div className="h-12 w-12 rounded-full bg-white border-2 border-blue-600 flex items-center justify-center shadow-md">
                    <ArrowRight className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA - Professional Button */}
        <div className="text-center pt-8">
          <Button 
            onClick={() => window.open('https://valusoftpro.vercel.app/dashboard', '_blank')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-base font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 inline-flex items-center gap-2"
          >
            Get Started Today
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
